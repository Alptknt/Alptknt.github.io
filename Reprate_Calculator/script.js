const C_MM_PER_NS = 299.792458;

const SEGMENTS = [
    { id: 'wdm', label: 'WDM', mm: 60 },
    { id: 'wdm_sp3', label: 'WDM to SP3', mm: 120 },
    { id: 'sp3_a', label: 'SP3 to A', mm: 120 },
    { id: 'a_b', label: 'A to B (air)', mm: 180, air: true },
    { id: 'b_sp4', label: 'B to SP4', mm: 120 },
    { id: 'sp4_sp5', label: 'SP4 to SP5', mm: 200 },
    { id: 'gain', label: 'Gain fiber', mm: 0 },
    { id: 'sp6_wdm', label: 'SP6 to WDM', mm: 120 }
];

const STEP_MM = 10;

// Phone keypads in many countries only offer a decimal comma.
function parseNumber(text) {
    const s = text.trim().replace(',', '.');
    return s === '' ? NaN : Number(s);
}

function cavity(fiberMm, airMm, nFiber, nAir) {
    const fiberNs = fiberMm * nFiber / C_MM_PER_NS;
    const totalNs = fiberNs + airMm * nAir / C_MM_PER_NS;
    return { fiberNs, totalNs, mhz: 1000 / totalNs };
}

// Fiber to add (positive) or remove (negative) to reach the target rate.
function fiberChange(totalNs, targetMhz, nFiber) {
    return (1000 / targetMhz - totalNs) * C_MM_PER_NS / nFiber;
}

// Each doubling stage delays one arm by half the period of its input.
function delayFiber(totalNs, multiple, nFiber) {
    return totalNs / multiple * C_MM_PER_NS / nFiber;
}

if (typeof module !== 'undefined') {
    module.exports = { parseNumber, cavity, fiberChange, delayFiber };
} else {
    start();
}

function start() {
    const $ = id => document.getElementById(id);

    $('segments').innerHTML = SEGMENTS.map(s => `
        <div class="row">
            <label for="${s.id}">${s.label}<small id="${s.id}_ns"></small></label>
            <button type="button" data-for="${s.id}" data-step="-${STEP_MM}" aria-label="${s.label}: ${STEP_MM} mm shorter">−</button>
            <input id="${s.id}" type="text" inputmode="decimal" enterkeyhint="next" autocomplete="off" value="${s.mm}">
            <button type="button" data-for="${s.id}" data-step="${STEP_MM}" aria-label="${s.label}: ${STEP_MM} mm longer">+</button>
        </div>`).join('');

    const inputs = [...document.querySelectorAll('input')];

    // Reads a field and marks it when the value is unusable.
    function read(id, min) {
        const value = parseNumber($(id).value);
        const ok = Number.isFinite(value) && value >= min;
        $(id).setAttribute('aria-invalid', !ok);
        return ok ? value : NaN;
    }

    function calculate() {
        const nFiber = read('n_fiber', 1), nAir = read('n_air', 1);
        let fiberMm = 0, airMm = 0;
        for (const s of SEGMENTS) {
            const mm = read(s.id, 0);
            const ns = mm * (s.air ? nAir : nFiber) / C_MM_PER_NS;
            $(s.id + '_ns').textContent = Number.isFinite(ns) ? ns.toFixed(5) + ' ns' : '—';
            if (s.air) airMm += mm; else fiberMm += mm;
        }

        const { fiberNs, totalNs, mhz } = cavity(fiberMm, airMm, nFiber, nAir);
        const ok = totalNs > 0;
        $('freq').textContent = ok ? mhz.toFixed(3) : '—';
        $('total_ns').textContent = ok ? totalNs.toFixed(5) + ' ns round trip' : '';
        $('fiber_ns').textContent = ok ? fiberNs.toFixed(5) + ' ns in fiber' : '';
        $('error').textContent = ok ? '' : totalNs === 0
            ? 'Enter at least one length.'
            : 'Check the marked fields: lengths must be 0 or more, indices 1 or more.';

        showTarget(ok, totalNs, fiberMm, nFiber);
        $('stages').innerHTML = !ok ? '' : [2, 4, 8, 16, 32].map(m => `
            <tr><th scope="row">${m}x</th><td>${(mhz * m).toFixed(3)}</td><td>${delayFiber(totalNs, m, nFiber).toFixed(3)}</td></tr>`).join('');
    }

    function showTarget(ok, totalNs, fiberMm, nFiber) {
        const out = $('target_out');
        if ($('target').value.trim() === '') {
            $('target').setAttribute('aria-invalid', false);
            out.textContent = '';
            return;
        }
        const target = read('target', Number.MIN_VALUE);
        if (Number.isNaN(target)) { out.textContent = 'Enter a rate above 0'; return; }
        if (!ok) { out.textContent = ''; return; }
        const mm = fiberChange(totalNs, target, nFiber);
        if (mm < -fiberMm) out.textContent = 'Not reachable: the air gap alone is too long';
        else if (Math.abs(mm) < 0.05) out.textContent = 'On target';
        else out.textContent = `${mm > 0 ? 'Add' : 'Remove'} ${Math.abs(mm).toFixed(1)} mm of fiber`;
    }

    function step(input, by) {
        const now = parseNumber(input.value);
        input.value = Math.max(0, +((Number.isFinite(now) ? now : 0) + by).toFixed(3));
        calculate();
    }

    function highlight(id) {
        document.querySelectorAll('[data-seg]').forEach(el => el.classList.toggle('on', el.dataset.seg === id));
    }

    document.addEventListener('input', calculate);
    document.addEventListener('click', e => {
        const b = e.target.closest('button[data-step]');
        if (!b) return;
        step($(b.dataset.for), Number(b.dataset.step));
        highlight(b.dataset.for);
    });
    document.addEventListener('focusin', e => {
        if (e.target.matches('input')) e.target.select();
        highlight(e.target.dataset.for || e.target.id);
    });
    document.addEventListener('keydown', e => {
        if (!e.target.matches('input')) return;
        if (e.key === 'Enter') {
            e.preventDefault();
            const next = inputs[inputs.indexOf(e.target) + 1];
            if (next) next.focus(); else e.target.blur();
        } else if (e.target.closest('.row') && (e.key === 'ArrowUp' || e.key === 'ArrowDown')) {
            e.preventDefault();
            step(e.target, e.key === 'ArrowUp' ? 1 : -1);
        }
    });

    calculate();
}
