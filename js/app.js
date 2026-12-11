(function () {
  const UI = window.UI, CASES = window.CASES, RES = window.RESOURCES, FLOWS = window.FLOWS, ART = window.ART;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  const reduce = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fine = () => window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  const body = document.body;

  let lang = 'pt';
  try { const s = localStorage.getItem('rf-lang'); if (s === 'en' || s === 'pt') lang = s; } catch (e) {}
  const T = () => UI[lang];
  const C = (c) => c[lang];

  /* ---------- ícones ---------- */
  const sv = (d, extra = '') => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"${extra}>${d}</svg>`;
  const I = {
    arr: sv('<path d="M5 12h14M13 6l6 6-6 6"></path>'),
    arrB: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"></path></svg>`,
    back: sv('<path d="M19 12H5M11 6l-6 6 6 6"></path>'),
    email: sv('<rect x="3" y="5" width="18" height="14" rx="3"></rect><path d="M4 7l8 6 8-6"></path>'),
    linkedin: sv('<rect x="3" y="3" width="18" height="18" rx="4"></rect><path d="M8 10.5V17M8 7.5v.01M12 17v-6.5M12 13.5a2.5 2.5 0 0 1 5 0V17"></path>'),
    github: sv('<path d="M8 8l-4 4 4 4M16 8l4 4-4 4M14 5l-4 14"></path>'),
    gumroad: sv('<path d="M5.5 8h13l-1 12.5h-11z"></path><path d="M9 10.5V7a3 3 0 0 1 6 0v3.5"></path>'),
    cv: sv('<path d="M7 3.5h7l4.5 4.5v12.5H7z"></path><path d="M14 3.5V8h4.5M10 13h5.5M10 16.5h5.5"></path>'),
    download: `<svg class="dl-ar" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 4v11M7 10l5 5 5-5M5 20h14"></path></svg>`,
    close: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"></path></svg>`,
    pause: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 5h4v14H7zM13 5h4v14h-4z" fill="currentColor"></path></svg>`,
    play: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5l11 7-11 7z" fill="currentColor"></path></svg>`,
    skill: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4h7l5 5v11H7z" fill="none" stroke="#354ECB" stroke-width="2" stroke-linejoin="round"></path><path d="M14 4v5h5M10 14h6M10 17h4" fill="none" stroke="#354ECB" stroke-width="2" stroke-linecap="round"></path></svg>`,
    frame: `<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="4" y="4" width="7" height="7" rx="1.5" fill="#FF6F00"></rect><circle cx="16.5" cy="7.5" r="3.5" fill="none" stroke="#354ECB" stroke-width="2"></circle><path d="M4 20a6 6 0 0 1 6-6v6z" fill="#354ECB"></path><rect x="13" y="13" width="7" height="7" rx="1.5" fill="none" stroke="#1D1D1B" stroke-width="2"></rect></svg>`
  };
  /* glifos dos três hábitos que ficam no Sobre: escuta, observar o produto, comunicar */
  const habitGlyphs = {
    1: sv('<path d="M5 6.5A2.5 2.5 0 0 1 7.5 4h9A2.5 2.5 0 0 1 19 6.5v6a2.5 2.5 0 0 1-2.5 2.5H11l-4 4v-4h0A2 2 0 0 1 5 13z"></path><path d="M9 9.5h6"></path>'),
    2: sv('<path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z"></path><circle cx="12" cy="12" r="3"></circle>'),
    7: sv('<path d="M4 10v4h3l6 4V6L7 10z"></path><path d="M16.5 9a4 4 0 0 1 0 6M19 6.5a7.5 7.5 0 0 1 0 11"></path>')
  };

  /* ---------- links provisórios ---------- */
  function urlAttrs(url, key) {
    if (!url) return linkAttrs(key);
    return `href="${esc(url)}" target="_blank" rel="noopener"`;
  }
  function linkAttrs(key) {
    const v = window.LINKS[key];
    if (!v) return `href="#" data-ph="${key}"`;
    if (key === 'email') return `href="mailto:${esc(v)}"`;
    return `href="${esc(v)}" target="_blank" rel="noopener"`;
  }
  let toastT;
  function toast(msg) {
    const t = $('#toast');
    t.querySelector('span').textContent = msg;
    t.classList.add('open');
    clearTimeout(toastT);
    toastT = setTimeout(() => t.classList.remove('open'), 2800);
  }

  /* ---------- texto em letras ---------- */
  function words(txt, pills) {
    let i = 0;
    return txt.split(' ').map((wd, k) => {
      const letters = [...wd].map((ch) => { i += 1; return `<span class="ch" style="--i:${i};--r:${((((i * 37) % 7) - 3) * 0.6).toFixed(1)}deg">${esc(ch)}</span>`; }).join('');
      const key = wd.replace(/[.,]/g, '').toLowerCase();
      const pill = pills && pills[key] ? `<span class="pill" style="--rot:${k % 2 ? 4 : -5}deg" aria-hidden="true">${esc(pills[key])}</span>` : '';
      return `<span class="w" aria-hidden="true">${letters}</span>${pill}`;
    }).join('');
  }
  const lettered = (txt, pills) => `<span class="sr">${esc(txt)}</span>${words(txt, pills)}`;
  function splitLines(txt) {
    const w = txt.split(' ');
    if (w.length < 3) return [txt];
    let best = 1, bd = Infinity;
    for (let k = 1; k < w.length; k++) { const d = Math.abs(w.slice(0, k).join(' ').length - w.slice(k).join(' ').length); if (d < bd) { bd = d; best = k; } }
    return [w.slice(0, best).join(' '), w.slice(best).join(' ')];
  }
  const lineLetters = (l, st) => l.split(' ').map((wd) => `<span class="lw">${[...wd].map((ch) => { st.i += 1; return `<span class="ch" style="--r:${((((st.i * 37) % 7) - 3) * 0.6).toFixed(1)}deg">${esc(ch)}</span>`; }).join('')}</span>`).join(' ');
  const linesHTML = (tag, cls, txt, extra = '', split = true) => {
    const ls = split ? splitLines(txt) : [txt];
    const lt = cls.split(' ').includes('h1'), st = { i: 0 };
    return `<${tag} class="${cls} lines" aria-label="${esc(txt)}"${extra}>${ls.map((l, i) => `<span class="ln" aria-hidden="true"><span style="--l:${i}">${lt ? lineLetters(l, st) : esc(l)}</span></span>`).join('')}</${tag}>`;
  };

  /* telas recriadas: textos traduzidos no EN */
  function tr(html) {
    if (lang === 'pt') return html;
    const map = T().art;
    return html.replace(/>([^<>]+)</g, (m, s) => (map[s] ? `>${map[s]}<` : m));
  }
  const scr = (c) => (c.dev && window.DEV ? DEV.html(c.dev.card, lang, true) : tr(ART['scr_' + c.mock]));
  const devCtl = () => `<div class="mock-ctl"><button type="button" class="dv-toggle" aria-pressed="false"><span>${esc(T().pause)}</span></button></div>`;

  /* ---------- peças ---------- */
  function card(c, k, full) {
    const d = C(c), ico = ART['ico_' + c.mock];
    const stats = full && d.stats && d.stats.length ? `<div class="card-stats">${d.stats.slice(0, 2).map(([v, l]) => `<div><b>${esc(v)}</b><span>${esc(l)}</span></div>`).join('')}</div>` : '';
    const chip = full ? `<span class="type-chip ${c.type}"><i></i>${esc(T().types[c.type])}</span>` : '';
    return `<a class="card" href="#case-${c.id}" data-type="${c.type}" style="--k:${k % 3}">
      <div class="card-media t-${c.theme}" data-phase="a">${chip}${scr(c)}</div>
      <div class="card-body"><h3>${esc(d.title)}</h3>${stats}
        <div class="card-foot"><span class="c-ico"${ico.style ? ` style="${ico.style}"` : ''}>${ico.svg}</span><div><div class="c-name">${esc(d.product)}</div><div class="c-cat">${esc(T().cardCat[c.id])}</div></div><span class="arrow" aria-hidden="true">${I.arrB}</span></div>
      </div></a>`;
  }
  function channels() {
    const t = T();
    return [
      { k: 'email', label: t.ft.email, attrs: linkAttrs('email') },
      { k: 'linkedin', label: 'LinkedIn', attrs: linkAttrs('linkedin') },
      { k: 'github', label: 'GitHub', attrs: linkAttrs('github') },
      { k: 'gumroad', label: 'Gumroad', attrs: linkAttrs('gumroad') },
      { k: 'cv', label: t.ft.cv, attrs: linkAttrs('cv') }
    ];
  }
  const chLink = (ch, icon = true) => `<a class="ch-l" ${ch.attrs}>${icon ? I[ch.k] : ''}${esc(ch.label)}<span class="go" aria-hidden="true">→</span></a>`;
  function segHTML(label, opts, filter) {
    return `<div class="seg" role="group" aria-label="${esc(label)}" data-filter="${filter}"><span class="seg-ind" aria-hidden="true"></span>${opts.map(([k, l], i) => `<button type="button" aria-pressed="${i === 0}" data-v="${k}"><svg class="scrib" viewBox="0 0 170 50" preserveAspectRatio="none" aria-hidden="true"><path pathLength="1" vector-effect="non-scaling-stroke" d="M8 30C30 8 52 46 80 22S128 44 162 18"></path></svg><span>${esc(l)}</span></button>`).join('')}</div>`;
  }

  /* ---------- trilha vertical (ref. two26): linha calculada pelos ícones ---------- */
  const VT_X = [46, 4, 50, 12, 42, 2, 48, 10];
  const GL_IDX = [0, 3, 4, 5, 6];
  function glyphFor(n) { const k = GL_IDX.indexOf(n); return k >= 0 ? ART.gl[k] : habitGlyphs[n]; }
  function vtrail(list) {
    return `<div class="vt"><svg class="vt-svg" aria-hidden="true"><path class="rail"></path><path class="ink-path" pathLength="1"></path></svg>
      <ol class="vt-list">${list.map((it, i) => {
        const w = it.t.split(' '), a = w[0], b = w.slice(1).join(' ');
        return `<li class="vt-it" style="--x:${VT_X[i % VT_X.length]}%;--rt:${i % 2 ? 3 : -4}deg"><h3 class="vt-t"><span>${esc(a)}</span><span class="vt-ic" aria-hidden="true">${it.ic}</span><span>${esc(b)}</span></h3><p class="vt-desc">${esc(it.p)}</p></li>`;
      }).join('')}</ol></div>`;
  }

  /* cena da Home: pessoa escrevendo uma skill no computador */
  const PC_SCENE = `<svg viewBox="0 0 400 300" aria-hidden="true">
    <line x1="20" y1="286" x2="380" y2="286" stroke="var(--line-strong)" stroke-width="2" stroke-linecap="round"></line>
    <g class="pc-chair"><rect x="34" y="128" width="13" height="96" rx="6.5" class="ink"></rect><rect x="40" y="212" width="88" height="11" rx="5.5" class="ink"></rect><rect x="80" y="222" width="8" height="54" class="ink"></rect><path d="M52 280h64" stroke="var(--ink)" stroke-width="6" stroke-linecap="round"></path></g>
    <path d="M66 204h84v18H66z" class="ink"></path>
    <rect x="137" y="206" width="18" height="74" rx="8" class="ink"></rect>
    <rect x="135" y="274" width="34" height="11" rx="5.5" class="org" stroke="var(--ink)" stroke-width="2"></rect>
    <path d="M58 214C52 170 56 140 78 128c18-8 34 4 38 22l4 64z" class="blu" stroke="var(--ink)" stroke-width="3" stroke-linejoin="round"></path>
    <g class="pc-head">
      <rect x="84" y="104" width="14" height="22" fill="var(--orange-tint)" stroke="var(--ink)" stroke-width="2.5"></rect>
      <circle cx="96" cy="90" r="24" fill="var(--orange-tint)" stroke="var(--ink)" stroke-width="3"></circle>
      <path d="M72 94c-4-28 26-40 46-20-10 0-18 2-24-4-4 10-12 14-16 30z" class="ink"></path>
      <circle cx="86" cy="96" r="5" fill="var(--orange-tint)" stroke="var(--ink)" stroke-width="2"></circle>
      <circle cx="109" cy="91" r="7.5" fill="none" stroke="var(--ink)" stroke-width="2.5"></circle><path d="M101.5 90l-9 2" stroke="var(--ink)" stroke-width="2.5" stroke-linecap="round"></path>
      <circle cx="111" cy="91" r="2.4" class="ink"></circle>
      <path d="M108 104q4 3 8-1" fill="none" stroke="var(--ink)" stroke-width="2.2" stroke-linecap="round"></path>
    </g>
    <g class="pc-hand pc-h2"><path d="M94 140c10 16 18 30 26 36l58 14" fill="none" stroke="var(--ink)" stroke-width="20" stroke-linecap="round" stroke-linejoin="round"></path><path d="M94 140c10 16 18 30 26 36l58 14" fill="none" stroke="var(--blue-strong)" stroke-width="14" stroke-linecap="round" stroke-linejoin="round"></path><circle cx="182" cy="191" r="7" fill="var(--orange-tint)" stroke="var(--ink)" stroke-width="2.5"></circle></g>
    <rect x="150" y="204" width="240" height="10" rx="3" class="ink"></rect>
    <rect x="360" y="214" width="10" height="72" class="ink"></rect>
    <rect x="186" y="196" width="80" height="8" rx="3" class="pap" stroke="var(--ink)" stroke-width="2"></rect>
    <g class="pc-hand"><path d="M100 146c10 16 20 28 28 34l66 12" fill="none" stroke="var(--ink)" stroke-width="20" stroke-linecap="round" stroke-linejoin="round"></path><path d="M100 146c10 16 20 28 28 34l66 12" fill="none" stroke="var(--blue)" stroke-width="14" stroke-linecap="round" stroke-linejoin="round"></path><circle cx="198" cy="193" r="7" fill="var(--orange-tint)" stroke="var(--ink)" stroke-width="2.5"></circle></g>
    <rect x="287" y="180" width="12" height="20" class="ink"></rect><rect x="262" y="198" width="62" height="7" rx="3" class="ink"></rect>
    <rect x="214" y="70" width="158" height="112" rx="10" class="pap" stroke="var(--ink)" stroke-width="3"></rect>
    <circle cx="229" cy="85" r="3.5" class="gry"></circle><circle cx="240" cy="85" r="3.5" class="org"></circle><circle cx="251" cy="85" r="3.5" class="blu"></circle>
    <text x="266" y="89" class="mono" style="font-size:10px">SKILL.md</text>
    <rect class="pc-ln l1" x="228" y="102" width="110" height="7" rx="3.5" fill="var(--blue)"></rect>
    <rect class="pc-ln l2" x="236" y="116" width="82" height="7" rx="3.5" fill="var(--line-strong)"></rect>
    <rect class="pc-ln l3" x="236" y="130" width="118" height="7" rx="3.5" fill="var(--line-strong)"></rect>
    <rect class="pc-ln l4" x="228" y="144" width="66" height="7" rx="3.5" fill="var(--orange)"></rect>
    <rect class="pc-ln l5" x="236" y="158" width="94" height="7" rx="3.5" fill="var(--line-strong)"></rect>
    <rect class="pc-cur" x="334" y="156" width="3" height="11" fill="var(--ink)"></rect>
    <g class="pc-mug"><path class="pc-steam" style="--dl:0s" d="M342 168c-4-5 4-8 0-14" fill="none" stroke="var(--line-strong)" stroke-width="2.5" stroke-linecap="round"></path><path class="pc-steam" style="--dl:1.1s" d="M350 170c-4-5 4-8 0-14" fill="none" stroke="var(--line-strong)" stroke-width="2.5" stroke-linecap="round"></path>
      <rect x="336" y="180" width="20" height="24" rx="4" class="org" stroke="var(--ink)" stroke-width="2.5"></rect><path d="M356 186a6 6 0 0 1 0 12" fill="none" stroke="var(--ink)" stroke-width="2.5"></path></g>
    <g class="pc-ok"><circle cx="360" cy="72" r="17" class="org" stroke="var(--ink)" stroke-width="2.5"></circle><path d="M352 72l6 6 10-12" fill="none" stroke="var(--ink)" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"></path></g>
    <g class="pc-spark" fill="none" stroke="var(--ink)" stroke-width="2.5" stroke-linecap="round"><path d="M384 44l8-8M388 62h11M372 34l2-11"></path></g>
  </svg>`;

  /* ---------- páginas ---------- */
  function pageHome() {
    const t = T(), H = t.homeHow;
    const feat = window.FEATURED.map((id) => CASES.find((c) => c.id === id)).filter(Boolean);
    const mq = [t.hero.sub.replace(/\.$/, ''), ...t.heroPills];
    const how = vtrail(H.show.map((n) => ({ t: t.how.items[n].t, p: t.how.items[n].p, ic: glyphFor(n) })));
    return `
    <section class="sec s-paper bg-grid hero" id="inicio"><div class="wrap">
      <svg class="draw draw-a" viewBox="0 0 120 80" aria-hidden="true"><path pathLength="1" d="M100 20C60-4 6 14 14 44c8 28 82 26 90-4 6-22-34-32-58-22"></path></svg>
      <h1 class="h1">${lettered(t.hero.h1)}<span class="hpills" aria-hidden="true">${t.heroPills.map((p, i) => `<span class="pill hp${i + 1}">${esc(p)}</span>`).join('')}</span></h1>
      <div class="hero-sub"><h2>${esc(t.hero.sub)}<span class="note">(${esc(t.hero.note)})</span></h2><p class="lead">${esc(t.hero.lead)}</p></div>
      <div class="hero-ctas"><a class="btn btn-primary" href="#inicio" data-scroll="cases">${esc(t.seeCases)}${I.arr}</a><a class="btn btn-secondary" href="#sobre">${esc(t.aboutMe)}</a></div>
      <svg class="draw draw-b" viewBox="0 0 150 110" aria-hidden="true"><path pathLength="1" d="M10 10c30 70 80 86 126 62M120 58l16 14-18 12"></path></svg>
    </div></section>
    <div class="mq" aria-hidden="true"><div class="mq-band"><div class="mq-track">${[0, 1, 2, 3].map(() => mq.map((s) => `<span>${esc(s)}</span>`).join('')).join('')}</div></div></div>
    <section class="sec s-paper bg-organic st"><div class="wrap"><div class="st-pin"><div class="st-stick">
      <p class="ov">${esc(t.statement.overline)}</p>
      <p class="st-text">${lettered(t.statement.text, t.stPills)}</p>
      <p class="lead st-lead">${esc(t.statement.lead)}</p>
      <p class="st-sign" aria-hidden="true">${esc(t.statement.sign)}</p>
    </div></div></div></section>
    <section class="sec s-paper bg-grid cases" id="cases"><div class="wrap">
      <div class="cases-head rv"><div><p class="ov">${esc(t.featured.overline)}</p><h2 class="h2" style="margin-top:16px;max-width:16ch">${esc(t.featured.h2)}</h2></div>
        <p class="lead" style="max-width:36ch;color:var(--muted)">${esc(t.featured.lead)}</p></div>
      <div class="cgrid">${feat.map((c, i) => card(c, i, false)).join('')}</div>
      <div class="more rv"><p>${esc(t.more.p)}</p>
        <a class="btn btn-primary" href="#cases">${esc(t.seeAllCases)}${I.arr}</a></div>
    </div></section>
    <section class="sec s-blue bg-doodle how on-dark"><div class="wrap">
      <p class="ov">${esc(t.how.overline)}</p><h2 class="h2">${esc(H.h2)}</h2>
      ${how}
    </div></section>
    <section class="sec s-orange bg-grid tz"><div class="wrap tz-grid grp">
      <div><p class="ov stg" style="--k:0">${esc(t.teaser.overline)}</p>
        <h2 class="h2 stg" style="margin-top:16px;--k:1">${esc(t.teaser.h2)}</h2>
        <p class="lead stg" style="--k:2">${esc(t.teaser.p)}</p>
        <a class="btn btn-ink stg" href="#recursos" style="margin-top:32px;--k:3">${esc(t.seeResources)}${I.arr}</a></div>
      <div class="tz-art lv stg" style="--k:2" role="img" aria-label="${esc(t.tzArt)}">${PC_SCENE}</div>
    </div></section>`;
  }

  function pageCases() {
    const t = T(), f = t.casesPage.filters;
    return `<section class="sec s-paper bg-grid ph-sec"><div class="wrap">
      <p class="ov">${esc(t.casesPage.overline)}</p>
      <h1 class="h1">${lettered(t.casesPage.h1)}</h1>
      <p class="lead">${esc(t.casesPage.lead)}</p>
      ${segHTML(t.casesPage.overline, [['all', f.all], ['produto', f.produto], ['processo', f.processo]], 'cases')}
    </div></section>
    <section class="sec s-paper cs-sec"><div class="wrap"><div class="cs-grid">${CASES.map((c, i) => card(c, i, true)).join('')}</div></div></section>`;
  }

  function counter(v) {
    const ms = [...String(v).matchAll(/\d+(?:[.,]\d+)?/g)];
    if (!ms.length) return esc(v);
    const m = ms[ms.length - 1], num = m[0], sep = num.includes(',') ? ',' : '.';
    const dec = num.includes(sep) && /[.,]/.test(num) ? num.split(/[.,]/)[1].length : 0;
    return `<span data-to="${parseFloat(num.replace(',', '.'))}" data-dec="${dec}" data-sep="${sep}" data-pre="${esc(v.slice(0, m.index))}" data-suf="${esc(v.slice(m.index + num.length))}">${esc(v)}</span>`;
  }

  function pageCase(id) {
    const idx = CASES.findIndex((c) => c.id === id);
    const c = CASES[idx], d = C(c), t = T(), cp = t.casePage;
    const next = CASES[(idx + 1) % CASES.length];
    let figN = 0;
    const toc = [];
    const blocks = d.blocks.map((b, bi) => {
      if (b.h) { const aid = `s-${bi}`; toc.push([aid, b.h]); return `<section class="art-sec">${linesHTML('h2', 'h3', b.h, ` id="${aid}"`, false)}${b.p.map((p) => `<p>${esc(p)}</p>`).join('')}</section>`; }
      if (b.p) return `<section class="art-sec">${b.p.map((p) => `<p>${esc(p)}</p>`).join('')}</section>`;
      if (b.arch) {
        const A = window.ARCH[b.arch], a = A[lang];
        const cards = b.arch === 'teachers'
          ? a.items.map(([n, p]) => `<div class="ac"><span class="ac-dot"></span><b>${esc(n)}</b><p>${esc(p)}</p></div>`).join('')
          : a.items.map(([band, n, st, dr]) => `<div class="ac"><span class="band">${esc(band)}</span><b>${esc(n)}</b><dl><dt>${esc(A.labels[lang][0])}</dt><dd>${esc(st)}</dd><dt>${esc(A.labels[lang][1])}</dt><dd>${esc(dr)}</dd></dl></div>`).join('');
        return `<aside class="arch"><p class="ov">${esc(a.overline)}</p><h3 class="h4">${esc(a.h)}</h3><div class="arch-grid">${cards}</div></aside>`;
      }
      if (b.dev) { figN += 1; return `<figure class="fig dv-fig"><div class="fig-box">${devCtl()}${DEV.html(b.dev, lang)}</div><figcaption><b>${cp.figure} ${figN}</b><span>${esc(b.cap)}</span></figcaption></figure>`; }
      if (b.fig) { figN += 1; return `<figure class="fig"><div class="fig-box">${FLOWS[b.fig](lang)}</div><p class="swipe-hint">${esc(t.swipe)}</p><figcaption><b>${cp.figure} ${figN}</b><span>${esc(b.cap)}</span></figcaption></figure>`; }
      if (b.fw) {
        const F = RES.frameworks.find((x) => x.id === b.fw.id), r = t.resources;
        return `<aside class="decision fw-cta"><span class="pill">${esc(r.frameworksH)}</span><h3 class="h4">${esc(b.fw.h)}</h3><p>${esc(b.fw.p)}</p>
          <div class="fw-cta-row"><span class="fw-cta-name">${I.frame}${esc(F[lang].t)}</span><a class="btn btn-primary" ${urlAttrs(F.url, 'frameworks')}>${esc(r.getFramework)}${I.arr}</a></div></aside>`;
      }
      if (b.decision) {
        const dd = b.decision;
        return `<aside class="decision"><span class="pill">${esc(cp.decision)}</span><h3 class="h4">${esc(dd.title)}</h3><dl>${dd.rows.map(([k, v]) => `<dt>${esc(cp[k])}</dt><dd>${esc(v)}</dd>`).join('')}</dl></aside>`;
      }
      return '';
    }).join('');
    const stats = d.stats && d.stats.length ? `<dl class="case-stats">${d.stats.map(([v, l]) => `<div><dt>${counter(v)}</dt><dd>${esc(l)}</dd></div>`).join('')}</dl>` : '';
    return `<section class="sec s-paper bg-grid case-head"><div class="wrap">
        <a class="crumb" href="#cases">${I.back}${esc(t.back)}</a>
        <p class="ov">${esc(d.overline)}</p>
        ${linesHTML('h1', 'h1', d.title)}
        ${stats}
        <p class="lead">${esc(d.summary)}</p>
        <div class="shows"><span class="sm">${esc(cp.shows)}</span><ul class="tagp">${d.tags.map((x, i) => `<li class="pill" style="--rot:${[-4, 3, -2, 4][i % 4]}deg;--k:${i}">${esc(x)}</li>`).join('')}</ul></div>
        <dl class="meta-grid">${d.meta.map(([k, v]) => `<div><dt>${esc(cp[k])}</dt><dd>${esc(v)}</dd></div>`).join('')}</dl>
        <div class="mock-band">${c.dev ? `<div class="mock-wrap dev t-${c.theme}">${devCtl()}${DEV.html(c.dev.hero, lang)}</div>` : `<div class="mock-wrap t-${c.theme}" data-phase="a">
            <div class="mock-ctl"><button type="button" id="mock-toggle" aria-pressed="false">${I.pause}<span>${esc(t.pause)}</span></button></div>${scr(c)}</div>`}
          <div class="mock-cap"><span>${esc(d.mockCap)}</span><span class="muted">${esc(d.mockNote || t.mockNote)}</span></div></div>
      </div></section>
      <section class="sec s-raised bg-doodle"><div class="wrap article">
        <nav class="toc" aria-label="${esc(t.onPage)}">
          <svg viewBox="0 0 28 300" preserveAspectRatio="none" aria-hidden="true"><path class="rail" vector-effect="non-scaling-stroke" d="M14 4C24 54 4 104 14 150S24 246 14 296"></path><path class="ink-path" pathLength="1" vector-effect="non-scaling-stroke" d="M14 4C24 54 4 104 14 150S24 246 14 296"></path></svg>
          <span class="toc-lab">${esc(t.onPage)}</span>
          ${toc.map(([a, h], i) => `<a href="#case-${c.id}" data-sec="${a}"${i === 0 ? ' class="on"' : ''}>${esc(h)}</a>`).join('')}
        </nav>
        <div class="art">
          <div class="progbar" aria-hidden="true"><span class="pb-lab">${esc(toc[0] ? toc[0][1] : '')}</span><svg viewBox="0 0 300 12" preserveAspectRatio="none"><path class="rail" vector-effect="non-scaling-stroke" d="M2 6C60 1 100 11 150 6S240 1 298 6"></path><path class="ink-path" pathLength="1" vector-effect="non-scaling-stroke" d="M2 6C60 1 100 11 150 6S240 1 298 6"></path></svg></div>
          ${blocks}
          <a class="next-case" href="#case-${next.id}"><svg class="paint" viewBox="0 0 1000 200" preserveAspectRatio="none" aria-hidden="true"><path pathLength="1" vector-effect="non-scaling-stroke" d="M-60 170C180 -30 380 250 600 70S880 190 1080 30"></path></svg>
            <div><p class="ov">${esc(t.next)}</p><h3 class="h3">${esc(C(next).title)}</h3><p class="muted" style="margin-top:6px">${esc(C(next).product)}</p></div><span class="arrc">${I.arrB}</span></a>
        </div>
      </div></section>`;
  }

  function pageResources() {
    const t = T(), r = t.resources, f = r.filters;
    const skills = RES.skills.map((s, i) => `<article class="rc" style="--k:${i % 3}"><div class="rc-name"><span class="ic">${I.skill}</span>${esc(s.id)}</div><p>${esc(s[lang].p)}</p>
      <dl class="kv"><dt>${esc(r.forLabel)}</dt><dd>${esc(s[lang].for)}</dd><dt>${esc(r.formatLabel)}</dt><dd>SKILL.md · Claude, ChatGPT ${lang === 'en' ? 'and other LLMs' : 'e outros LLMs'}</dd></dl>
      <a class="btn btn-ghost fill" ${urlAttrs(s.url, 'skills')}><span>${esc(r.getSkill)}</span>${I.arr}</a></article>`).join('');
    const fw = RES.frameworks.map((s, i) => `<article class="rc" style="--k:${i % 3}"><div class="rc-name"><span class="ic" style="background:var(--orange-tint)">${I.frame}</span></div><h3 class="h4">${esc(s[lang].t)}</h3><p>${esc(s[lang].p)}</p>
      <dl class="kv"><dt>${esc(r.forLabel)}</dt><dd>${esc(s[lang].for)}</dd><dt>${esc(r.formatLabel)}</dt><dd>${esc(s[lang].format)}</dd></dl>
      <a class="btn btn-ghost fill" ${urlAttrs(s.url, 'frameworks')}><span>${esc(r.getFramework)}</span>${I.arr}</a></article>`).join('');
    const wp = RES.wallpapers.map((s, i) => `<article class="rc rc-wp" style="--k:${i % 3}"><div class="rc-img"><img src="${esc(s.img)}" alt="" loading="lazy"></div><h3 class="h4">${esc(s[lang].t)}</h3><p>${esc(s[lang].p)}</p>
      <dl class="kv"><dt>${esc(r.forLabel)}</dt><dd>${esc(s[lang].for)}</dd><dt>${esc(r.formatLabel)}</dt><dd>${esc(s[lang].format)}</dd></dl>
      <a class="btn btn-ghost fill" ${urlAttrs(s.url, 'wallpapers')}><span>${esc(r.getWallpapers)}</span>${I.arr}</a></article>`).join('');
    return `<section class="sec s-paper bg-grid ph-sec"><div class="wrap">
      <p class="ov">${esc(r.overline)}</p>
      ${linesHTML('h1', 'h1', r.h1)}
      <div class="ph-row"><p class="lead">${esc(r.lead)}</p></div>
      ${segHTML(r.overline, [['all', f.all], ['skills', f.skills], ['frameworks', f.frameworks], ['wallpapers', f.wallpapers], ['font', f.font]], 'res')}
    </div></section>
    <section class="sec s-paper bg-organic res-body"><div class="wrap">
      <div class="res-block" data-cat="skills">${linesHTML('h2', 'h3', r.skillsH, '', false)}<p>${esc(r.skillsP)}</p><a class="res-bundle" ${linkAttrs('skills')}>${esc(r.bundle)}${I.arr}</a><div class="res-grid grp">${skills}</div></div>
      <div class="res-block" data-cat="frameworks">${linesHTML('h2', 'h3', r.frameworksH, '', false)}<p>${esc(r.frameworksP)}</p><div class="res-grid grp">${fw}</div></div>
      <div class="res-block" data-cat="wallpapers">${linesHTML('h2', 'h3', r.wallpapersH, '', false)}<p>${esc(r.wallpapersP)}</p><div class="res-grid grp">${wp}</div></div>
      <div class="res-block" data-cat="font"><div class="font-card">
        <div class="font-stage bg-grid">
          <p class="font-out st-0" id="font-out" aria-live="polite"></p>
          <div class="tester"><label for="font-in">${esc(r.tester)}</label><input id="font-in" type="text" maxlength="60" value="${esc(r.testerDefault)}" autocomplete="off"></div>
        </div>
        <div class="font-info"><p class="ov">${esc(f.font)}</p><h2 class="h3">${esc(r.fontTitle)}</h2><p>${esc(r.fontP)}</p>
          <dl class="kv"><dt>${esc(r.forLabel)}</dt><dd>${esc(r.fontFor)}</dd><dt>${esc(r.formatLabel)}</dt><dd>${esc(r.fontFormat)}</dd><dt>${esc(r.priceLabel)}</dt><dd>${esc(r.fontPrice)}</dd></dl>
          <a class="btn btn-accent mag" ${linkAttrs('font')}><span class="mag-in">${I.download}${esc(r.downloadFont)}</span></a></div>
      </div></div>
    </div></section>`;
  }

  /* posição dos pinos e origem das cenas, medidas no mockup */
  const PINS = { sp: { left: 65.4, top: 71.0, ox: 94.4, oy: 112.1, name: 'São Paulo' }, rj: { left: 72.3, top: 69.7, ox: 105.2, oy: 109.9, name: 'Rio de Janeiro' } };
  function aboutSide(a) {
    const photo = window.LINKS.photo
      ? `<img src="${esc(window.LINKS.photo)}" alt="${esc(a.photoAlt)}" loading="lazy">`
      : `<div class="photo-ph" aria-hidden="true"><svg viewBox="0 0 64 64"><circle cx="32" cy="24" r="11" fill="none" stroke="currentColor" stroke-width="3"></circle><path d="M12 56c2-11 10-17 20-17s18 6 20 17" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"></path></svg><span>(${esc(a.photoSoon)})</span></div>`;
    const ks = ['sp', 'rj'];
    const map = ART.brmap.replace(/aria-label="[^"]*"/, `aria-label="${esc(a.mapLabel)}"`);
    return `<div class="about-side">
      <div class="about-art" id="about-art"><div class="bgg"></div><span class="qt" aria-hidden="true"></span><span class="mono-sm" aria-hidden="true">R<i>.</i></span>
        ${map}
        ${ks.map((k) => `<button type="button" class="pin-btn" data-city="${k}" style="left:${PINS[k].left}%;top:${PINS[k].top}%" aria-expanded="false" aria-controls="scene-${k}"><span class="sr">${PINS[k].name}</span></button>`).join('')}
        ${ks.map((k) => `<button type="button" class="hand-tag tag-${k}" data-city="${k}" aria-expanded="false" aria-controls="scene-${k}">${PINS[k].name}</button>`).join('')}
        ${ks.map((k) => `<div class="scene scene-${k}" id="scene-${k}" role="group" aria-label="${PINS[k].name}" style="--ox:${PINS[k].ox}%;--oy:${PINS[k].oy}%">
          <div class="scene-art">${ART['scene_' + k]}</div><p class="scene-cap"><b>${PINS[k].name}</b></p>
          <button type="button" class="scene-x" data-close aria-label="${esc(a.closeScene)}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"></path></svg></button></div>`).join('')}
      </div>
      <figure class="about-photo">${photo}</figure>
      <p class="map-hint" aria-hidden="true">(${esc(a.mapHint)})</p>
    </div>`;
  }

  function pageAbout() {
    const t = T(), a = t.about;
    const chan = [
      `<a class="btn btn-primary mag" ${linkAttrs('email')}><span class="mag-in">${I.email}${esc(t.contact.email)}</span></a>`,
      `<a class="btn btn-gl" href="#sobre" data-scroll="cv">${I.cv}${esc(t.cvShort)}</a>`,
      `<a class="btn btn-gl" ${linkAttrs('linkedin')}>${I.linkedin}LinkedIn</a>`,
      `<a class="btn btn-gl" ${linkAttrs('github')}>${I.github}GitHub</a>`,
      `<a class="btn btn-gl" ${linkAttrs('gumroad')}>${I.gumroad}Gumroad</a>`
    ].join('');
    const rots = ['-2deg', '3deg', '-3deg'];
    const outside = a.outside.map((o, i) => `<article class="oc" style="--rot:${rots[i]};--c:${i}"><div class="oc-art lv ${ART.lv[i][0]}">${tr(ART.lv[i][1])}</div><h3 class="h3">${esc(o.t)}</h3><p>${esc(o.p)}</p></article>`).join('');
    const cv = a.cv.map((r, i) => `<div class="cv-row stg" style="--k:${i}"><span class="when">${esc(r.when)}</span><div><h3 class="h4">${esc(r.org)}</h3><p class="role">${esc(r.role)}</p><ul>${r.items.map((x) => `<li>${esc(x)}</li>`).join('')}</ul></div></div>`).join('');
    return `<section class="sec s-ink bg-doodle on-dark cstrip"><div class="wrap">
        <div><p class="ov">${esc(t.nav.contact)}</p><h2 class="h2">${esc(t.contactStrip.h2)}</h2><p class="lead">${esc(t.contactStrip.p)}</p></div>
        <div class="chan">${chan}</div>
      </div></section>
      <section class="sec s-paper bg-grid about-sec"><div class="wrap about-grid">
        <div class="about-text">
          <p class="ov">${esc(a.overline)}</p>
          <h1 class="h1">${lettered(a.h1)}</h1>
          <p class="about-lead"><span class="sr">${esc(a.lead)}</span>${a.lead.split(' ').map((w) => `<span class="w" aria-hidden="true">${[...w].map((ch) => `<span class="ch">${esc(ch)}</span>`).join('')}</span>`).join('')}</p>
          <div class="about-ps rv">${a.ps.map((p) => `<p>${esc(p)}</p>`).join('')}</div>
          <svg class="sig-svg" viewBox="0 0 220 90" aria-hidden="true"><text x="6" y="66">Rafael</text></svg>
        </div>
        ${aboutSide(a)}
      </div></section>
      <section class="sec s-paper bg-organic out-sec"><div class="wrap">
        <p class="ov">${esc(a.outsideOverline)}</p>${linesHTML('h2', 'h2', a.outsideH2, ' style="margin-top:16px"', false)}
        <div class="out-grid grp">${outside}</div>
      </div></section>
      <section class="sec s-raised bg-doodle cv-sec" id="cv"><div class="wrap">
        <div class="cv-head"><div><p class="ov">${esc(a.cvOverline)}</p>${linesHTML('h2', 'h2', a.cvH2, '', false)}</div><a class="btn btn-primary mag" ${linkAttrs('cv')}><span class="mag-in">${I.download}${esc(a.cvBtn)}</span></a></div>
        <div class="cv grp">${cv}</div>
        <div class="cv-extra">
          <div><h3 class="h4">${esc(a.eduH)}</h3><div class="chips"><span>${esc(a.edu)}</span></div></div>
          <div><h3 class="h4">${esc(a.skillsH)}</h3><div class="chips">${a.skills.map((x) => `<span>${esc(x)}</span>`).join('')}</div></div>
        </div>
      </div></section>`;
  }

  /* ---------- casca: header, footer, overlay ---------- */
  function footer(r) {
    const t = T();
    return `<div class="wrap"><div class="ft-top"><div><p class="ov">${esc(t.nav.contact)}</p><h2 style="margin-top:16px">${esc(t.ft.h2)}</h2><p class="lead">${esc(t.ft.lead)}</p></div>
      <div class="chs">${channels().map((ch) => chLink(ch)).join('')}</div></div>
      <p class="ft-wm" aria-hidden="true">rafael<i>.</i></p>
      <div class="ft-meta"><span>${esc(t.footer.rights)}</span><span>${esc(t.footer.made)}</span></div></div>`;
  }
  function overlay() {
    const t = T(), ch = channels().filter((c) => c.k !== 'github');
    return `<div class="wrap"><div class="ovl-top"><span class="wm">rafael<i>.</i></span><button type="button" class="close" id="ovl-close" aria-label="${esc(t.ovl.close)}">${I.close}</button></div>
      <h2 id="ovl-h">${esc(t.ovl.h2)}</h2><div class="chs">${ch.map((c) => chLink(c, false)).join('')}</div><p class="sig">rafael<i>.</i></p></div>`;
  }
  function shell(r) {
    const t = T();
    $$('.nav a').forEach((a) => {
      const k = a.dataset.k;
      a.textContent = t.nav[{ cases: 'cases', recursos: 'resources', sobre: 'about' }[k]];
      if (navKey(r) === k) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current');
    });
    $('.skip').textContent = t.skip;
    $('#talk span').textContent = t.talk;
    $('#menu-btn').setAttribute('aria-label', $('#hd-menu').classList.contains('open') ? t.menuClose : t.menuOpen);
    $$('#lang button').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.l === lang)));
    const ft = $('#ft');
    ft.className = 'sec s-ink bg-doodle ft on-dark' + (r === 'inicio' ? '' : ' ft-s');
    ft.innerHTML = footer(r);
    const ov = $('#ovl');
    ov.setAttribute('aria-label', t.ovl.label);
    ov.innerHTML = overlay();
    $('#ovl-close').addEventListener('click', closeContact);
  }

  /* ---------- contato em overlay ---------- */
  function openContact() {
    const ov = $('#ovl');
    ov.classList.add('open'); ov.removeAttribute('inert');
    $('#talk').setAttribute('aria-expanded', 'true');
    setTimeout(() => $('#ovl-close') && $('#ovl-close').focus(), reduce() ? 0 : 120);
  }
  function closeContact() {
    const ov = $('#ovl');
    if (!ov.classList.contains('open')) return;
    ov.classList.remove('open'); ov.setAttribute('inert', '');
    $('#talk').setAttribute('aria-expanded', 'false');
    $('#talk').focus();
  }

  /* ---------- roteamento ---------- */
  const routes = { inicio: pageHome, cases: pageCases, recursos: pageResources, sobre: pageAbout };
  const navKey = (r) => (r.startsWith('case-') ? 'cases' : r);
  function current() {
    const h = location.hash.replace('#', '');
    if (routes[h]) return h;
    if (h.startsWith('case-') && CASES.some((c) => 'case-' + c.id === h)) return h;
    return 'inicio';
  }

  let first = true, lastRoute = '', pendingScroll = '';
  function render(keepScroll) {
    if (location.hash === '#contato') { openContact(); if (!first) { history.replaceState(null, '', '#' + (lastRoute || 'inicio')); return; } history.replaceState(null, '', '#inicio'); }
    const r = current();
    lastRoute = r;
    teardown();
    const anim = !reduce();
    body.classList.toggle('anim', anim);
    body.classList.toggle('is-static', !anim);
    const main = $('#main');
    main.innerHTML = r.startsWith('case-') ? pageCase(r.slice(5)) : routes[r]();
    document.documentElement.lang = lang === 'en' ? 'en' : 'pt-BR';
    const sub = r.startsWith('case-') ? C(CASES.find((c) => 'case-' + c.id === r)).product : ({ cases: T().nav.cases, recursos: T().nav.resources, sobre: T().nav.about })[r];
    document.title = sub ? `${sub} · Rafael Caldeira-Maia` : 'Rafael Caldeira-Maia · Product Manager';
    shell(r);
    closeMenu();
    if (!keepScroll) window.scrollTo({ top: 0, behavior: 'instant' in window ? 'instant' : 'auto' });
    if (!first && !keepScroll && anim) { const pt = $('#pt'); pt.classList.remove('go'); void pt.offsetWidth; pt.classList.add('go'); }
    initPage(main, anim);
    if (pendingScroll) { const id = pendingScroll; pendingScroll = ''; requestAnimationFrame(() => scrollToId(id)); }
    first = false;
  }
  function scrollToId(id) {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: reduce() ? 'auto' : 'smooth', block: 'start' });
  }

  /* ---------- comportamento por página ---------- */
  let offs = [];
  const on = (el, ev, fn, opt) => { el.addEventListener(ev, fn, opt); offs.push(() => el.removeEventListener(ev, fn, opt)); };
  function teardown() { offs.forEach((f) => f()); offs = []; }

  function initPage(root, anim) {
    const q = (s) => $$(s, root);
    const st = { paused: false, boost: 0, dir: 1, lastY: window.scrollY };
    const letters = q('.st-text .ch'), pills = q('.st-text .pill'), vts = q('.vt'), leadCh = q('.about-lead .ch');
    const secs = q('.art-sec .h3[id]'), tocLinks = q('.toc a'), pbLab = $('.pb-lab', root);

    /* contadores */
    const fmt = (el, v) => (el.dataset.pre || '') + v.toFixed(Number(el.dataset.dec || 0)).replace('.', el.dataset.sep || '.') + (el.dataset.suf || '');
    const count = (el) => {
      const to = Number(el.dataset.to), t0 = performance.now();
      const step = (tm) => { const k = Math.min(1, (tm - t0) / 1000), e = 1 - (1 - k) * (1 - k); el.textContent = fmt(el, to * e); if (k < 1) requestAnimationFrame(step); };
      requestAnimationFrame(step);
    };
    const play = (f) => { f.classList.remove('is-playing'); void f.offsetWidth; f.classList.add('is-playing'); };

    /* entradas ao rolar */
    if (anim) {
      const io = new IntersectionObserver((es) => es.forEach((e) => {
        if (!e.isIntersecting) return;
        const el = e.target;
        el.classList.add('is-in');
        if (el.dataset.to) count(el);
        if (el.classList.contains('fig')) play(el);
        if (el.classList.contains('font-card')) $('#font-out', root).classList.add('lit');
        io.unobserve(el);
      }), { rootMargin: '0px 0px -15% 0px' });
      q('.rv, .card, .grp, .lines, .fig, .decision, .mock-band, .sig-svg, .about-side, .font-card, .mq, [data-to]').forEach((el) => io.observe(el));
      q('[data-to]').forEach((el) => { el.textContent = fmt(el, 0); });
      offs.push(() => io.disconnect());
    } else {
      letters.concat(leadCh).forEach((l) => { l.dataset.c = '2'; });
      pills.forEach((p) => p.classList.add('is-on'));
      q('.vt-it').forEach((i) => i.classList.add('is-on'));
      q('.vt, .toc, .progbar').forEach((el) => el.style.setProperty('--p', '1'));
    }
    if (!reduce()) q('.fig').forEach((f) => on(f, 'pointerenter', () => { if (fine()) play(f); }));

    /* progresso ligado à rolagem */
    const cl = (v) => Math.max(0, Math.min(1, v));
    const update = () => {
      const vh = window.innerHeight;
      const pin = $('.st-pin', root), stick = $('.st-stick', root);
      if (pin && stick && letters.length) {
        const rc = pin.getBoundingClientRect();
        const sticky = getComputedStyle(stick).position === 'sticky';
        const p = sticky ? cl((120 - rc.top) / Math.max(1, rc.height - stick.offsetHeight)) : cl((vh * 0.9 - rc.top) / Math.max(1, rc.height));
        const N = letters.length, W = 6, f = p * (N + W);
        letters.forEach((l, i) => { const c = i < f - W ? '2' : i < f ? '1' : '0'; if (l.dataset.c !== c) l.dataset.c = c; });
        [0.3, 0.6, 0.85].forEach((th, i) => { if (pills[i]) pills[i].classList.toggle('is-on', p >= th); });
      }
      vts.forEach((vt) => {
        if (!vt._map) return;
        const rc = vt.getBoundingClientRect(), target = vh * 0.62 - rc.top, m = vt._map;
        let k = 0; while (k < m.length && m[k] <= target) k++;
        vt.style.setProperty('--p', (k / m.length).toFixed(4));
        vt._items.forEach(([li, y]) => li.classList.toggle('is-on', y <= target));
      });
      const ld = $('.about-lead', root);
      if (ld && leadCh.length) {
        const rc = ld.getBoundingClientRect(), p = cl((vh * 0.8 - rc.top) / Math.max(1, vh * 0.4 + rc.height));
        const N = leadCh.length, W = 6, f = p * (N + W);
        leadCh.forEach((l, i) => { const c = i < f - W ? '2' : i < f ? '1' : '0'; if (l.dataset.c !== c) l.dataset.c = c; });
      }
      const art = $('.art', root);
      if (art && secs.length) {
        const rc = art.getBoundingClientRect(), p = cl((vh * 0.7 - rc.top) / Math.max(1, rc.height));
        q('.toc, .progbar').forEach((el) => el.style.setProperty('--p', p.toFixed(3)));
        let cur = 0;
        secs.forEach((h, i) => { if (h.getBoundingClientRect().top < vh * 0.45) cur = i; });
        tocLinks.forEach((a, i) => a.classList.toggle('on', i === cur));
        if (pbLab) pbLab.textContent = secs[cur].getAttribute('aria-label');
      }
      const ft = $('#ft');
      const fp = cl((vh - $('#main').getBoundingClientRect().bottom) / Math.max(1, ft.offsetHeight));
      ft.style.setProperty('--fp', fp.toFixed(3));
    };
    /* desenha a linha passando pelo centro de cada ícone */
    const layoutVT = () => vts.forEach((vt) => {
      const svg = $('.vt-svg', vt), rail = $('.rail', svg), ink = $('.ink-path', svg);
      const box = vt.getBoundingClientRect(), W = box.width, H = box.height, mob = W < 700, R = mob ? 24 : 42;
      const lis = $$('.vt-it', vt);
      /* no desktop o título não quebra: o item recua o suficiente para caber */
      lis.forEach((li) => { li.style.marginLeft = ''; });
      if (!mob) lis.forEach((li) => { const x = parseFloat(li.style.getPropertyValue('--x')) / 100 * W; li.style.marginLeft = Math.max(0, Math.min(x, W - li.offsetWidth - 4)) + 'px'; });
      const pts = lis.map((li) => { const r = $('.vt-ic', li).getBoundingClientRect(); return { x: r.left + r.width / 2 - box.left, y: r.top + r.height / 2 - box.top }; });
      if (!pts.length) return;
      const sec = vt.closest('section'), below = sec ? sec.getBoundingClientRect().bottom - box.bottom : 70;
      const S = { x: mob ? W - 20 : Math.min(W - 8, pts[0].x + W * 0.3), y: -90 }, E = { x: mob ? pts[pts.length - 1].x : Math.max(8, pts[pts.length - 1].x - W * 0.3), y: H + below + 20 };
      const rects = lis.map((li) => li.getBoundingClientRect());
      const f = (n) => n.toFixed(1);
      const seg = (A, B) => { const dy = (B.y - A.y) * 0.55; return ` C${f(A.x)},${f(A.y + dy)} ${f(B.x)},${f(B.y - dy)} ${f(B.x)},${f(B.y)}`; };
      const loop = (M, sd) => { const sw = sd > 0 ? 0 : 1; return ` A${R},${R} 0 1 ${sw} ${f(M.x + 2 * sd * R)},${f(M.y)} A${R},${R} 0 1 ${sw} ${f(M.x)},${f(M.y)}`; };
      const all = [S, ...pts, E];
      let d = `M${f(S.x)},${f(S.y)}`;
      for (let i = 0; i < all.length - 1; i++) {
        const A = all[i], B = all[i + 1];
        if (i % 2 === 1 && i < all.length - 2 && (mob || Math.abs(B.x - A.x) > W * 0.2)) {
          const gapY = (rects[i - 1].bottom + rects[i].top) / 2 - box.top;
          const M = { x: (A.x + B.x) / 2, y: gapY }, sd = mob ? 1 : (B.x > A.x ? -1 : 1);
          d += seg(A, M) + loop(M, sd) + seg(M, B);
        } else d += seg(A, B);
      }
      svg.setAttribute('viewBox', `0 0 ${f(W)} ${f(H)}`);
      rail.setAttribute('d', d); ink.setAttribute('d', d);
      const L = rail.getTotalLength(), N = 240, map = [];
      for (let k = 0; k < N; k++) map.push(rail.getPointAtLength((L * k) / (N - 1)).y);
      vt._map = map;
      vt._items = lis.map((li, i) => [li, pts[i].y]);
    });
    if (vts.length) {
      layoutVT();
      (document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve()).then(() => { layoutVT(); if (anim) update(); });
      let lt; on(window, 'resize', () => { clearTimeout(lt); lt = setTimeout(() => { layoutVT(); if (anim) update(); }, 120); });
    }
    if (anim) {
      let raf = 0;
      const onScroll = () => {
        const y = window.scrollY, dy = y - st.lastY; st.lastY = y;
        if (dy) { st.dir = dy > 0 ? 1 : -1; st.boost = Math.min(2, st.boost + Math.abs(dy) / 40); }
        if (!raf) raf = requestAnimationFrame(() => { raf = 0; update(); });
      };
      on(window, 'scroll', onScroll, { passive: true });
      on(window, 'resize', onScroll);
      update();
      offs.push(() => cancelAnimationFrame(raf));
    }

    /* letreiro: anda sozinho e acelera com a rolagem */
    const tr_ = $('.mq-track', root);
    if (tr_ && !reduce()) {
      let x = 0, mraf = 0;
      const step = () => {
        const half = tr_.scrollWidth / 2; st.boost *= 0.94;
        x -= 1.1 * (1 + st.boost) * st.dir;
        if (x <= -half) x += half; if (x > 0) x -= half;
        tr_.style.transform = `translate3d(${x}px,0,0)`;
        mraf = requestAnimationFrame(step);
      };
      step();
      offs.push(() => cancelAnimationFrame(mraf));
    }

    /* lettering dos títulos: depois da entrada, solta o recorte para as letras pularem no hover */
    q('.h1').forEach((h) => {
      const last = h.classList.contains('lines') ? $$('.ln > span', h).pop() : $$('.ch', h).pop();
      const settle = () => h.classList.add('settled');
      if (!last || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return settle();
      on(h, 'animationend', (e) => { if (e.target === last) settle(); });
      const tm = setTimeout(settle, 4000); offs.push(() => clearTimeout(tm));
    });

    /* mockups fiéis ao produto (devices.js) */
    if (window.DEV) offs.push(DEV.mountAll(root));

    /* telas recriadas: alternam de estado a cada 2,5 s enquanto aparecem */
    const medias = q('[data-phase]');
    if (medias.length && !reduce()) {
      const vio = new IntersectionObserver((es) => es.forEach((e) => { e.target.dataset.vis = e.isIntersecting ? '1' : '0'; }));
      medias.forEach((m) => vio.observe(m));
      const iv = setInterval(() => medias.forEach((m) => {
        if (m.dataset.vis === '1' && !(st.paused && m.classList.contains('mock-wrap'))) m.dataset.phase = m.dataset.phase === 'b' ? 'a' : 'b';
      }), 2500);
      offs.push(() => { vio.disconnect(); clearInterval(iv); });
    }
    const mt = $('#mock-toggle', root);
    if (mt) {
      if (reduce()) mt.parentElement.hidden = true;
      on(mt, 'click', () => {
        st.paused = !st.paused;
        mt.setAttribute('aria-pressed', String(st.paused));
        mt.innerHTML = (st.paused ? I.play : I.pause) + `<span>${esc(st.paused ? T().play : T().pause)}</span>`;
      });
    }

    /* botão magnético e preenchimento circular */
    if (fine() && !reduce()) {
      q('.mag').forEach((el) => {
        const inner = $('.mag-in', el);
        on(el, 'pointermove', (e) => {
          const b = el.getBoundingClientRect(), dx = e.clientX - (b.left + b.width / 2), dy = e.clientY - (b.top + b.height / 2);
          el.style.transform = `translate(${(dx * 0.35).toFixed(1)}px,${(dy * 0.35).toFixed(1)}px)`;
          if (inner) inner.style.transform = `translate(${(dx * 0.15).toFixed(1)}px,${(dy * 0.15).toFixed(1)}px)`;
        });
        on(el, 'pointerleave', () => { el.style.transform = ''; if (inner) inner.style.transform = ''; });
      });
    }
    q('.fill').forEach((el) => {
      const mv = (e) => { const b = el.getBoundingClientRect(); el.style.setProperty('--mx', (e.clientX - b.left) + 'px'); el.style.setProperty('--my', (e.clientY - b.top) + 'px'); };
      on(el, 'pointerenter', mv); on(el, 'pointermove', mv);
    });

    /* filtros com Flip */
    const flip = (sel, attr, v) => {
      const els = q(sel), firstR = new Map(els.map((e) => [e, e.getBoundingClientRect()]));
      const show = (e) => v === 'all' || e.dataset[attr] === v;
      const leaving = els.filter((e) => !e.classList.contains('is-gone') && !show(e));
      leaving.forEach((e) => e.classList.add('is-leaving'));
      const run = () => {
        leaving.forEach((e) => { e.classList.add('is-gone'); e.classList.remove('is-leaving'); });
        const entering = els.filter((e) => e.classList.contains('is-gone') && show(e));
        entering.forEach((e) => { e.classList.remove('is-gone'); e.classList.add('is-in'); $$('.grp, .lines, .card', e).forEach((x) => x.classList.add('is-in')); });
        if (!reduce()) els.filter(show).forEach((e) => {
          if (entering.includes(e)) { e.animate([{ opacity: 0, transform: 'scale(.9)' }, { opacity: 1, transform: 'none' }], { duration: 400, easing: 'cubic-bezier(.22,1,.36,1)' }); return; }
          const a = firstR.get(e), b = e.getBoundingClientRect(), dx = a.left - b.left, dy = a.top - b.top;
          if (Math.abs(dx) + Math.abs(dy) > 1) e.animate([{ transform: `translate(${dx}px,${dy}px)` }, { transform: 'none' }], { duration: 500, easing: 'cubic-bezier(.65,0,.35,1)' });
        });
        if (anim) update();
      };
      if (reduce() || !leaving.length) run(); else { const tm = setTimeout(run, 200); offs.push(() => clearTimeout(tm)); }
    };
    q('.seg').forEach((seg) => {
      moveSegInd(seg);
      (document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve()).then(() => moveSegInd(seg));
      on(seg, 'click', (e) => {
        const b = e.target.closest('button'); if (!b || b.getAttribute('aria-pressed') === 'true') return;
        $$('button', seg).forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
        moveSegInd(seg);
        if (seg.dataset.filter === 'cases') flip('.cs-grid .card', 'type', b.dataset.v);
        if (seg.dataset.filter === 'res') flip('.res-block', 'cat', b.dataset.v);
      });
    });

    /* testador da fonte: letras que acendem e pulam ao digitar */
    const fin = $('#font-in', root), fout = $('#font-out', root);
    if (fin) {
      let txt = '';
      const chSpan = (ch, i, nw) => `<span class="ch${nw ? ' nw' : ''}" style="--i:${i};--r:${(((i * 37) % 9) - 4)}deg">${esc(ch)}</span>`;
      const set = (v) => {
        const a = [...txt], b = [...v];
        let p = 0; while (p < a.length && p < b.length && a[p] === b[p]) p++;
        $$('.ch', fout).slice(p).forEach((s) => s.remove());
        fout.insertAdjacentHTML('beforeend', b.slice(p).map((ch, k) => chSpan(ch, p + k, txt !== '')).join(''));
        txt = v;
      };
      set(fin.value);
      if (!anim) fout.classList.add('lit');
      on(fin, 'input', () => set(fin.value.slice(0, 60)));
      $$('.font-styles button', root).forEach((b) => on(b, 'click', () => {
        if (b.getAttribute('aria-pressed') === 'true') return;
        $$('.font-styles button', root).forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
        const apply = () => { fout.className = fout.className.replace(/st-\d/, 'st-' + b.dataset.st).replace(' fading', ''); };
        if (reduce()) apply(); else { fout.classList.add('fading'); const tm = setTimeout(apply, 100); offs.push(() => clearTimeout(tm)); }
      }));
    }

    /* mapa do Sobre: cenas que abrem do pino */
    const artEl = $('#about-art', root);
    if (artEl) {
      let city = '';
      const tm = {};
      const open = (k) => {
        const prev = city;
        city = k;
        if (k) { clearTimeout(tm[k]); $('#scene-' + k, root).classList.add('run'); }
        if (prev && prev !== k) tm[prev] = setTimeout(() => { if (city !== prev) $('#scene-' + prev, root).classList.remove('run'); }, 520);
        $$('.scene', artEl).forEach((s) => s.classList.toggle('on', s.id === 'scene-' + city));
        $$('[data-city]', artEl).forEach((b) => b.setAttribute('aria-expanded', String(b.dataset.city === city)));
      };
      on(artEl, 'click', (e) => {
        const c = e.target.closest('[data-city]');
        if (c) { open(city === c.dataset.city ? '' : c.dataset.city); return; }
        if (e.target.closest('[data-close]')) { const was = city; open(''); const p = $(`.pin-btn[data-city="${was}"]`, artEl); p && p.focus(); }
      });
      on(artEl, 'keydown', (e) => { if (e.key === 'Escape' && city) { const was = city; open(''); const p = $(`.pin-btn[data-city="${was}"]`, artEl); p && p.focus(); } });
      on(document, 'click', (e) => { if (city && !artEl.contains(e.target)) open(''); });
      offs.push(() => Object.values(tm).forEach(clearTimeout));
    }
    const lvs = q('.lv');
    if (lvs.length && !reduce()) {
      const lio = new IntersectionObserver((es) => es.forEach((e) => e.target.classList.toggle('run', e.isIntersecting)));
      lvs.forEach((el) => lio.observe(el));
      offs.push(() => lio.disconnect());
    }

    /* sumário do case */
    tocLinks.forEach((a) => on(a, 'click', (e) => { e.preventDefault(); scrollToId(a.dataset.sec); }));
  }

  function moveSegInd(seg) {
    const b = seg.querySelector('button[aria-pressed="true"]'), ind = seg.querySelector('.seg-ind');
    if (!b || !ind) return;
    ind.style.width = b.offsetWidth + 'px';
    ind.style.transform = `translateX(${b.offsetLeft}px)`;
  }

  /* ---------- menu mobile ---------- */
  function closeMenu() {
    const m = $('#hd-menu'); if (!m.classList.contains('open')) return;
    m.classList.remove('open');
    $('#menu-btn').setAttribute('aria-expanded', 'false');
    $('#menu-btn').setAttribute('aria-label', T().menuOpen);
  }
  $('#menu-btn').addEventListener('click', () => {
    const open = !$('#hd-menu').classList.contains('open');
    $('#hd-menu').classList.toggle('open', open);
    $('#menu-btn').setAttribute('aria-expanded', String(open));
    $('#menu-btn').setAttribute('aria-label', open ? T().menuClose : T().menuOpen);
  });

  /* ---------- eventos globais ---------- */
  document.addEventListener('click', (e) => {
    const ph = e.target.closest('[data-ph]');
    if (ph) { e.preventDefault(); toast(T().placeholder); return; }
    const sc = e.target.closest('[data-scroll]');
    if (sc) { e.preventDefault(); scrollToId(sc.dataset.scroll); return; }
    const th = e.target.closest('[data-then]');
    if (th) pendingScroll = th.dataset.then;
    if (e.target.closest('#hd-menu a')) closeMenu();
  });
  $('#talk').addEventListener('click', openContact);
  $('#ovl').addEventListener('keydown', (e) => {
    if (e.key === 'Escape') { closeContact(); return; }
    if (e.key !== 'Tab') return;
    const f = $$('#ovl a, #ovl button'); if (!f.length) return;
    if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f[f.length - 1].focus(); }
    else if (!e.shiftKey && document.activeElement === f[f.length - 1]) { e.preventDefault(); f[0].focus(); }
  });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && $('#hd-menu').classList.contains('open')) { closeMenu(); $('#menu-btn').focus(); } });
  $('#lang').addEventListener('click', (e) => {
    const b = e.target.closest('button'); if (!b || b.dataset.l === lang) return;
    lang = b.dataset.l;
    try { localStorage.setItem('rf-lang', lang); } catch (err) {}
    const y = window.scrollY;
    render(true);
    window.scrollTo(0, y);
  });
  window.addEventListener('hashchange', () => render(false));
  let rt;
  window.addEventListener('resize', () => { clearTimeout(rt); rt = setTimeout(() => $$('.seg').forEach(moveSegInd), 120); });

  /* preloader: só na primeira visita da sessão */
  const pre = $('#pre');
  let showPre = false;
  if (!reduce()) { try { if (!sessionStorage.getItem('rs-pre')) { showPre = true; sessionStorage.setItem('rs-pre', '1'); } } catch (e) {} }
  if (showPre) { pre.hidden = false; setTimeout(() => { pre.hidden = true; }, 1300); }

  render(false);
})();
