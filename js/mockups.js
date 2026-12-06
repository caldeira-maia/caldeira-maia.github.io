/* Mockups animados dos cases: telas recriadas, dados de exemplo.
   Cada mockup tem um quadro de pôster (o resultado, para thumbnail e movimento reduzido)
   e um loop de 10 a 16 s em que cada movimento tem causa. */
(function () {
  class Stop extends Error {}
  const reduce = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const bar = (w, cls = '') => `<i class="bar ${cls}" style="width:${w}"></i>`;
  const fmt = (L) => (v) => Math.round(v).toLocaleString(L === 'en' ? 'en-US' : 'pt-BR');

  /* ---------- peças compartilhadas ---------- */
  const markSvg = `<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="9" cy="9" r="6" fill="var(--orange)"/><path d="M12 22a10 10 0 0 1 10-10v10z" fill="var(--blue)"/></svg>`;
  function side(active, n = 5) {
    let items = '';
    for (let k = 0; k < n; k++) {
      items += k === 1
        ? `<div class="sd-i on"><span class="sd-ic"></span><span>${active}</span></div>`
        : `<div class="sd-i"><span class="sd-ic"></span>${bar(['56%', '64%', '48%', '60%', '52%'][k])}</div>`;
    }
    return `<div class="sd-logo">${markSvg}${bar('46%')}</div>${items}<div class="sd-foot">${bar('70%')}</div>`;
  }
  function win(title, sideHtml, main, cls = '') {
    return `<div class="mw ${cls}"><div class="mw-bar"><span class="dots"><i></i><i></i><i></i></span><span class="mw-url">${title}</span><span class="mw-bar-r">${bar('42px')}</span></div>` +
      `<div class="mw-body"><aside class="mw-side">${sideHtml}</aside><div class="mw-main">${main}</div></div></div>`;
  }
  const cursorSvg = `<svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true"><path d="M4 2.5l15 9.2-6.6 1.4 3.7 7.1-2.9 1.5-3.7-7.2L4.6 19z" fill="var(--ink)" stroke="#fff" stroke-width="1.6" stroke-linejoin="round"/></svg>`;

  /* ---------- motor ---------- */
  function rel(inst, target, ax = 0.5, ay = 0.5) {
    if (target && typeof target.x === 'number') return target;
    const el = typeof target === 'string' ? inst.root.querySelector(target) : target;
    const r = el.getBoundingClientRect(), R = inst.root.getBoundingClientRect(), s = inst.scale || 1;
    return { x: (r.left - R.left + r.width * ax) / s, y: (r.top - R.top + r.height * ay) / s, w: r.width / s, h: r.height / s, l: (r.left - R.left) / s, t: (r.top - R.top) / s };
  }

  function makeCtx(inst, token) {
    const root = inst.root;
    const ctx = {
      L: inst.lang, root, st: inst.state,
      q: (s) => root.querySelector(s),
      qa: (s) => [...root.querySelectorAll(s)],
      alive: () => inst.alive && inst.token === token,
      wait(ms) {
        return new Promise((res, rej) => {
          const id = setTimeout(() => { inst.timers.delete(id); ctx.alive() ? res() : rej(new Stop()); }, ms);
          inst.timers.add(id);
        });
      },
      pos: (t, ax, ay) => rel(inst, t, ax, ay),
      async move(t, dur = 700, ax, ay) {
        const p = rel(inst, t, ax, ay);
        const c = root.querySelector('.mk-cursor');
        c.style.transitionDuration = dur + 'ms';
        c.style.transform = `translate(${p.x}px, ${p.y}px)`;
        inst.cur = p;
        await ctx.wait(dur);
      },
      async click(t) {
        const el = typeof t === 'string' ? root.querySelector(t) : t;
        const c = root.querySelector('.mk-cursor');
        const p = inst.cur || { x: 0, y: 0 };
        const rp = document.createElement('span');
        rp.className = 'mk-ripple';
        rp.style.transform = `translate(${p.x}px, ${p.y}px)`;
        root.appendChild(rp);
        c.classList.add('down'); el && el.classList.add('is-pressed');
        await ctx.wait(130);
        c.classList.remove('down'); el && el.classList.remove('is-pressed');
        setTimeout(() => rp.remove(), 500);
        await ctx.wait(90);
      },
      async tap(t) {
        const p = rel(inst, t);
        const el = typeof t === 'string' ? root.querySelector(t) : t;
        const d = root.querySelector('.mk-touch');
        d.style.transform = `translate(${p.x}px, ${p.y}px)`;
        d.classList.add('on');
        await ctx.wait(160);
        el.classList.add('is-pressed');
        await ctx.wait(140);
        el.classList.remove('is-pressed');
        d.classList.remove('on');
        await ctx.wait(80);
      },
      cls(s, c, on = true) { (typeof s === 'string' ? ctx.qa(s) : [s]).forEach((e) => e.classList.toggle(c, on)); },
      roll(s, txt) { const el = typeof s === 'string' ? root.querySelector(s) : s; if (el) roll(el, txt, inst); },
      count(s, from, to, dur = 600, f) {
        const el = typeof s === 'string' ? root.querySelector(s) : s;
        const fm = f || fmt(inst.lang);
        const t0 = performance.now();
        const step = (now) => {
          if (!ctx.alive()) return;
          const k = Math.min(1, (now - t0) / dur), e = 1 - Math.pow(1 - k, 3);
          el.textContent = fm(from + (to - from) * e);
          if (k < 1) requestAnimationFrame(step);
        };
        requestAnimationFrame(step);
      },
      fly(src, dst, dur = 700) {
        const a = rel(inst, src, 0, 0), b = rel(inst, dst);
        const el = typeof src === 'string' ? root.querySelector(src) : src;
        const c = el.cloneNode(true);
        c.classList.add('mk-fly');
        c.removeAttribute('id');
        c.style.left = a.l + 'px'; c.style.top = a.t + 'px'; c.style.width = a.w + 'px';
        root.appendChild(c);
        const dx = b.x - (a.l + a.w / 2), dy = b.y - (a.t + a.h / 2);
        const an = c.animate([
          { transform: 'translate(0,0) scale(1)', opacity: 1 },
          { transform: `translate(${dx * 0.55}px, ${dy * 0.55 - 30}px) scale(0.95)`, opacity: 1, offset: 0.55 },
          { transform: `translate(${dx}px, ${dy}px) scale(0.6)`, opacity: 0 }
        ], { duration: dur, easing: 'cubic-bezier(0.65, 0, 0.35, 1)' });
        an.onfinish = () => c.remove();
      },
      flip(el, target, dur = 600, prepend = false) {
        const a = el.getBoundingClientRect();
        prepend ? target.prepend(el) : target.appendChild(el);
        const b = el.getBoundingClientRect(), s = inst.scale || 1;
        const dx = (a.left - b.left) / s, dy = (a.top - b.top) / s;
        el.animate([{ transform: `translate(${dx}px, ${dy}px)` }, { transform: 'translate(0,0)' }],
          { duration: dur, easing: 'cubic-bezier(0.65, 0, 0.35, 1)' });
      }
    };
    return ctx;
  }

  function roll(el, txt) {
    if (el.textContent === txt) return;
    const old = document.createElement('span'); old.className = 'r-old'; old.textContent = el.textContent;
    const nw = document.createElement('span'); nw.className = 'r-new'; nw.textContent = txt;
    el.textContent = ''; el.classList.add('rolling'); el.append(old, nw);
    requestAnimationFrame(() => requestAnimationFrame(() => el.classList.add('go')));
    setTimeout(() => { el.classList.remove('rolling', 'go'); el.textContent = txt; }, 380);
  }

  /* ---------- definições ---------- */
  const M = {};

  /* Edify Play: diagnóstico do ano, trilha no nível do aluno e homework, em paisagem */
  M.trail = {
    w: 680, h: 330, phone: true,
    frame: { hero: { padX: 70, top: 44, crop: 30 }, compact: { padX: 12, top: 20, crop: 30 }, thumb: { padX: 44, top: 40, viewW: 640, viewH: 300 } },
    t: (L) => L === 'en'
      ? { hi: 'Hi, Lia', lvl: 'Level', none: 'to find', rail: ['Track', 'Homework', 'Profile', 'Store'], dh: 'Placement test', ds: 'Five questions to find your level', q: 'She ___ to school every day.', opts: ['go', 'goes', 'going'], res: 'Your level', see: 'See my track', track: 'Your track', done: 'Activity done', hw: 'New homework from your teacher', year: 'New school year', unit: 'Unit' }
      : { hi: 'Oi, Lia', lvl: 'Nível', none: 'a descobrir', rail: ['Trilha', 'Homework', 'Perfil', 'Loja'], dh: 'Diagnóstico do ano', ds: 'Cinco perguntas para achar o seu nível', q: 'She ___ to school every day.', opts: ['go', 'goes', 'going'], res: 'Seu nível', see: 'Ver minha trilha', track: 'Sua trilha', done: 'Atividade concluída', hw: 'Novo homework do professor', year: 'Novo ano letivo', unit: 'Unidade' },
    pts: [[40, 118], [112, 70], [184, 118], [256, 70], [328, 118], [400, 70], [472, 118]],
    html(L) {
      const t = this.t(L);
      const icon = (k) => [
        `<svg viewBox="0 0 24 24"><path d="M4 18c3-6 5-6 8-2s5 4 8-2" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/><circle cx="4" cy="18" r="2" fill="currentColor"/><circle cx="20" cy="12" r="2" fill="currentColor"/></svg>`,
        `<svg viewBox="0 0 24 24"><path d="M6 4h9l3 3v13H6z" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round"/><path d="M9 11h6M9 15h4" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg>`,
        `<svg viewBox="0 0 24 24"><circle cx="12" cy="9" r="4" fill="none" stroke="currentColor" stroke-width="2.2"/><path d="M5 20c1.5-4 12.5-4 14 0" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg>`,
        `<svg viewBox="0 0 24 24"><path d="M5 9h14l-1 11H6z" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round"/><path d="M9 9V7a3 3 0 0 1 6 0v2" fill="none" stroke="currentColor" stroke-width="2.2"/></svg>`][k];
      const rail = t.rail.map((r, k) => `<div class="ri ${k === 0 ? 'on' : ''}" ${k === 1 ? 'id="hw"' : ''}>${icon(k)}${k === 1 ? '<b class="rb" id="hwb">1</b>' : ''}<span>${r}</span></div>`).join('');
      const pts = this.pts;
      const d = 'M' + pts.map((p) => p.join(' ')).join(' L');
      const nodes = pts.map((p, k) => `<g class="tn" data-k="${k}" transform="translate(${p[0]} ${p[1]})"><circle r="17"/><path class="tk" d="M-6 0.5l4 4 8-8" /><g class="tl"><rect x="-5" y="-2" width="10" height="8" rx="2"/><path d="M-3 -2v-2a3 3 0 0 1 6 0v2" /></g></g>`).join('');
      return `<div class="phl"><div class="phl-scr">
        <div class="phl-island"></div>
        <nav class="tr-rail">${rail}</nav>
        <div class="tr-main">
          <div class="tr-top"><span class="pp-av">L</span><b>${t.hi}</b><span class="tr-lv">${t.lvl} <span id="lv">${t.none}</span></span></div>
          <div class="tr-pane" id="pA">
            <div class="tr-dh"><b>${t.dh}</b><span class="muted">${t.ds}</span></div>
            <div class="qds">${[0, 1, 2, 3, 4].map((k) => `<i class="qd" data-k="${k}"></i>`).join('')}</div>
            <div class="qc"><span class="qq">${t.q}</span><div class="qo">${t.opts.map((o, k) => `<span class="op" ${k === 1 ? 'id="ok"' : ''}>${o}</span>`).join('')}</div></div>
            <div class="res" id="res"><span class="muted">${t.res}</span><b>A2</b><span class="pp-btn sm" id="see">${t.see}</span></div>
          </div>
          <div class="tr-pane" id="pB">
            <div class="tr-dh"><b>${t.track} · A2</b><span class="muted" id="unit">${t.unit} 4</span></div>
            <svg class="trail" viewBox="0 0 512 170"><path class="tp-base" d="${d}"/><path class="tp-on" id="tpon" d="${d}" pathLength="6"/>${nodes}</svg>
          </div>
        </div>
        <div class="tr-toast" id="tt">${t.done}</div>
        <div class="tr-hn" id="hn"><span class="pp-ic">${markSvg}</span>${t.hw}</div>
        <div class="tr-year" id="yr">${t.year}</div>
        <span class="mk-touch"></span>
      </div></div>`;
    },
    setTrail(ctx, done) {
      ctx.qa('.tn').forEach((n) => { const k = +n.dataset.k; n.classList.toggle('done', k < done); n.classList.toggle('now', k === done); n.classList.toggle('lock', k > done); });
      ctx.q('#tpon').style.strokeDashoffset = String(6 - done);
    },
    poster(ctx) {
      ctx.cls('#pA', 'away'); ctx.cls('#pB', 'in'); ctx.q('#lv').textContent = 'A2';
      this.setTrail(ctx, 3); ctx.cls('#hwb', 'on'); ctx.cls('#hn', 'open');
      ctx.q('#unit').textContent = `${this.t(ctx.L).unit} 4`;
    },
    start(ctx) { this.setTrail(ctx, 2); },
    async loop(ctx) {
      const t = this.t(ctx.L);
      await ctx.wait(600);
      for (let k = 0; k < 3; k++) {
        await ctx.tap('#ok'); ctx.cls('#ok', 'right');
        ctx.q(`.qd[data-k="${k}"]`).classList.add('on');
        await ctx.wait(420); ctx.cls('#ok', 'right', false); ctx.cls('.qc', 'next'); await ctx.wait(200); ctx.cls('.qc', 'next', false);
        await ctx.wait(240);
      }
      ctx.qa('.qd').forEach((q) => q.classList.add('on'));
      ctx.cls('#res', 'open'); ctx.roll('#lv', 'A2');
      await ctx.wait(1300);
      await ctx.tap('#see');
      ctx.cls('#pA', 'away'); ctx.cls('#pB', 'in');
      await ctx.wait(900);
      for (let k = 2; k < 4; k++) {
        await ctx.tap(`.tn[data-k="${k}"] circle`);
        ctx.cls('#tt', 'open'); await ctx.wait(500);
        ctx.q(`.tn[data-k="${k}"]`).classList.add('pop');
        this.setTrail(ctx, k + 1);
        ctx.roll('#unit', `${t.unit} ${k + 2}`);
        await ctx.wait(800); ctx.cls('#tt', 'open', false); await ctx.wait(500);
      }
      ctx.cls('#hwb', 'on'); ctx.cls('#hn', 'open');
      await ctx.wait(2600);
      ctx.cls('#hn', 'open', false); ctx.cls('#yr', 'open'); await ctx.wait(1200);
      ctx.cls('#pB', 'in', false); ctx.cls('#pA', 'away', false); ctx.cls('#res', 'open', false); ctx.cls('#hwb', 'on', false);
      ctx.qa('.qd').forEach((q) => q.classList.remove('on')); ctx.qa('.tn').forEach((n) => n.classList.remove('pop'));
      ctx.q('#lv').textContent = t.none; ctx.q('#unit').textContent = `${t.unit} 4`; this.setTrail(ctx, 2);
      await ctx.wait(500); ctx.cls('#yr', 'open', false);
      await ctx.wait(500);
    }
  };

  /* Discovery de personas: arquétipos de professor e de aluno */
  M.personas = {
    w: 720, h: 460, compactW: 460,
    frame: { hero: { padX: 70, top: 48, crop: 30 }, compact: { padX: 18, top: 24, crop: 30 }, thumb: { padX: 40, top: 36, viewW: 640, viewH: 330 } },
    t: (L) => L === 'en'
      ? { title: 'Archetypes', tabs: ['Teachers', 'Students'], hyp: 'Hypothesis to confirm', q: ['Feels', 'Thinks', 'Does', 'Says'], pain: 'Core pain', stage: 'Stage', drive: 'What drives them',
          t: [['The pragmatist', 'Rework', ['Short on time and return', 'Training has to pay off', 'Avoids after-hours training', 'This makes more work for me']], ['The first mover', 'No path, no stage', ['Recognized, eager to grow', "What's my next course?", 'Goes to conferences, starts projects', 'I want knowledge and a stage']], ['The coordinator', 'Proving value to families', ['Respected, tired, still motivated', 'We have a lot to share', 'Joins the yearly planning', 'Let me show what we did']], ['The skeptic', 'Zero adoption', ['Disillusioned with new things', "That won't work in my class", 'Skips training', 'This could have come ready']], ['The new graduate', 'Engaged, without transfer', ['Excited and overloaded', 'I listen, but how do I apply it?', 'Joins training, then stops', 'A good class is one where they sing']]] }
      : { title: 'Arquétipos', tabs: ['Professores', 'Alunos'], hyp: 'Hipótese a confirmar', q: ['Sente', 'Pensa', 'Faz', 'Fala'], pain: 'Dor central', stage: 'Estágio', drive: 'O que motiva',
          t: [['A pragmática', 'Retrabalho', ['Pouco tempo e pouco retorno', 'A formação tem que valer', 'Evita formação fora do horário', 'Isso me dá mais trabalho']], ['O first mover', 'Falta de trilha e de palco', ['Reconhecido e com pressa de crescer', 'Qual o próximo curso?', 'Vai a congressos e cria projetos', 'Quero conhecimento e palco']], ['A coordenadora', 'Provar valor às famílias', ['Prestigiada, cansada e motivada', 'Temos muito a compartilhar', 'Entra no planejamento anual', 'Quer mostrar o que fez']], ['O cético', 'Adoção zero', ['Desiludido com novidades', 'Na minha sala isso não funciona', 'Ignora a formação', 'Isso já podia vir pronto']], ['A recém-formada', 'Engaja sem transferir', ['Animada e sobrecarregada', 'Ouço, mas não sei aplicar', 'Participa e não aplica depois', 'Boa aula é quando eles cantam']]] },
    html(L) {
      const t = this.t(L);
      const main = `<div class="ps-h"><b class="db-t">${t.title}</b><div class="ps-tabs"><span class="pt on" id="tabT">${t.tabs[0]}</span><span class="pt" id="tabS">${t.tabs[1]}</span></div><span class="tag hyp">${t.hyp}</span></div>
        <div class="ps">
          <div class="ps-list" id="plist"></div>
          <div class="ps-card" id="card"></div>
        </div>`;
      return win(`discovery · personas`, side('Personas'), main) + `<span class="mk-cursor">${cursorSvg}</span>`;
    },
    list(ctx, mode, active) {
      const t = this.t(ctx.L);
      const items = mode === 'T' ? t.t.map((x) => x[0]) : (window.ARCH ? window.ARCH.students[ctx.L].items.map((x) => x[0]) : []);
      ctx.q('#plist').innerHTML = items.map((x, k) => `<span class="pa ${k === active ? 'on' : ''}" data-k="${k}"><i></i>${x}</span>`).join('');
    },
    card(ctx, mode, k) {
      const t = this.t(ctx.L);
      if (mode === 'T') {
        const p = t.t[k];
        ctx.q('#card').innerHTML = `<div class="pc-h"><span class="pc-av">${p[0].split(' ').pop().slice(0, 1).toUpperCase()}</span><div><b>${p[0]}</b><span class="muted sm">${t.pain}: ${p[1]}</span></div></div>
          <div class="q4">${t.q.map((q, i) => `<div class="q4i" style="--i:${i}"><span class="muted sm">${q}</span><span>${p[2][i]}</span></div>`).join('')}</div>`;
      } else {
        const s = window.ARCH.students[ctx.L].items[k];
        const bands = window.ARCH.students[ctx.L].items.map((x, i) => `<i class="${i === k ? 'on' : ''}"><span>${x[0].replace(/[^0-9 a-z]/gi, '').trim().split(' ').filter(Boolean).filter((w) => /\d/.test(w)).join('–')}</span></i>`).join('');
        ctx.q('#card').innerHTML = `<div class="pc-h"><span class="pc-av s">${k + 1}</span><div><b>${s[1]}</b><span class="muted sm">${s[0]}</span></div></div>
          <div class="bands">${bands}</div>
          <div class="q4 two"><div class="q4i" style="--i:0"><span class="muted sm">${t.stage}</span><span>${s[2]}</span></div><div class="q4i" style="--i:1"><span class="muted sm">${t.drive}</span><span>${s[3]}</span></div></div>`;
      }
    },
    async swap(ctx, mode, k) {
      ctx.cls('#card', 'swap'); await ctx.wait(200);
      this.card(ctx, mode, k);
      ctx.qa('.pa').forEach((p) => p.classList.toggle('on', +p.dataset.k === k));
      ctx.cls('#card', 'swap', false);
    },
    poster(ctx) {
      this.list(ctx, 'T', 1); this.card(ctx, 'T', 1);
      const p = ctx.pos('.pa[data-k="1"]', 0.7, 0.6); ctx.q('.mk-cursor').style.transform = `translate(${p.x}px, ${p.y}px)`;
    },
    start(ctx) { this.list(ctx, 'T', 0); this.card(ctx, 'T', 0); ctx.q('.mk-cursor').style.transform = 'translate(560px, 400px)'; },
    async loop(ctx) {
      await ctx.wait(900);
      for (const k of [1, 3]) {
        await ctx.move(`.pa[data-k="${k}"]`, 750, 0.5, 0.6); await ctx.click(`.pa[data-k="${k}"]`);
        await this.swap(ctx, 'T', k); await ctx.wait(2300);
      }
      await ctx.move('#tabS', 800); await ctx.click('#tabS');
      ctx.cls('#tabS', 'on'); ctx.cls('#tabT', 'on', false);
      ctx.cls('#card', 'swap'); await ctx.wait(200); this.list(ctx, 'S', 1); this.card(ctx, 'S', 1); ctx.cls('#card', 'swap', false);
      await ctx.wait(2000);
      await ctx.move('.pa[data-k="3"]', 650, 0.5, 0.6); await ctx.click('.pa[data-k="3"]');
      await this.swap(ctx, 'S', 3); await ctx.wait(2600);
      await ctx.move('#tabT', 800); await ctx.click('#tabT');
      ctx.cls('#tabT', 'on'); ctx.cls('#tabS', 'on', false);
      ctx.cls('#card', 'swap'); await ctx.wait(200); this.list(ctx, 'T', 0); this.card(ctx, 'T', 0); ctx.cls('#card', 'swap', false);
      await ctx.move({ x: 560, y: 400 }, 700);
      await ctx.wait(600);
    }
  };

  /* Teacher's Rewards: Teacher's Toolkit */
  M.rewards = {
    w: 720, h: 460, compactW: 460,
    frame: { hero: { padX: 70, top: 48, crop: 36 }, compact: { padX: 18, top: 24, crop: 36 }, thumb: { padX: 40, top: 36, viewW: 640, viewH: 330 } },
    t: (L) => L === 'en'
      ? { bal: 'Your balance', vou: 'Voucher', of: 'of 2,000', redeem: 'Redeem voucher', list: "This week's training", week: 'Week', done: 'Done', go: 'Complete', toast: 'Voucher redeemed', sets: [['Oral Clinic B1', 'Assessment module', 'English mock test', 'Guided reading'], ['Oral Clinic B2', 'AI conversation practice', 'Pronunciation module', 'Lesson plan review']] }
      : { bal: 'Seu saldo', vou: 'Voucher', of: 'de 2.000', redeem: 'Resgatar voucher', list: 'Formações desta semana', week: 'Semana', done: 'Feito', go: 'Concluir', toast: 'Voucher resgatado', sets: [['Oral Clinic B1', 'Módulo de avaliação', 'Simulado de inglês', 'Leitura guiada'], ['Oral Clinic B2', 'Prática de conversa com IA', 'Módulo de pronúncia', 'Plano de aula comentado']] },
    rows(ctx, set) {
      const t = this.t(ctx.L);
      return t.sets[set].map((l, k) => `<div class="rw" data-k="${k}"><span class="ck"><svg viewBox="0 0 24 24"><path d="M5 12.5l4.2 4.2L19 7" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg></span><span class="rw-l">${l}</span><span class="pts">+500</span><span class="rw-b"><span class="b-go">${t.go}</span><span class="b-ok">${t.done}</span></span></div>`).join('');
    },
    html(L) {
      const t = this.t(L);
      const main = `<div class="rw-head">
          <div><span class="muted sm">${t.bal}</span><div class="bal"><span id="bal" class="num">0</span> <span class="unit">EdiCoins</span></div></div>
          <div class="vou"><div class="vou-r"><b>${t.vou}</b><span class="muted sm"><span id="pv" class="num">0</span> ${t.of}</span></div><div class="trk"><i id="prog"></i></div><button class="mbtn" id="redeem" tabindex="-1">${t.redeem}</button></div>
        </div>
        <div class="rw-lh"><b>${t.list}</b><span class="chip-s" id="wk">${t.week} 12</span></div>
        <div class="rw-list" id="list"></div>
        <div class="mtoast" id="toast"><span class="ck on"><svg viewBox="0 0 24 24"><path d="M5 12.5l4.2 4.2L19 7" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg></span>${t.toast}</div>`;
      return win(`toolkit.edify.com.br/rewards`, side("Rewards"), main) + `<span class="mk-cursor">${cursorSvg}</span>`;
    },
    poster(ctx) {
      ctx.q('#list').innerHTML = this.rows(ctx, 0);
      [0, 1, 2].forEach((k) => ctx.q(`.rw[data-k="${k}"]`).classList.add('done'));
      ctx.q('#bal').textContent = fmt(ctx.L)(1500); ctx.q('#pv').textContent = fmt(ctx.L)(1500);
      ctx.q('#prog').style.transform = 'scaleX(.75)';
      const p = ctx.pos('.rw[data-k="3"] .rw-b', 0.4, 0.6); ctx.q('.mk-cursor').style.transform = `translate(${p.x}px, ${p.y}px)`;
    },
    start(ctx) { ctx.st.set = ctx.st.set || 0; ctx.st.wk = ctx.st.wk || 12; ctx.q('#list').innerHTML = this.rows(ctx, ctx.st.set); ctx.q('#wk').textContent = `${this.t(ctx.L).week} ${ctx.st.wk}`; ctx.q('.mk-cursor').style.transform = 'translate(560px, 420px)'; },
    async loop(ctx) {
      const t = this.t(ctx.L), f = fmt(ctx.L);
      await ctx.wait(500);
      for (let k = 0; k < 4; k++) {
        const r = ctx.q(`.rw[data-k="${k}"]`);
        await ctx.move(r.querySelector('.rw-b'), k === 0 ? 800 : 520, 0.4, 0.6);
        await ctx.click(r.querySelector('.rw-b'));
        r.classList.add('done');
        ctx.fly(r.querySelector('.pts'), '#bal', 700);
        await ctx.wait(520);
        ctx.count('#bal', k * 500, (k + 1) * 500, 450); ctx.count('#pv', k * 500, (k + 1) * 500, 450);
        ctx.q('#prog').style.transform = `scaleX(${(k + 1) / 4})`;
        await ctx.wait(380);
      }
      ctx.cls('#redeem', 'ready');
      await ctx.wait(500);
      await ctx.move('#redeem', 650);
      await ctx.click('#redeem');
      ctx.cls('#toast', 'open');
      ctx.count('#bal', 2000, 0, 700); ctx.count('#pv', 2000, 0, 700);
      ctx.q('#prog').style.transform = 'scaleX(0)';
      ctx.cls('#redeem', 'ready', false);
      await ctx.wait(1800);
      ctx.cls('#toast', 'open', false);
      await ctx.move({ x: 560, y: 420 }, 600);
      ctx.st.set = 1 - ctx.st.set; ctx.st.wk += 1;
      ctx.roll('#wk', `${t.week} ${ctx.st.wk}`);
      ctx.cls('#list', 'swap');
      await ctx.wait(260);
      ctx.q('#list').innerHTML = this.rows(ctx, ctx.st.set);
      ctx.cls('#list', 'swap', false);
      await ctx.wait(700);
    }
  };

  /* Dashboard Nave: filtro que vale para o painel todo + definição no card */
  M.dash = {
    w: 720, h: 460, compactW: 460,
    frame: { hero: { padX: 70, top: 48, crop: 40 }, compact: { padX: 18, top: 24, crop: 40 }, thumb: { padX: 40, top: 36, viewW: 640, viewH: 330 } },
    t: (L) => L === 'en'
      ? { title: 'Overview', fake: 'Sample data', period: 'Period', seg: 'Segment', opts: ['All', 'Elementary', 'Middle school', 'High school'], k: ['Active schools', 'Renewal', 'Platform usage'], chart: 'Schools per year', tipH: 'How we calculate it', tip: 'Schools that renewed ÷ schools with a contract at the end of last year. Source: contracts base.' }
      : { title: 'Visão geral', fake: 'Dados fictícios', period: 'Período', seg: 'Segmento', opts: ['Todos', 'Anos iniciais', 'Anos finais', 'Ensino médio'], k: ['Escolas ativas', 'Renovação', 'Uso da plataforma'], chart: 'Escolas por ano', tipH: 'Como calculamos', tip: 'Escolas que renovaram ÷ escolas com contrato no fim do ano anterior. Fonte: base de contratos.' },
    vals: { 0: [640, '78%', '41%', [44, 58, 72, 86]], 2: [212, '82%', '47%', [30, 40, 52, 64]] },
    html(L) {
      const t = this.t(L), v = this.vals[0];
      const kp = t.k.map((k, i) => `<div class="kp"><span class="muted sm">${k}${i === 1 ? ` <span class="info" id="info">i</span>` : ''}</span><b class="num kpv" id="kv${i}">${i === 0 ? fmt(L)(v[0]) : v[i]}</b>${bar(['70%', '54%', '62%'][i], 'spark')}</div>`).join('');
      const bars = ['2024', '2025', '2026', '2027'].map((y, i) => `<div class="cb"><i style="--h:${v[3][i]}%" data-i="${i}"></i><span>${y}</span></div>`).join('');
      const opts = t.opts.map((o, i) => `<div class="mo" id="opt-${i}">${o}</div>`).join('');
      const main = `<div class="db-h"><b class="db-t">${t.title}</b><span class="tag">${t.fake}</span></div>
        <div class="db-f"><span class="chipf">${t.period} · 2026</span><span class="chipf on" id="seg">${t.seg} · <span class="v" id="segv">${t.opts[0]}</span><svg viewBox="0 0 24 24" width="14" height="14"><path d="M6 9l6 6 6-6" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg></span><span class="chipf">${bar('40px')}</span>
          <div class="mmenu" id="menu">${opts}</div></div>
        <div class="db-k">${kp}</div>
        <div class="db-c"><b class="sm">${t.chart}</b><div class="cbars">${bars}</div></div>
        <div class="mtip" id="tip"><b>${t.tipH}</b><span>${t.tip}</span></div>`;
      return win(`painel.navealvela.com.br`, side('Home'), main) + `<span class="mk-cursor">${cursorSvg}</span>`;
    },
    apply(ctx, i, animate) {
      const v = this.vals[i], t = this.t(ctx.L);
      if (animate) {
        ctx.roll('#segv', t.opts[i]);
        [0, 1, 2].forEach((k) => setTimeout(() => { if (!ctx.alive()) return; k === 0 ? ctx.count('#kv0', i === 2 ? 640 : 212, v[0], 500) : ctx.roll(`#kv${k}`, v[k]); }, 90 * k + 120));
      } else {
        ctx.q('#segv').textContent = t.opts[i]; ctx.q('#kv0').textContent = fmt(ctx.L)(v[0]); ctx.q('#kv1').textContent = v[1]; ctx.q('#kv2').textContent = v[2];
      }
      ctx.qa('.cb i').forEach((b, k) => b.style.setProperty('--h', v[3][k] + '%'));
    },
    poster(ctx) {
      this.apply(ctx, 2, false); ctx.cls('#tip', 'open');
      const p = ctx.pos('#info', 0.6, 0.7); ctx.q('.mk-cursor').style.transform = `translate(${p.x}px, ${p.y}px)`;
    },
    start(ctx) { ctx.q('.mk-cursor').style.transform = 'translate(520px, 400px)'; },
    async loop(ctx) {
      await ctx.wait(600);
      await ctx.move('#seg', 800); await ctx.click('#seg');
      ctx.cls('#menu', 'open'); await ctx.wait(420);
      await ctx.move('#opt-2', 480); ctx.cls('#opt-2', 'hover'); await ctx.wait(220);
      await ctx.click('#opt-2'); ctx.cls('#menu', 'open', false); ctx.cls('#opt-2', 'hover', false);
      this.apply(ctx, 2, true);
      await ctx.wait(1200);
      await ctx.move('#info', 750, 0.6, 0.7); ctx.cls('#tip', 'open');
      await ctx.wait(2800);
      ctx.cls('#tip', 'open', false);
      await ctx.move('#seg', 700); await ctx.click('#seg');
      ctx.cls('#menu', 'open'); await ctx.wait(380);
      await ctx.move('#opt-0', 450); ctx.cls('#opt-0', 'hover'); await ctx.wait(200);
      await ctx.click('#opt-0'); ctx.cls('#menu', 'open', false); ctx.cls('#opt-0', 'hover', false);
      this.apply(ctx, 0, true);
      await ctx.move({ x: 520, y: 400 }, 700);
      await ctx.wait(1000);
    }
  };

  /* EdifyCert: trilha de preparação no My Development */
  M.cert = {
    w: 720, h: 460, compactW: 460,
    frame: { hero: { padX: 70, top: 48, crop: 30 }, compact: { padX: 18, top: 24, crop: 30 }, thumb: { padX: 40, top: 36, viewW: 640, viewH: 330 } },
    t: (L) => L === 'en'
      ? { title: 'Your preparation', of: 'of 7', steps: ['Sign-up', 'Level module', 'Oral Clinic', 'Mock test', 'Reading', 'Listening', 'Speaking'], goal: 'Goal', talks: 'Edify Talks · AI practice', q: 'Tell me about your last class.', a: 'We read a story and acted it out.', coin: '+300 EdiCoins', cert: 'EdifyCert certificate', ppl: [['Ana Lima', 'AL', 'B2'], ['Caio Reis', 'CR', 'C1']] }
      : { title: 'Sua preparação', of: 'de 7', steps: ['Inscrição', 'Módulo do seu nível', 'Oral Clinic', 'Simulado', 'Reading', 'Listening', 'Speaking'], goal: 'Meta', talks: 'Edify Talks · prática com IA', q: 'Tell me about your last class.', a: 'We read a story and acted it out.', coin: '+300 EdiCoins', cert: 'Certificado EdifyCert', ppl: [['Ana Lima', 'AL', 'B2'], ['Caio Reis', 'CR', 'C1']] },
    html(L) {
      const t = this.t(L), p = t.ppl[0];
      const steps = t.steps.map((s, k) => `<div class="st" data-k="${k}"><span class="sd"><svg viewBox="0 0 24 24"><path d="M5 12.5l4.2 4.2L19 7" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg></span><span class="st-l">${s}</span></div>`).join('');
      const main = `<div class="ct">
        <div class="ct-l"><div class="ct-h"><b>${t.title}</b><span class="muted sm"><span id="cnt" class="num">0</span> ${t.of}</span></div><div class="steps">${steps}</div><span class="coin" id="coin">${t.coin}</span></div>
        <div class="ct-r">
          <div class="who"><span class="av" id="av">${p[1]}</span><div><b id="nm">${p[0]}</b><span class="muted sm">${t.goal}: <span id="lv">${p[2]}</span></span></div></div>
          <div class="pane">
            <div class="chat" id="chat"><span class="muted sm">${t.talks}</span><div class="bub ai" id="b1"><span id="b1t"></span></div><div class="bub me" id="b2">${t.a}</div>${bar('60%')}${bar('40%')}</div>
            <div class="certc" id="certc"><span class="seal">${markSvg}</span><span class="muted sm">${t.cert}</span><b class="lvl" id="lv2">${p[2]}</b><span id="nm2">${p[0]}</span>${bar('70%')}</div>
          </div>
        </div></div>`;
      return win(`edify.com.br/my-development`, side('EdifyCert'), main);
    },
    setStep(ctx, n) { ctx.qa('.st').forEach((s) => { const k = +s.dataset.k; s.classList.toggle('done', k < n); s.classList.toggle('now', k === n); }); ctx.q('#cnt').textContent = n; },
    person(ctx, i) { const p = this.t(ctx.L).ppl[i]; ctx.q('#av').textContent = p[1]; ctx.q('#nm').textContent = p[0]; ctx.q('#lv').textContent = p[2]; ctx.q('#lv2').textContent = p[2]; ctx.q('#nm2').textContent = p[0]; },
    poster(ctx) { this.setStep(ctx, 7); ctx.cls('#certc', 'open'); ctx.cls('#chat', 'away'); },
    start(ctx) { ctx.st.p = ctx.st.p || 0; this.person(ctx, ctx.st.p); this.setStep(ctx, 0); },
    async loop(ctx) {
      const t = this.t(ctx.L);
      await ctx.wait(600);
      for (let k = 0; k < 7; k++) {
        if (k === 2) {
          ctx.cls('#b1', 'open'); const el = ctx.q('#b1t');
          for (let c = 1; c <= t.q.length; c++) { el.textContent = t.q.slice(0, c); await ctx.wait(28); }
          await ctx.wait(500); ctx.cls('#b2', 'open'); await ctx.wait(900);
        }
        ctx.qa('.st')[k].classList.add('pop');
        this.setStep(ctx, k + 1); ctx.roll('#cnt', String(k + 1)); ctx.q('#cnt').textContent = String(k + 1);
        if (k === 3) { const p = ctx.pos(ctx.qa('.st')[3], 1, 0.5); const c = ctx.q('#coin'); c.style.top = (p.y - ctx.pos('.ct-l', 0, 0).t - 14) + 'px'; ctx.cls('#coin', 'open'); setTimeout(() => ctx.alive() && ctx.cls('#coin', 'open', false), 1300); }
        await ctx.wait(k === 6 ? 500 : 650);
      }
      ctx.cls('#chat', 'away'); await ctx.wait(220); ctx.cls('#certc', 'open');
      await ctx.wait(2800);
      ctx.st.p = 1 - ctx.st.p;
      ctx.cls('#certc', 'open', false); await ctx.wait(250);
      ctx.cls('.who', 'swap'); await ctx.wait(200); this.person(ctx, ctx.st.p); ctx.cls('.who', 'swap', false);
      [...ctx.qa('.st')].reverse().forEach((s, k) => setTimeout(() => { s.classList.remove('done', 'pop'); }, k * 40));
      await ctx.wait(420); this.setStep(ctx, 0);
      ctx.cls('#chat', 'away', false); ctx.cls('#b1', 'open', false); ctx.cls('#b2', 'open', false); ctx.q('#b1t').textContent = '';
      await ctx.wait(500);
    }
  };

  /* Diagnóstico Nave: dores priorizadas por impacto e desdobradas em testes pequenos */
  M.diag = {
    w: 720, h: 460, compactW: 460,
    frame: { hero: { padX: 70, top: 48, crop: 30 }, compact: { padX: 18, top: 24, crop: 30 }, thumb: { padX: 40, top: 36, viewW: 640, viewH: 330 } },
    dest: ['q1', 'q0', 'q2', 'q3', 'q0', 'q1', 'q2', 'q3', 'q1', 'q0', 'q3', 'q2', 'q1', 'q2', 'q3', 'q1'],
    t: (L) => L === 'en'
      ? { title: 'Portfolio diagnosis', redo: 'New reading', pool: 'Mapped pains', roll: 'Rollout', slots: ['Pilot', 'MVP', 'Project'], y: 'Revenue impact', x: 'Effort', stamp: 'Plan approved' }
      : { title: 'Diagnóstico de portfólio', redo: 'Refazer leitura', pool: 'Dores mapeadas', roll: 'Desdobramento', slots: ['Piloto', 'MVP', 'Projeto'], y: 'Impacto em receita', x: 'Esforço', stamp: 'Plano aprovado' },
    html(L) {
      const t = this.t(L);
      const chips = this.dest.map((d, k) => `<span class="pc" data-k="${k}" data-d="${d}"><i></i><em></em></span>`).join('');
      const slots = t.slots.map((s, k) => `<div class="slot"><span class="sm">${s}</span><div class="slot-b" id="sl${k}"></div></div>`).join('');
      const main = `<div class="dg-h"><b class="db-t">${t.title}</b><span class="mbtn ghost" id="redo">${t.redo}</span></div>
        <div class="dg">
          <div class="dg-pool"><span class="muted sm">${t.pool}</span><div class="pool" id="pool">${chips}</div></div>
          <div class="dg-mx"><span class="ax-y">${t.y}</span><div class="mx"><div class="q" id="q0"></div><div class="q" id="q1"></div><div class="q" id="q2"></div><div class="q" id="q3"></div></div><span class="ax-x">${t.x}</span><span class="stamp" id="stamp">${t.stamp}</span></div>
          <div class="dg-own"><span class="muted sm">${t.roll}</span><div class="slots">${slots}</div></div>
        </div>`;
      return win(`portfolio · diagnóstico`, side(L === 'en' ? 'Analysis' : 'Análises'), main) + `<span class="mk-cursor">${cursorSvg}</span>`;
    },
    poster(ctx) {
      ctx.qa('.pc').forEach((c) => ctx.q('#' + c.dataset.d).appendChild(c));
      this.hot(ctx, true);
      ctx.qa('#q0 .pc').forEach((c, k) => ctx.q('#sl' + k).appendChild(c));
      ctx.cls('#stamp', 'open');
      const p = ctx.pos('#redo', 0.5, 0.6); ctx.q('.mk-cursor').style.transform = `translate(${p.x + 40}px, ${p.y + 60}px)`;
    },
    hot(ctx, on) { ctx.qa('.pc[data-d="q0"]').forEach((c, k) => { c.classList.toggle('hot', on); c.querySelector('em').textContent = on ? String(k + 1) : ''; }); },
    start(ctx) { ctx.q('.mk-cursor').style.transform = 'translate(600px, 380px)'; },
    async loop(ctx) {
      await ctx.wait(700);
      for (const c of ctx.qa('.pc')) { ctx.flip(c, ctx.q('#' + c.dataset.d), 620); await ctx.wait(110); }
      await ctx.wait(800);
      this.hot(ctx, true); await ctx.wait(900);
      const hot = ctx.qa('#q0 .pc');
      for (let k = 0; k < hot.length; k++) { ctx.flip(hot[k], ctx.q('#sl' + k), 600); await ctx.wait(260); }
      await ctx.wait(500);
      ctx.cls('#stamp', 'open'); await ctx.wait(2800);
      await ctx.move('#redo', 800, 0.5, 0.6); await ctx.click('#redo');
      ctx.cls('#stamp', 'open', false); this.hot(ctx, false);
      for (const c of ctx.qa('.pc').sort((a, b) => a.dataset.k - b.dataset.k)) { ctx.flip(c, ctx.q('#pool'), 480); await ctx.wait(30); }
      await ctx.move({ x: 600, y: 380 }, 700);
      await ctx.wait(500);
    }
  };

  /* Nave na Prática: Weekly de Formação */
  M.weekly = {
    w: 720, h: 460, compactW: 460,
    frame: { hero: { padX: 70, top: 48, crop: 40 }, compact: { padX: 18, top: 24, crop: 40 }, thumb: { padX: 40, top: 36, viewW: 640, viewH: 330 } },
    t: (L) => L === 'en'
      ? { title: 'Training Weekly', week: 'Week', cd1: 'Recording in', cd2: 'days', cols: ['Agreed', 'Delivered', 'Next steps', 'Open items'], c1: ['Videocast script', 'Opening live deck'], c2: 'Rehearsal by block', c4: ['Recording budget', 'Review capacity'], none: 'No owner', areas: ['Ana', 'Bruno', 'Carla'], due: 'by Fri' }
      : { title: 'Weekly de Formação', week: 'Semana', cd1: 'Gravação em', cd2: 'dias', cols: ['Combinado', 'Entregue', 'Próximos passos', 'Pendências'], c1: ['Roteiro do videocast', 'Deck da live de abertura'], c2: 'Ensaio por bloco', c4: ['Orçamento da gravação', 'Capacidade de revisão'], none: 'Sem dono', areas: ['Ana', 'Bruno', 'Carla'], due: 'até sex' },
    html(L) {
      const t = this.t(L);
      const card = (id, title, foot, cls = '') => `<div class="cd ${cls}" ${id ? `id="${id}"` : ''}>${title ? `<b>${title}</b>` : bar('76%')}${bar('54%')}<div class="cd-f">${foot}</div></div>`;
      const av = (c, i) => `<span class="av s" style="--c:${c}">${i}</span>`;
      const main = `<div class="wk-h"><b class="db-t">${t.title}</b><span class="chip-s" id="wk">${t.week} 12</span><span class="cdn">${t.cd1} <span id="cd" class="num">9</span> ${t.cd2}</span></div>
        <div class="wk">
          <div class="col"><span class="col-h">${t.cols[0]}</span><div class="col-b" id="col0">${card('c1', t.c1[0], av('var(--blue)', 'DI') + '<span class="dt">qui</span>')}${card('', '', av('var(--ink)', 'BR'))}</div></div>
          <div class="col"><span class="col-h">${t.cols[1]}</span><div class="col-b" id="col1">${card('', '', av('var(--orange)', 'CA'))}</div></div>
          <div class="col"><span class="col-h">${t.cols[2]}</span><div class="col-b" id="col2">${card('', t.c2, av('var(--blue)', 'EL') + '<span class="dt">seg</span>')}${card('', '', av('var(--ink)', 'FE'))}</div></div>
          <div class="col"><span class="col-h">${t.cols[3]}</span><div class="col-b" id="col3">${card('c4', t.c4[0], `<span class="own-b" id="ownb"><span class="av s add" id="oav" style="--c:var(--orange)">AN</span><span class="bd" id="bd">${t.none}</span></span>`)}</div></div>
          <div class="mmenu am" id="am">${t.areas.map((a, i) => `<div class="mo" id="ar-${i}">${a}</div>`).join('')}</div>
        </div>`;
      return win(`weekly · nave na prática`, side(L === 'en' ? 'Projects' : 'Projetos'), main) + `<span class="mk-cursor">${cursorSvg}</span>`;
    },
    poster(ctx) {
      const t = this.t(ctx.L);
      ctx.q('#col1').prepend(ctx.q('#c1'));
      ctx.cls('#ownb', 'set'); ctx.q('#bd').textContent = t.due;
      ctx.q('#cd').textContent = '8';
      const p = ctx.pos('#ownb', 0.5, 0.5); ctx.q('.mk-cursor').style.transform = `translate(${p.x + 10}px, ${p.y + 16}px)`;
    },
    start(ctx) {
      const t = this.t(ctx.L);
      ctx.st.set = ctx.st.set || 0; ctx.st.wk = ctx.st.wk || 12; ctx.st.cd = ctx.st.cd || 9;
      ctx.q('#c1 b').textContent = t.c1[ctx.st.set]; ctx.q('#c4 b').textContent = t.c4[ctx.st.set];
      ctx.q('#wk').textContent = `${t.week} ${ctx.st.wk}`; ctx.q('#cd').textContent = ctx.st.cd;
      ctx.q('.mk-cursor').style.transform = 'translate(600px, 400px)';
    },
    async loop(ctx) {
      const t = this.t(ctx.L);
      await ctx.wait(600);
      const c1 = ctx.q('#c1');
      await ctx.move(c1, 800, 0.3, 0.35);
      ctx.cls('.mk-cursor', 'grab'); c1.classList.add('lift'); await ctx.wait(180);
      const a = ctx.pos(c1, 0.3, 0.35), b = ctx.pos('#col1', 0.3, 0.12);
      c1.style.transition = 'transform 900ms cubic-bezier(0.65,0,0.35,1)';
      c1.style.transform = `translate(${b.x - a.x}px, ${b.y - a.y}px) rotate(-2deg)`;
      await ctx.move(b, 900);
      const ra = c1.getBoundingClientRect();
      c1.style.transition = 'none'; c1.style.transform = '';
      ctx.q('#col1').prepend(c1);
      const rb = c1.getBoundingClientRect();
      const s = (rb.width / (ctx.pos(c1).w || 1)) || 1;
      c1.animate([{ transform: `translate(${(ra.left - rb.left) / s}px, ${(ra.top - rb.top) / s}px) rotate(-2deg)` }, { transform: 'translate(0,0)' }], { duration: 240, easing: 'cubic-bezier(0.23,1,0.32,1)' });
      c1.style.transition = '';
      c1.classList.remove('lift'); ctx.cls('.mk-cursor', 'grab', false);
      await ctx.wait(700);
      await ctx.move('#bd', 750); await ctx.click('#bd');
      const pb = ctx.pos('#ownb', 0, 1); const am = ctx.q('#am'); am.style.left = (pb.l - ctx.pos('.wk', 0, 0).l) + 'px'; am.style.top = (pb.t + pb.h - ctx.pos('.wk', 0, 0).t + 6) + 'px';
      ctx.cls('#am', 'open'); await ctx.wait(380);
      await ctx.move('#ar-0', 420); ctx.cls('#ar-0', 'hover'); await ctx.wait(200);
      await ctx.click('#ar-0'); ctx.cls('#am', 'open', false); ctx.cls('#ar-0', 'hover', false);
      ctx.cls('#ownb', 'set'); ctx.roll('#bd', t.due);
      await ctx.wait(900);
      ctx.st.cd = ctx.st.cd > 3 ? ctx.st.cd - 1 : 9;
      ctx.roll('#cd', String(ctx.st.cd));
      await ctx.wait(2200);
      ctx.st.wk += 1; ctx.st.set = 1 - ctx.st.set;
      ctx.roll('#wk', `${t.week} ${ctx.st.wk}`);
      ctx.cls('.wk', 'swap'); await ctx.wait(300);
      ctx.q('#col0').prepend(c1); ctx.cls('#ownb', 'set', false); ctx.q('#bd').textContent = t.none;
      ctx.q('#c1 b').textContent = t.c1[ctx.st.set]; ctx.q('#c4 b').textContent = t.c4[ctx.st.set];
      ctx.cls('.wk', 'swap', false);
      await ctx.move({ x: 600, y: 400 }, 600);
      await ctx.wait(400);
    }
  };

  /* ---------- instâncias ---------- */
  const instances = new Set();

  function mount(container, kind, mode, lang) {
    const def = M[kind];
    const inst = { def, kind, container, mode, lang, alive: false, token: 0, timers: new Set(), scale: 1, state: {}, compact: false };
    container.classList.add('stage', 'stage-' + mode, def.phone ? 'is-phone' : 'is-win');
    container.innerHTML = `<div class="stage-inner"></div>`;
    inst.root = container.firstChild;
    instances.add(inst);
    inst.layout = () => layout(inst);
    inst.ro = new ResizeObserver(() => layout(inst));
    inst.ro.observe(container);
    layout(inst, true);
    renderPoster(inst);
    container._mock = inst;
    return inst;
  }

  function frameOf(inst) {
    const d = inst.def, f = d.frame;
    if (inst.mode === 'thumb') {
      const fr = f.thumb;
      return { W: (fr.viewW || (d.w + fr.padX * 2)), H: fr.viewH, padX: fr.padX, top: fr.top, w: d.w };
    }
    const fr = inst.compact ? f.compact : f.hero;
    const w = inst.compact && d.compactW ? d.compactW : d.w;
    return { W: w + fr.padX * 2, H: d.h + fr.top - fr.crop, padX: fr.padX, top: fr.top, w };
  }

  function layout(inst, first) {
    const cw = inst.container.clientWidth || 600;
    const wantCompact = inst.mode === 'hero' && cw < 600;
    const changed = wantCompact !== inst.compact;
    inst.compact = wantCompact;
    const fr = frameOf(inst);
    const s = cw / fr.W;
    inst.scale = s;
    inst.container.style.aspectRatio = `${fr.W} / ${fr.H}`;
    const r = inst.root;
    r.style.width = fr.w + 'px';
    r.style.height = inst.def.h + 'px';
    r.style.transform = `translate(${fr.padX * s}px, ${fr.top * s}px) scale(${s})`;
    r.classList.toggle('compact', inst.compact);
    if (changed && !first) { const was = inst.alive; stop(inst); if (was) play(inst); }
  }

  function renderPoster(inst) {
    inst.root.innerHTML = inst.def.html(inst.lang);
    inst.root.classList.add('instant');
    const ctx = makeCtx(inst, inst.token);
    try { inst.def.poster(ctx); } catch (e) { console.error(e); }
    requestAnimationFrame(() => requestAnimationFrame(() => inst.root.classList.remove('instant')));
  }

  function play(inst) {
    if (inst.alive || reduce()) return;
    inst.alive = true; inst.token += 1;
    const token = inst.token;
    inst.root.innerHTML = inst.def.html(inst.lang);
    inst.root.classList.add('instant');
    const ctx = makeCtx(inst, token);
    inst.def.start && inst.def.start(ctx);
    requestAnimationFrame(() => requestAnimationFrame(() => inst.root.classList.remove('instant')));
    (async () => {
      try { while (ctx.alive()) await inst.def.loop(ctx); }
      catch (e) { if (!(e instanceof Stop)) console.error(e); }
    })();
  }

  function stop(inst, poster = true) {
    inst.alive = false; inst.token += 1;
    inst.timers.forEach((id) => clearTimeout(id)); inst.timers.clear();
    if (poster) renderPoster(inst);
  }

  function destroyAll() {
    instances.forEach((i) => { stop(i, false); i.ro.disconnect(); });
    instances.clear();
  }

  window.MOCKS = { defs: M, mount, play, stop, destroyAll, reduce };
})();
