// Everything follows from full average power: E(burst) = P / f, pulses = 4 GHz x length.
function burst(watts, kHz, ns) {
    const pulses = ns * 4, burstUJ = watts / kHz * 1000;
    return { pulses, burstUJ, pulseNJ: burstUJ * 1000 / pulses };
}

if (typeof module !== 'undefined') module.exports = { burst };
else start();

function start() {
    const $ = id => document.getElementById(id);
    const saved = () => { try { return localStorage.getItem('lumos-lang'); } catch { return null; } };
    let lang = (new URLSearchParams(location.search).get('lang') || saved()) === 'en' ? 'en' : 'tr';
    let current = -1, drawDetail = null;
    const t = v => v && v[lang] !== undefined ? v[lang] : v;
    const word = (tr, en) => lang === 'tr' ? tr : en;
    const number = (v, digits = 0) => v.toLocaleString(lang, { maximumFractionDigits: digits });

    for (const el of document.querySelectorAll('[data-en]')) el.dataset.tr = el.textContent;
    for (const el of document.querySelectorAll('[data-en-alt]')) el.dataset.trAlt = el.alt;
    for (const el of document.querySelectorAll('[data-en-label]')) el.dataset.trLabel = el.getAttribute('aria-label');
    const titles = { tr: document.title, en: 'Lumos Laser: GHz burst femtosecond lasers (design demo)' };

    function mail(name) {
        const subject = word('Teklif isteği', 'Quote request') + (name ? ': ' + name : '');
        return 'mailto:info@lumoslaser.com?subject=' + encodeURIComponent(subject);
    }

    function setLang(next) {
        lang = next;
        document.documentElement.lang = lang;
        document.title = titles[lang];
        for (const el of document.querySelectorAll('[data-en]')) el.textContent = el.dataset[lang];
        for (const el of document.querySelectorAll('[data-en-alt]')) el.alt = el.dataset[lang + 'Alt'];
        for (const el of document.querySelectorAll('[data-en-label]')) el.setAttribute('aria-label', el.dataset[lang + 'Label']);
        for (const b of document.querySelectorAll('[data-lang]')) b.setAttribute('aria-pressed', b.dataset.lang === lang);
        for (const a of document.querySelectorAll('[data-quote]')) a.href = mail();
        drawProducts(); drawApps(); drawNews(); drawBurst();
    }

    function drawProducts() {
        $('picker').innerHTML = PRODUCTS.map((p, i) => `
            <button type="button" data-go="${i}"><strong>${t(p.name)}</strong><span>${t(p.key)}</span></button>`).join('');
        $('slides').innerHTML = PRODUCTS.map((p, i) => `
            <article class="slide">
                <img src="img/${p.img}.webp" alt="${t(p.name)}">
                <div><h3>${t(p.name)}</h3><p>${t(p.text)}</p>
                    <dl>${p.facts.map(([name, value]) => `<div><dt>${t(name)}</dt><dd>${t(value)}</dd></div>`).join('')}</dl>
                    <div class="actions"><button class="btn" type="button" data-specs="${i}">${word('Tüm özellikler', 'Full specs')}</button>
                    <a class="btn line" href="${mail(t(p.name))}">${word('Teklif isteyin', 'Request a quote')}</a></div></div>
            </article>`).join('');
        current = -1;
        moveSlides();
    }

    // Must match the media query in styles.css that unpins the section.
    const unpinned = matchMedia('(max-height: 599px)'), still = matchMedia('(prefers-reduced-motion: reduce)');
    const stage = document.querySelector('.stage'), last = PRODUCTS.length - 1;
    const travel = () => $('lasers').offsetHeight - stage.offsetHeight;

    function moveSlides() {
        const slides = [...$('slides').children];
        if (unpinned.matches) {
            for (const s of slides) { s.style.cssText = ''; s.inert = false; }
            current = -1;
            return;
        }
        const pinnedAt = parseFloat(getComputedStyle(stage).top);
        const raw = Math.min(1, Math.max(0, (pinnedAt - $('lasers').getBoundingClientRect().top) / travel())) * last;
        // Each laser rests for half of its stretch of scroll and slides during the other half.
        const from = Math.floor(raw), x = Math.min(1, Math.max(0, (raw - from - .25) / .5));
        const at = from + x * x * (3 - 2 * x), now = Math.round(at);
        slides.forEach((s, i) => {
            const d = i - at;
            // With reduced motion the lasers only fade.
            s.style.transform = still.matches ? '' : `translateX(${d * 55}%)`;
            s.style.opacity = Math.max(0, 1 - Math.abs(d) * 1.8);
            s.style.visibility = Math.abs(d) < .56 ? 'visible' : 'hidden';
            s.inert = i !== now;
        });
        if (now === current) return;
        current = now;
        [...$('picker').children].forEach((b, i) => b.setAttribute('aria-current', i === now));
        const b = $('picker').children[now];
        $('picker').scrollTo({ left: b.offsetLeft - ($('picker').clientWidth - b.offsetWidth) / 2, behavior: still.matches ? 'auto' : 'smooth' });
    }

    function go(i) {
        i = Math.min(last, Math.max(0, i));
        if (unpinned.matches) { $('slides').children[i].scrollIntoView(); return; }
        const top = $('lasers').getBoundingClientRect().top + scrollY - parseFloat(getComputedStyle(stage).top);
        scrollTo({ top: top + travel() * i / last });
    }

    function openDetail(draw) {
        drawDetail = draw;
        draw();
        $('detail').showModal();
        $('detail').scrollTop = 0;
    }

    function specDetail(p) {
        const cols = p.cols ? p.cols.length : 1;
        const row = ([name, ...values]) => `<tr><th scope="row">${t(name)}</th>${values.map(v => `<td${values.length < cols ? ` colspan="${cols}"` : ''}>${t(v)}</td>`).join('')}</tr>`;
        $('d_body').innerHTML = `<h2 id="d_title">${t(p.name)}</h2><p>${t(p.text)}</p><table>
                ${p.cols ? `<thead><tr><td></td>${p.cols.map(c => `<th scope="col">${t(c)}</th>`).join('')}</tr></thead>` : ''}
                <tbody>${p.specs.map(row).join('')}</tbody></table>
            ${p.draw ? `<h3>${word('Teknik çizim', 'Technical drawing')}</h3><img class="drawing" src="img/${p.draw}.webp" width="1200" height="765" alt="${t(p.name)}: ${word('ölçülü çizim', 'dimensioned drawing')}">` : ''}
            <a class="btn" href="${mail(t(p.name))}">${word('Teklif isteyin', 'Request a quote')}</a>`;
    }

    function drawApps() {
        $('apps').innerHTML = APPS.map(a => `
            <button type="button" data-app="${a.id}"><img src="img/app-${a.id}.webp" alt="" loading="lazy"><span>${t(a.name)}</span></button>`).join('')
            + `<a href="${mail()}"><span>${word('Başka bir malzemeniz mi var? Bize yazın', 'Working with something else? Write to us')}</span></a>`;
        if (drawDetail) drawDetail();
    }

    function appDetail(app) {
        $('d_body').innerHTML = `<img src="img/app-${app.id}.webp" alt=""><h2 id="d_title">${t(app.name)}</h2><p>${t(app.text)}</p>
            <ul>${t(app.list).map(x => `<li>${x}</li>`).join('')}</ul>
            <a class="btn" href="${mail(t(app.name))}">${word('Teklif isteyin', 'Request a quote')}</a>
            <details><summary>${word('Kaynaklar', 'References')}</summary><ul lang="en">${REFS[app.id].map(r => `<li>${r}</li>`).join('')}</ul></details>`;
    }

    function drawNews() {
        $('news').innerHTML = NEWS.map(n => `<article><img src="img/${n.img}.webp" alt="" loading="lazy"><h4>${t(n.name)}</h4><p>${t(n.text)}</p></article>`).join('');
    }

    function drawBurst() {
        const watts = +document.querySelector('[name=power]:checked').value, ns = +$('ns').value, kHz = +$('khz').value;
        const b = burst(watts, kHz, ns);
        $('ns_out').textContent = number(ns) + ' ns';
        $('khz_out').textContent = number(kHz) + ' kHz';
        $('r_n').textContent = number(b.pulses);
        $('r_burst').textContent = number(b.burstUJ, 1) + ' µJ';
        $('r_pulse').textContent = number(b.pulseNJ, 1) + ' nJ';

        // 10 µs across 1000 units; bar and line heights follow the energy per pulse (LP30 limit: 300 nJ).
        const period = 1e5 / kHz, width = ns / 10, high = 8 + 72 * b.pulseNJ / 300, tall = 10 + 120 * b.pulseNJ / 300;
        let train = 'M0 80H1000';
        for (let x = 0; x < 999; x += period) train += `M${x} 80V${80 - high}H${Math.min(1000, x + width)}V80Z`;
        $('train').setAttribute('d', train);
        const lines = b.pulses / 50, span = ns / 1500 * 1000;
        $('zoom').setAttribute('d', `M0 84L0 245H${span}L${width} 84Z`);
        let pulses = '';
        for (let i = 0; i < lines; i++) pulses += `M${(i + .5) * span / lines} 245v${-tall}`;
        $('pulses').setAttribute('d', pulses);
    }

    const menu = document.querySelector('.menu');
    const openMenu = open => { menu.setAttribute('aria-expanded', open); $('nav').classList.toggle('open', open); };

    document.addEventListener('click', e => {
        const el = e.target.closest('button, #nav a');
        if (!el) { if (e.target === $('detail')) $('detail').close(); return; }
        if (el === menu) openMenu(menu.getAttribute('aria-expanded') !== 'true');
        else if (el.matches('#nav a')) openMenu(false);
        else if (el.dataset.lang) { try { localStorage.setItem('lumos-lang', el.dataset.lang); } catch { /* private mode: the choice lasts for this visit */ } setLang(el.dataset.lang); }
        else if (el.dataset.go) go(+el.dataset.go);
        else if (el.dataset.specs) openDetail(() => specDetail(PRODUCTS[el.dataset.specs]));
        else if (el.dataset.app) openDetail(() => appDetail(APPS.find(a => a.id === el.dataset.app)));
        else if (el.matches('.close')) $('detail').close();
    });
    let frame = 0;
    const queue = () => { frame ||= requestAnimationFrame(() => { frame = 0; moveSlides(); }); };
    addEventListener('scroll', queue, { passive: true });
    addEventListener('resize', queue);
    // A sideways swipe moves one laser, the same as scrolling to it.
    let touch = null;
    $('slides').addEventListener('touchstart', e => { touch = e.touches.length === 1 ? e.touches[0] : null; }, { passive: true });
    $('slides').addEventListener('touchend', e => {
        if (!touch || unpinned.matches) return;
        const dx = e.changedTouches[0].clientX - touch.clientX, dy = e.changedTouches[0].clientY - touch.clientY;
        if (Math.abs(dx) > 45 && Math.abs(dx) > 1.5 * Math.abs(dy)) go(current + (dx < 0 ? 1 : -1));
    });
    document.querySelector('.controls').addEventListener('input', drawBurst);

    setLang(lang);
    const linked = PRODUCTS.findIndex(p => '#' + p.id === location.hash);
    if (linked >= 0) go(linked);
}
