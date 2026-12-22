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
    let product = PRODUCTS.find(p => '#' + p.id === location.hash) || PRODUCTS[0];
    let app = null;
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
        drawTabs(); drawProduct(); drawApps(); drawNews(); drawBurst();
    }

    function drawTabs() {
        $('tabs').innerHTML = PRODUCTS.map(p => `
            <button type="button" role="tab" id="tab-${p.id}" data-product="${p.id}" aria-controls="product" aria-selected="${p === product}" tabindex="${p === product ? 0 : -1}">
                <strong>${t(p.name)}</strong><span>${t(p.key)}</span></button>`).join('');
    }

    function drawProduct() {
        const p = product, cols = p.cols ? p.cols.length : 1;
        const row = ([name, ...values]) => `<tr><th scope="row">${t(name)}</th>${values.map(v => `<td${values.length < cols ? ` colspan="${cols}"` : ''}>${t(v)}</td>`).join('')}</tr>`;
        $('product').setAttribute('aria-labelledby', 'tab-' + p.id);
        $('product').innerHTML = `
            <div class="shot"><img src="img/${p.img}.webp" alt="${t(p.name)}"></div>
            <div class="intro"><h3>${t(p.name)}</h3><p>${t(p.text)}</p>
                <a class="btn" href="${mail(t(p.name))}">${word('Teklif isteyin', 'Request a quote')}</a></div>
            <div class="specs"><table>
                ${p.cols ? `<thead><tr><td></td>${p.cols.map(c => `<th scope="col">${t(c)}</th>`).join('')}</tr></thead>` : ''}
                <tbody>${p.specs.map(row).join('')}</tbody></table></div>
            ${p.draw ? `<details><summary>${word('Teknik çizim', 'Technical drawing')}</summary><img src="img/${p.draw}.webp" width="1200" height="765" alt="${t(p.name)}: ${word('ölçülü çizim', 'dimensioned drawing')}"></details>` : ''}`;
    }

    function drawApps() {
        $('apps').innerHTML = APPS.map(a => `
            <button type="button" data-app="${a.id}"><img src="img/app-${a.id}.webp" alt="" loading="lazy"><span>${t(a.name)}</span></button>`).join('')
            + `<a href="${mail()}"><span>${word('Başka bir malzemeniz mi var? Bize yazın', 'Working with something else? Write to us')}</span></a>`;
        if (app) drawDetail();
    }

    function drawDetail() {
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

    function select(id, focus) {
        product = PRODUCTS.find(p => p.id === id);
        drawTabs(); drawProduct();
        if (focus) $('tab-' + id).focus();
    }

    const menu = document.querySelector('.menu');
    const openMenu = open => { menu.setAttribute('aria-expanded', open); $('nav').classList.toggle('open', open); };

    document.addEventListener('click', e => {
        const el = e.target.closest('button, #nav a');
        if (!el) { if (e.target === $('detail')) $('detail').close(); return; }
        if (el === menu) openMenu(menu.getAttribute('aria-expanded') !== 'true');
        else if (el.matches('#nav a')) openMenu(false);
        else if (el.dataset.lang) { try { localStorage.setItem('lumos-lang', el.dataset.lang); } catch { /* private mode: the choice lasts for this visit */ } setLang(el.dataset.lang); }
        else if (el.dataset.product) select(el.dataset.product, true);
        else if (el.dataset.app) { app = APPS.find(a => a.id === el.dataset.app); drawDetail(); $('detail').showModal(); $('detail').scrollTop = 0; }
        else if (el.matches('.close')) $('detail').close();
    });
    $('tabs').addEventListener('keydown', e => {
        const step = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key];
        if (!step) return;
        e.preventDefault();
        select(PRODUCTS[(PRODUCTS.indexOf(product) + step + PRODUCTS.length) % PRODUCTS.length].id, true);
    });
    document.querySelector('.controls').addEventListener('input', drawBurst);

    setLang(lang);
}
