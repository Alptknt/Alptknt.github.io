// Full average power gives E(burst) = P / f, until a pulse reaches the laser's limit: 200 nJ (LP20) or 300 nJ (LP30).
function burst(watts, kHz, ns, ghz) {
    const pulses = ns * ghz, limit = watts * 10, full = watts / kHz * 1e6 / pulses;
    const pulseNJ = Math.min(limit, full);
    return { pulses, pulseNJ, burstUJ: pulseNJ * pulses / 1000, limited: full > limit };
}
// The longest burst in ns, in steps of 50, that still leaves a pause before the next one.
const longest = kHz => Math.min(2000, Math.ceil(1e6 / kHz / 50) * 50 - 50);

// Surface temperature, after the simple model in Nature 2016; 1 is the critical temperature, gap is in thermal relaxation times.
// Each pulse adds a rise that cools as 1 / sqrt(1 + t). Anything above 1 leaves with the removed material.
// `rest` is how long the cooling after the last pulse is followed, in gaps.
function heating(rises, gap, rest) {
    const kept = [], temp = t => kept.reduce((sum, a, i) => sum + a / Math.sqrt(1 + t - i * gap), 0);
    return rises.map((rise, i) => {
        const base = temp(i * gap), peak = base + rise, top = Math.min(1, peak);
        kept.push(top - base);
        return { rise, base, peak, top, cooling: Array.from({ length: 24 }, (_, k) => temp((i + ((k + 1) / 24) ** 2 * (i < rises.length - 1 ? 1 : rest)) * gap)) };
    });
}
// 0: four strong pulses. 1: each split into four small ones over the same time. 2: the same small pulses packed into a burst.
// They are drawn closer together as they are packed: `pitch` is the distance between pulses, 1 when far apart.
const pitch = at => 1 - .65 * Math.max(0, at - 1);
const tail = at => 16 / pitch(at) - 15.15;
function train(at) {
    const split = Math.min(1, at), packed = Math.max(0, at - 1);
    return heating(Array.from({ length: 16 }, (_, i) => i % 4 ? .3 * split : 1.2 - .9 * split), 12.5 * (.15 / 12.5) ** packed, tail(at));
}

// How far heat diffuses, in µm: sqrt(4 D t), with D in mm²/s and t in ns.
const spread = (D, ns) => Math.sqrt(4 * D * ns * 1e-3);
// Peak power in kW of a sech² pulse, from nJ and ps.
const peak = (nJ, ps) => .88 * nJ / ps;
// Energy of each pulse in a shaped burst, scaled so that the average is 1.
function shaped(kind, n) {
    const raw = Array.from({ length: n }, (_, i) => {
        const x = (i + .5) / n;
        return {
            fall: 1.15 - x, flat: 1, rise: .15 + x, hump: .15 + Math.sin(Math.PI * x) ** 2, twin: x < .4 ? 1 : .35,
            // Dunning-Kruger curve: a steep start, an early peak, a dip, then a slow climb to a plateau.
            custom: .12 * Math.min(1, x / .05) + .85 * Math.exp(-(((x - .14) / .08) ** 2)) + .6 / (1 + Math.exp((.6 - x) / .08))
        }[kind];
    });
    const mean = raw.reduce((a, b) => a + b) / n;
    return raw.map(v => v / mean);
}
const SHAPES = ['fall', 'flat', 'rise', 'hump', 'twin', 'custom'];
// A position between two shapes blends them, so the average stays 1.
function blended(at, n) {
    const i = Math.min(SHAPES.length - 2, Math.floor(at)), a = shaped(SHAPES[i], n), b = shaped(SHAPES[i + 1], n);
    return a.map((v, k) => v + (b[k] - v) * (at - i));
}
// The slider runs from 0 to 100 and covers 350 fs to 10 ps evenly on a log scale.
const picoseconds = v => +(.35 * (10 / .35) ** (v / 100)).toPrecision(2);

if (typeof module !== 'undefined') module.exports = { burst, longest, train, spread, peak, shaped, blended, picoseconds, SHAPES };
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
    const titles = { tr: document.title, en: document.documentElement.dataset.titleEn };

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
        // Each page has only some of these parts.
        if (stage) drawProducts();
        if ($('products')) drawCatalogue();
        if ($('tech')) drawTech();
        if ($('apps')) { drawApps(); drawNews(); }
        if ($('plot')) drawBurst();
        if ($('ps')) { drawRun(); drawHeat(); drawEnergy(); drawTrain(); drawPulse(); drawShape(); }
        if ($('showcase')) drawShowcase();
    }

    function drawProducts() {
        $('picker').innerHTML = PRODUCTS.map((p, i) => `
            <button type="button" data-go="${i}"><strong>${t(p.name)}</strong><span>${t(p.key)}</span></button>`).join('');
        $('slides').innerHTML = PRODUCTS.map((p, i) => `
            <article class="slide">
                <img src="img/${p.img}.webp" alt="${t(p.name)}">
                <div><h3>${t(p.name)}</h3><p>${t(p.text)}</p>
                    <dl>${p.facts.map(([name, value]) => `<div><dt>${t(name)}</dt><dd>${t(value)}</dd></div>`).join('')}</dl>
                    <div class="actions"><a class="btn" href="lasers.html#${p.id}">${word('Özellikler ve seçenekler', 'Specs and options')}</a>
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
        if (!stage) return;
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

    function drawCatalogue() {
        $('products').innerHTML = PRODUCTS.map((p, n) => {
            const cols = p.cols ? p.cols.length : 1, notes = p.options.filter(o => o[2]);
            const row = ([name, ...values]) => `<tr><th scope="row">${t(name)}</th>${values.map(v => `<td${values.length < cols ? ` colspan="${cols}"` : ''}>${t(v)}</td>`).join('')}</tr>`;
            const star = o => o[2] ? '*'.repeat(notes.indexOf(o) + 1) : '';
            return `<section id="${p.id}"${n % 2 ? ' class="mist"' : ''}><div class="wrap product">
                <div><img src="img/${p.photo || p.img}.webp" alt="${t(p.name)}" loading="lazy">
                    ${p.draw ? `<details><summary>${word('Teknik çizim', 'Technical drawing')}</summary><img src="img/${p.draw}.webp" width="1200" height="765" loading="lazy" alt="${t(p.name)}: ${word('ölçülü çizim', 'dimensioned drawing')}"></details>` : ''}</div>
                <div><h2>${t(p.name)}</h2><p>${t(p.text)}</p>
                    <table>${p.cols ? `<thead><tr><td></td>${p.cols.map(c => `<th scope="col">${t(c)}</th>`).join('')}</tr></thead>` : ''}<tbody>${p.specs.map(row).join('')}</tbody></table>
                    <a class="btn" href="${mail(t(p.name))}">${word('Teklif isteyin', 'Request a quote')}</a></div>
                ${p.options.length ? `<div class="options"><h3>${word('Seçenekler', 'Options')}</h3>
                    <ul>${p.options.map(o => `<li><h4>${t(o[0])}${star(o)}</h4><p>${t(o[1])}</p></li>`).join('')}</ul>
                    ${notes.map(o => `<p class="note">${star(o)} ${t(o[2])}</p>`).join('')}</div>` : ''}
            </div></section>`;
        }).join('');
    }

    function drawTech() {
        $('tech').innerHTML = TECH.map(x => `<article><h3>${x.name}</h3><h4>${t(x.what)}</h4><p>${t(x.text)}</p><span>${t(x.where)}</span></article>`).join('');
    }

    const distance = um => um < 1 ? number(um * 1000) + ' nm' : number(um, 1) + ' µm';
    function drawHeat() {
        const D = +document.querySelector('[name=material]:checked').value;
        $('r_gap').textContent = number(.5, 1) + ' ns';
        $('r_uniform').textContent = distance(spread(D, 1000));
        $('r_ghz').textContent = distance(spread(D, .5));
    }

    // The same energy as one big pulse or as 22 small ones: 5.2 s of pulses, then a rest.
    const END = 7, FIRING = 5.2, PULSES = 22;
    let flat = false, scenes;
    function drawCut(s) {
        const x = Math.min(1, s / FIRING), grow = Math.sqrt(x);
        // The burst hole ends 2.5 times as deep: enough to say "faster" without implying a measured gain.
        const deep = Math.min(1, Math.max(0, x - .02) * 25), n = Math.min(PULSES - 1, Math.floor(x * PULSES)), pulse = x * PULSES - n, on = x > 0 && x < 1 ? 1 : 0;
        // Each pulse flashes, then cuts its share of the hole. The flashes stay small and about four a second, so they are comfortable to watch.
        const flash = on * Math.exp(-pulse * 5), cut = x < 1 ? (n + Math.min(1, pulse * 3)) / PULSES : 1;
        if (flat) {
            const bowl = (r, depth) => `M${200 - r} 80A${r} ${depth} 0 0 0 ${200 + r} 80Z`;
            const set = (id, heat, hole, beam) => {
                const [h, c, b] = ['.heat', '.hole', '.beam'].map(q => $(id).querySelector(q));
                h.setAttribute('d', heat); c.setAttribute('d', hole); b.style.opacity = beam;
            };
            set('cut_u', bowl(26 + 120 * grow, 36 * deep + 110 * grow), bowl(26, 36 * deep), x < .06 ? on : 0);
            set('cut_b', bowl(31, 90 * cut + 6), bowl(26, 90 * cut), pulse < .35 ? on : 0);
            return;
        }
        const turn = .1 * Math.sin(2 * Math.PI * s / END), late = Math.max(0, x - .06);
        scenes[0]({ turn, depth: .27 * deep, heat: .85 * grow * deep, hot: Math.exp(-late * 7) * deep, beam: x < .06 ? on : Math.exp(-late * 60) * on, spark: on, age: Math.min(1, late * 3.2), seed: 0 });
        scenes[1]({ turn, depth: .675 * cut, heat: (.075 + .035 * flash) * Math.min(1, x * 16), hot: on * (.35 + .65 * flash), beam: 1.15 * flash, spark: on, age: pulse, seed: n + 1 });
    }

    // It plays once when it comes on screen, then waits for the button. The button is enough control, so it also runs with reduced motion.
    let running = true, inView = false, playing = 0, clock = 0, before = 0, slow = 0;
    const drawRun = () => { $('replay').textContent = running ? word('Durdur', 'Stop') : clock ? clock < END ? word('Devam et', 'Continue') : word('Tekrar oynat', 'Play again') : word('Başlat', 'Start'); };
    function goFlat() {
        flat = true;
        for (const id of ['cut_u', 'cut_b']) { $(id).removeAttribute('hidden'); $(id + '3').hidden = true; }
    }
    function play() {
        cancelAnimationFrame(playing);
        before = slow = 0;
        const step = now => {
            playing = requestAnimationFrame(step);
            const passed = before ? now - before : 0;
            // About 30 frames a second is enough and halves the work.
            if (before && passed < 30) return;
            before = now;
            // Five slow frames in a row: this computer can't keep up with the 3D block, so show the flat drawing.
            slow = passed > 100 ? slow + 1 : 0;
            if (slow > 4 && !flat) goFlat();
            clock = Math.min(END, clock + Math.min(100, passed) / 1000);
            drawCut(clock);
            if (clock === END) { cancelAnimationFrame(playing); running = false; drawRun(); }
        };
        if (running && inView) playing = requestAnimationFrame(step);
    }

    // Energy against depth: light fades as exp(-depth). `need` is the energy that removes material.
    function drawEnergy() {
        const Y = v => 170 - 150 * v, X = d => 30 + 60 * d;
        const curve = (from, to, f) => { let d = ''; for (let x = from; x <= to + 1e-9; x += (to - from) / 40) d += `L${X(x)} ${Y(f(x))}`; return d; };
        const draw = (id, need, deep, f, waste) => {
            $(id).innerHTML = `<path class="use" d="M${X(0)} ${Y(0)}V${Y(need)}H${X(deep)}V${Y(0)}Z"/>`
                + (waste ? `<path class="waste" d="M${X(0)} ${Y(need)}${curve(0, deep, f)}Z"/>` : '')
                + `<path class="left" d="M${X(deep)} ${Y(0)}${curve(deep, 4.5, f)}V${Y(0)}Z"/><path class="axes" d="M30 10V170H300"/>`;
        };
        const fade = x => Math.exp(-x);
        draw('e_big', .1, Math.log(10), fade, true);
        draw('e_mid', 1 / Math.E, 1, fade, true);
        draw('e_ghz', 1 / Math.E, 1, x => Math.exp(-1 - 5 * (x - 1)), false);
    }

    function drawTrain() {
        const at = +$('slide').value, pulses = train(at), Y = v => 240 - 150 * v, w = 1000 / 16 * pitch(at);
        nearest('train', $('slide'));
        let line = 'M0 240', removed = '';
        pulses.forEach(({ rise, base, peak, top, cooling }, i) => {
            const x = (i + .15) * w;
            const wide = i < pulses.length - 1 ? w : tail(at) * w;
            line += `L${x} ${Y(base)}V${Y(top)}` + cooling.map((v, k) => `L${x + ((k + 1) / 24) ** 2 * wide} ${Y(v)}`).join('');
            if (rise && peak >= 1) removed += `M${x} ${Y(1)}V${Y(peak)}`;
        });
        $('temp').setAttribute('d', line);
        $('removed').setAttribute('d', removed);
        const count = pulses.filter(p => p.rise && p.peak >= 1).length;
        $('r_removed').textContent = count + ' / ' + pulses.filter(p => p.rise).length;
        $('r_train').textContent = !count ? word('Malzeme buharlaşmaz, parça yalnızca ısınır.', 'No material is removed. The part only gets warmer.')
            : at < 1 ? word('Malzeme kalkar, ama arada ısıl enerji içeri yayılır.', 'Material is removed, but thermal energy diffuses into the part between pulses.')
            : count < 8 ? word('Sıcaklık yükselir, yalnızca son darbeler malzeme kaldırır.', 'The temperature builds up, but only the last pulses remove material.')
            : word('Sıcaklık yükselir, sonra her darbe malzeme kaldırır.', 'The temperature builds up, then every pulse removes material.');
    }

    // Like the block on the technology page: each laser turns while it is on screen, until the visitor stops it.
    const shows = !$('showcase') ? [] : PRODUCTS.filter(p => p.beats).map((p, i) => {
        const el = document.createElement('section');
        el.className = 'dark show';
        el.innerHTML = `<div class="wrap"><div><h2>${p.name}</h2><ul></ul>
            <div class="actions"><a class="btn light" href="#${p.id}"></a><button class="btn ghost spin" type="button" data-show="${i}"></button></div></div>
            <video src="img/${p.img}-turn.mp4" poster="img/${p.img}-poster.webp" width="1280" height="720" muted loop playsinline preload="none"></video></div>`;
        $('showcase').append(el);
        const show = { stopped: false, video: el.querySelector('video') }, { video } = show;
        // Setting the attribute through innerHTML does not mute the video, and only muted videos may start by themselves.
        video.muted = true;
        let beat = 0;
        const mark = () => [...el.querySelectorAll('li')].forEach((li, k) => li.classList.toggle('on', k === beat));
        show.label = () => { el.querySelector('.spin').textContent = show.stopped ? word('Başlat', 'Start') : word('Durdur', 'Stop'); };
        show.draw = () => {
            el.querySelector('ul').innerHTML = p.beats.map(([big, small]) => `<li><strong>${t(big)}</strong><span>${t(small)}</span></li>`).join('');
            el.querySelector('a').textContent = word('Özellikler ve seçenekler', 'Specs and options');
            video.setAttribute('aria-label', word(`${p.name}, kendi çevresinde dönüyor`, `${p.name} turning on the spot`));
            mark();
            show.label();
        };
        show.play = () => video.play().catch(e => {
            // A browser may block it, for example to save power; then the button offers Start.
            if (e.name === 'NotAllowedError') { show.stopped = true; show.label(); }
        });
        video.addEventListener('timeupdate', () => {
            // Each side rests around a quarter of the loop, so the fact changes halfway through a turn.
            const now = Math.round(video.currentTime / video.duration * p.beats.length) % p.beats.length;
            if (now !== beat) { beat = now; mark(); }
        });
        new IntersectionObserver(([x]) => {
            if (!x.isIntersecting) video.pause();
            else if (!show.stopped) show.play();
        }, { threshold: .4 }).observe(video);
        return show;
    });
    const drawShowcase = () => shows.forEach(s => s.draw());

    function drawPulse() {
        const ps = picoseconds(+$('ps').value);
        // The drawing stops at the shape of a 5 ps pulse; a true 10 ps one is almost a flat line.
        const drawn = .35 * (5 / .35) ** ($('ps').value / 100), width = drawn / 1.763;
        $('ps_out').textContent = ps < 1 ? number(ps * 1000) + ' fs' : number(ps, 1) + ' ps';
        $('ps').setAttribute('aria-valuetext', $('ps_out').textContent);
        $('r_peak').textContent = number(peak(200, ps)) + ' kW';
        let d = 'M0 250';
        for (let x = 0; x <= 1000; x += 2) d += `L${x} ${250 - 240 * .35 / drawn / Math.cosh((x - 500) / 50 / width) ** 2}`;
        $('pulse_shape').setAttribute('d', d + 'L1000 250Z');
    }

    // A row of choices with a slider under it: the choice nearest to the slider is selected.
    function nearest(name, slider) {
        const choice = document.querySelector(`[name=${name}][value="${Math.round(slider.value)}"]`);
        choice.checked = true;
        slider.setAttribute('aria-valuetext', choice.nextElementSibling.textContent);
    }

    function drawShape() {
        nearest('shape', $('morph'));
        $('shape_lines').setAttribute('d', blended(+$('morph').value, 60).map((v, i) => `M${(i + .5) * 1000 / 60} 250v${-v * 110}`).join(''));
    }

    // Picking a choice moves its slider there, and the drawing with it.
    let morphing = 0;
    function morphTo(slider, to, draw) {
        cancelAnimationFrame(morphing);
        const from = +slider.value;
        let start;
        const step = now => {
            start ??= now;
            const x = Math.min(1, (now - start) / 700);
            slider.value = from + (to - from) * x * x * (3 - 2 * x);
            draw();
            if (x < 1) morphing = requestAnimationFrame(step);
        };
        morphing = requestAnimationFrame(step);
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
        const watts = +document.querySelector('[name=power]:checked').value, kHz = +$('khz').value, most = longest(kHz);
        // Bursts must not run into each other, so a high rate shortens them.
        if (+$('ns').value > most) $('ns').value = most;
        const ns = +$('ns').value;
        const b = burst(watts, kHz, ns, +document.querySelector('[name=ghz]:checked').value);
        $('ns_out').textContent = number(ns) + ' ns';
        $('khz_out').textContent = number(kHz) + ' kHz';
        $('r_n').textContent = number(b.pulses);
        $('r_burst').textContent = number(b.burstUJ, 1) + ' µJ';
        $('r_pulse').textContent = number(b.pulseNJ, 1) + ' nJ';
        $('r_note').textContent = ns === most && most < 2000 ? word(`${number(kHz)} kHz'de burst en fazla ${number(most)} ns olabilir. Daha uzun bir burst için tekrarlama frekansını düşürün.`, `At ${number(kHz)} kHz a burst can last up to ${number(most)} ns. For a longer burst, lower the repetition rate.`)
            : b.limited ? word(`Darbe başına ${watts * 10} nJ sınırına ulaşıldı. Tam güç için burst'ü uzatın veya daha sık tekrarlayın.`, `Each pulse is at its ${watts * 10} nJ limit. For full power, use a longer burst or repeat it more often.`)
            : word('* Standart frekans 2 GHz. 1–2 GHz arasını siparişte seçersiniz, 4 GHz isteğe bağlıdır.', '* 2 GHz is standard. You choose 1 to 2 GHz at order; 4 GHz is an option.');

        // 10 µs across 1000 units; bar and line heights follow the energy per pulse (LP30 limit: 300 nJ).
        const period = 1e5 / kHz, width = ns / 10, high = 8 + 72 * b.pulseNJ / 300, tall = 10 + 120 * b.pulseNJ / 300;
        let train = 'M0 80H1000';
        for (let x = 0; x < 999; x += period) train += `M${x} 80V${80 - high}H${Math.min(1000, x + width)}V80Z`;
        $('train').setAttribute('d', train);
        const lines = b.pulses / 50, span = ns / 2000 * 1000;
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
        else if (el.id === 'replay') { running = !running; if (clock === END) clock = 0; drawRun(); play(); }
        else if (el.matches('.spin')) { const s = shows[el.dataset.show]; s.stopped = !s.stopped; s.label(); if (s.stopped) s.video.pause(); else s.play(); }
        else if (el.dataset.app) openDetail(() => appDetail(APPS.find(a => a.id === el.dataset.app)));
        else if (el.matches('.close')) $('detail').close();
    });
    let frame = 0;
    const queue = () => { frame ||= requestAnimationFrame(() => { frame = 0; moveSlides(); }); };
    addEventListener('scroll', queue, { passive: true });
    addEventListener('resize', queue);
    // A sideways swipe moves one laser, the same as scrolling to it.
    let touch = null;
    if (stage) $('slides').addEventListener('touchstart', e => { touch = e.touches.length === 1 ? e.touches[0] : null; }, { passive: true });
    if (stage) $('slides').addEventListener('touchend', e => {
        if (!touch || unpinned.matches) return;
        const dx = e.changedTouches[0].clientX - touch.clientX, dy = e.changedTouches[0].clientY - touch.clientY;
        if (Math.abs(dx) > 45 && Math.abs(dx) > 1.5 * Math.abs(dy)) go(current + (dx < 0 ? 1 : -1));
    });
    document.addEventListener('input', e => {
        const el = e.target;
        if (el.id === 'ps') drawPulse();
        else if (el.id === 'morph') { cancelAnimationFrame(morphing); drawShape(); }
        else if (el.name === 'shape') morphTo($('morph'), +el.value, drawShape);
        else if (el.id === 'slide') { cancelAnimationFrame(morphing); drawTrain(); }
        else if (el.name === 'train') morphTo($('slide'), +el.value, drawTrain);
        else if (el.name === 'material') drawHeat();
        else if ($('plot')) drawBurst();
    });

    setLang(lang);
    const linked = PRODUCTS.findIndex(p => '#' + p.id === location.hash);
    if (linked >= 0) { if (stage) go(linked); else if ($('products')) $(PRODUCTS[linked].id).scrollIntoView(); }
    if ($('cut_u')) {
        scenes = ['cut_u3', 'cut_b3'].map(id => cut3d($(id)));
        if (scenes.includes(null)) goFlat();
        drawCut(0);
        addEventListener('resize', () => drawCut(clock));
        new IntersectionObserver(([x]) => { inView = x.isIntersecting; play(); }, { threshold: .2 }).observe($('cut_u').parentElement);
    }
}
