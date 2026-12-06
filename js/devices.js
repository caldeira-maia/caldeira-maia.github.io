/* Mockups fiéis ao produto: telas reais do Edify Play em iPhone (vertical e paisagem)
   e o painel do Teacher's Rewards recriado em HTML, num navegador de desktop.
   Cada roteiro toca a jornada na ordem do produto; com movimento reduzido, fica o pôster. */
(function () {
  const reduce = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const IMG = 'img/';
  const lang = () => (document.documentElement.lang || 'pt').slice(0, 2) === 'en' ? 'en' : 'pt';

  const STEP = {
    pt: { login: 'Login', trail: 'Trilha', city: 'Cidade', niv: 'Nivelamento', train: 'Training', hw: 'Homework' },
    en: { login: 'Login', trail: 'Track', city: 'City', niv: 'Placement', train: 'Training', hw: 'Homework' }
  };

  /* ---------- roteiros dos celulares ---------- */
  /* ['show', tela, etapa] troca de tela · ['swap', tela] troca sem deslizar · ['tap', x%, y%]
     ['type', x%, y%, texto] · ['panel', tela] abre o painel · ['ptap', x%, y%] toque no painel · ['close'] · ['wait', ms] */
  const PHONES = {
    'play-v': {
      orient: 'v', dir: 'play-v', steps: ['login', 'trail', 'city', 'niv', 'train'],
      poster: ['unit', 'train'],
      imgs: ['login', 'trilha', 'city', 'n1', 'n3', 'n4', 'n6', 'n7', 'lab', 'unit', 'tf', 'done'],
      type: { size: 3.6 },
      script: [
        ['show', 'login', 'login'], ['wait', 700], ['tap', 50, 40], ['type', 19, 40.3, 'lia@escola.com'], ['wait', 250], ['tap', 50, 49],
        ['show', 'trilha', 'trail'], ['wait', 1500], ['tap', 8, 23],
        ['show', 'city', 'city'], ['wait', 1400], ['tap', 50, 85],
        ['show', 'n1', 'niv'], ['wait', 1100], ['tap', 50, 81],
        ['show', 'n3', 'niv'], ['wait', 900], ['tap', 50, 39],
        ['show', 'n4', 'niv'], ['wait', 700], ['tap', 50, 30], ['wait', 250], ['tap', 50, 48],
        ['show', 'n6', 'niv'], ['wait', 900], ['tap', 50, 41],
        ['show', 'n7', 'niv'], ['wait', 1400], ['tap', 50, 80],
        ['show', 'city', 'train'], ['wait', 800], ['tap', 55, 60],
        ['show', 'lab', 'train'], ['wait', 1000], ['tap', 50, 76],
        ['show', 'unit', 'train'], ['wait', 1000], ['tap', 30, 40],
        ['show', 'tf', 'train'], ['wait', 1000], ['tap', 23, 75],
        ['show', 'done', 'train'], ['wait', 1900], ['tap', 50, 84], ['wait', 300]
      ]
    },
    'play-h': {
      orient: 'h', dir: 'play-h', steps: ['login', 'niv', 'trail', 'city', 'hw'],
      poster: ['trilha', 'trail'],
      imgs: ['login1', 'login2', 'n1', 'n2', 'n3', 'n4', 'n5', 'n6', 'n7', 'trilha', 'city', 'tf', 'ord', 'hw', 'hwdone'],
      type: { size: 1.7 },
      script: [
        ['show', 'login1', 'login'], ['wait', 900], ['tap', 49.6, 40],
        ['show', 'login2', 'login'], ['wait', 400], ['tap', 50, 38], ['type', 36.5, 38, 'lia@escola.com'], ['wait', 250], ['tap', 49.6, 54],
        ['show', 'n1', 'niv'], ['wait', 1100], ['tap', 79, 90],
        ['show', 'n2', 'niv'], ['wait', 1100], ['tap', 34, 87],
        ['show', 'n3', 'niv'], ['wait', 700], ['tap', 38, 52], ['swap', 'n4'], ['wait', 450], ['tap', 50, 85],
        ['show', 'n5', 'niv'], ['wait', 1000], ['tap', 73, 87],
        ['show', 'n6', 'niv'], ['wait', 1200], ['tap', 78, 87],
        ['show', 'n7', 'niv'], ['wait', 1200], ['tap', 78, 87],
        ['show', 'trilha', 'trail'], ['wait', 1700], ['tap', 93, 90],
        ['show', 'city', 'city'], ['wait', 1500], ['tap', 19.6, 87],
        ['panel', 'hw', 'hw'], ['wait', 1100], ['ptap', 51, 79],
        ['show', 'tf', 'hw'], ['wait', 900], ['tap', 60, 54], ['wait', 350], ['tap', 92, 77],
        ['show', 'ord', 'hw'], ['wait', 900], ['tap', 67, 61], ['wait', 350], ['tap', 93, 77],
        ['show', 'city', 'hw'], ['panel', 'hwdone', 'hw'], ['wait', 2000], ['close'], ['wait', 400]
      ]
    }
  };

  function phoneHTML(kind, L, card) {
    const d = PHONES[kind], s = STEP[L];
    const src = (k) => `${IMG}${d.dir}/${k}.webp`;
    const layers = card
      ? `<img class="dv-l on" src="${src(d.poster[0])}" alt="" decoding="async" loading="lazy">`
      : d.imgs.map((k) => `<img class="dv-l${k === d.poster[0] ? ' on' : ''}" data-k="${k}" src="${src(k)}" alt="" decoding="async">`).join('');
    const phone = `<div class="dv-phone dv-${d.orient}"><div class="dv-scr" style="--tsz:${d.type.size}cqw">${layers}
        ${card ? '' : `<div class="dv-panel"><img alt="" decoding="async" src="${src('hw')}"></div><span class="dv-typed"></span><span class="dv-dot"></span>`}
        <i class="dv-island"></i></div></div>`;
    if (card) return `<div class="dv-card dv-card-${d.orient}">${phone}</div>`;
    const steps = `<ol class="dv-steps" aria-hidden="true">${d.steps.map((k) => `<li data-s="${k}"${k === d.poster[1] ? ' class="on"' : ''}><i></i><span>${s[k]}</span></li>`).join('')}</ol>`;
    return `<div class="dv dv-is-${d.orient}" data-dev="${kind}">${phone}${steps}</div>`;
  }

  /* ---------- Teacher's Rewards (desktop) ---------- */
  const RW = {
    cards: [
      ['i_rocket', 'Sessões do Initial Training', 'Não aplicável', null],
      ['i_mic', "Teacher's Forum", 'Realizado', null],
      ['i_cap', 'Etapas do Lesson Coaching', 6, 6],
      ['i_pres', 'Módulos na área My Development', 24, 24],
      ['i_dumb', 'Sessões de Treinamento', 2, 2]
    ],
    ling: [['i_talk', 'Acessos ao Edify Talks', 10, 12], ['i_cert', 'Etapas do EdifyCert', 6, 6]],
    rec: [['i_lp', 'Acessos aos Lesson Plans', 75, null], ['i_cw', 'Acessos ao recurso Classware', 80, null]],
    acts: [['Assigned homework', '14/03/2025', 100], ['Created a lesson', '02/02/2025', 200], ['Completed an initial training', '26/01/2025', 300], ['Student checked in to Edify Play', '05/01/2025', 700], ['Student checked in to Edify Play', '05/01/2025', 700], ['Student checked in to Edify Play', '05/01/2025', 700]],
    total: 3200
  };
  const fmt = (n) => Math.round(n).toLocaleString('pt-BR');
  const ri = (k) => `<img src="${IMG}rewards/${k}.webp" alt="" decoding="async">`;

  function rewardsHTML(card) {
    const c = (x, i, cls = '') => `<div class="rw-c ${cls}" data-i="${i}"><span class="rw-ic">${ri(x[0])}</span><div><span class="rw-cl">${x[1]}</span><b class="rw-v" data-v="${x[2]}"></b>${x[3] != null ? `<span class="rw-tot">Total esperado no ano: ${x[3]}</span>` : ''}</div></div>`;
    let i = 0;
    const ped = RW.cards.map((x, k) => c(x, i++, k === 4 ? 'wide' : '')).join('');
    const ling = RW.ling.map((x) => c(x, i++, 'sm')).join('');
    const rec = RW.rec.map((x) => c(x, i++, 'sm')).join('');
    const acts = RW.acts.map((a, k) => `<li style="--k:${k}"><b>${a[0]}</b><span>${a[1]}</span><em>+${a[2]}</em></li>`).join('');
    const info = '<i class="rw-info">i</i>';
    const page = `<div class="rw-page">
      <div class="rw-banner">${ri('banner')}</div>
      <div class="rw-hello"><span class="rw-badge"><svg viewBox="0 0 24 24"><path class="st" d="M12 2.5l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.4 6.1 20.5l1.2-6.5L2.5 9.4l6.6-.9z"/><path class="ck" d="M7.5 12.4l3 3 6-6.2"/></svg></span><b>Hello, <span class="rw-who"><span class="a">new teacher</span><span class="b">experienced teacher</span></span> at Edify!</b>
        <span class="rw-pill">${ri('coin')}<b class="rw-bal" data-bal></b></span><span class="rw-store">${ri('store')}</span></div>
      <h4>Dimensão Pedagógica ${info}</h4><div class="rw-grid">${ped}</div>
      <div class="rw-two"><div><h4>Dimensão Linguística ${info}</h4><div class="rw-grid">${ling}</div><h4>Dimensão de Recursos Didáticos ${info}</h4><div class="rw-grid">${rec}</div></div><div class="rw-cal">${ri('cal')}</div></div>
      <h4 class="rw-mp">Meu Progresso</h4><p class="rw-note">Para receber o certificado, é necessário atingir pelo menos 70% de progresso e 60% de taxa de acerto na avaliação realizada via My Development.</p>
      <div class="rw-prog"><div class="p1"><i class="fill"></i><span class="rw-pi">${ri('pct')}<b data-pct="62"></b></span><span>Progresso no programa</span></div><div class="p2"><i class="fill"></i><span>Taxa de acerto</span><b data-pct="90"></b></div></div>
      <h4>Minhas EdiCoins</h4>
      <div class="rw-coins"><div class="rw-acts"><div class="rw-ah">Ações recentes</div><p>A cada <span>5.100 EdiCoins</span> você poderá fazer um resgate <b>por mês.</b></p><ul>${acts}</ul></div>
        <div class="rw-right"><div class="rw-saldo"><span>Saldo atual de EdiCoins</span><div>${ri('coin2')}<b data-bal></b></div><span class="rw-link">Como ganhar mais EdiCoins?</span></div>
          <div class="rw-shop"><div class="rw-vouch">${ri('vouch')}</div><span class="rw-btn">Resgatar prêmio*</span><small>*A partir de 5.100 EdiCoins acumuladas</small></div></div></div>
      <div class="rw-faq"><div><b>Como participar?</b><p>Todo professor de inglês parceiro Edify com acesso ao Teacher's Toolkit e engajado nas iniciativas é participante.</p></div><div><b>O que são EdiCoins?</b><p>São moedas virtuais recebidas ao completar tarefas de engajamento na Jornada do Professor.</p></div><div><b>Como resgatar?</b><p>A troca de voucher exige 5.100 EdiCoins e é realizada na Teacher's Shop. É possível realizar 1 troca por mês.</p></div><div><b>Precisa de ajuda?</b><p>Se encontrar qualquer discrepância no seu saldo, fale com o suporte.</p></div><div><b>Quer saber mais?</b><p>Clique no botão abaixo para ver as regras.</p><span class="rw-rules">Ver Regras</span></div></div>
    </div>`;
    const cursor = card ? '' : `<span class="rw-cur"><svg viewBox="0 0 24 24" width="22" height="22"><path d="M4 2.5l15 9.2-6.6 1.4 3.7 7.1-2.9 1.5-3.7-7.2L4.6 19z" fill="#1D1D1B" stroke="#fff" stroke-width="1.6" stroke-linejoin="round"/></svg></span>`;
    return `<div class="dv dv-is-d${card ? ' dv-card dv-card-d' : ''}" data-dev="rewards"><div class="dv-win">
      <div class="dv-bar"><span class="dots"><i></i><i></i><i></i></span></div>
      <div class="dv-vp"><div class="rw-app"><div class="rw-top">${ri('header')}</div><div class="rw-body"><aside class="rw-side">${ri('side')}</aside><div class="rw-scroll">${page}</div></div></div>${cursor}</div>
    </div></div>`;
  }

  /* ---------- EdifyCert (desktop, no visual do Teacher's Toolkit) ---------- */
  const CE = {
    steps: ['Inscrição', 'Nível', 'Módulo 1', 'Prova', 'Certificado'],
    form: [['Nome', 'Ana Lima'], ['Email', 'ana.lima@escola.com'], ['Escola', 'Escola Horizonte'], ['Segmento', 'Ensino Fundamental I']],
    cefr: ['A2', 'B1', 'B2', 'C1'], level: 'B2',
    mod: ['O que é o EdifyCert', 'Como funciona a prova', 'Instruções para o dia da prova'],
    exam: [['Reading', 86], ['Listening', 81], ['Speaking', 78]],
    coins: 300
  };
  function certHTML(card) {
    const lock = '<span class="ce-lock"><svg viewBox="0 0 24 24"><rect x="5" y="10.5" width="14" height="10" rx="2.5"/><path d="M8.5 10.5V8a3.5 3.5 0 0 1 7 0v2.5"/></svg>Disponível na próxima etapa</span>';
    const sec = (id, n, t, body) => `<section class="ce-sec" data-sec="${id}"><div class="ce-sh"><span class="ce-n">${n}</span><h4>${t}</h4>${lock}<span class="ce-ok">Concluído</span></div><div class="ce-sb">${body}</div></section>`;
    const form = `<div class="ce-form">${CE.form.map(([l, v], k) => `<label class="ce-f${k === 3 ? ' sel' : ''}" data-f="${k}"><span>${l}</span><b data-v="${v}"></b></label>`).join('')}
      <div class="ce-f wide"><span>Seu nível de inglês (CEFR autodeclarado)</span><div class="ce-chips">${CE.cefr.map((c) => `<i data-c="${c}">${c}</i>`).join('')}</div></div>
      <span class="rw-btn ce-send">Enviar inscrição</span></div>`;
    const lvl = `<div class="ce-two"><div class="ce-mail"><span class="ce-mi">@</span><div><b>Inscrição confirmada</b><p>Enviamos os próximos passos para o seu e-mail.</p></div></div>
      <div class="ce-lvl"><span>Nível atribuído</span><b class="ce-big">${CE.level}</b><small>Com base no CEFR que você informou</small></div></div>`;
    const mod = `<div class="ce-mod"><div class="ce-mh"><div><span class="rw-cl">My Development</span><b>Módulo 1 do EdifyCert</b></div><span class="ce-pc" data-pct="100"></span></div>
      <div class="ce-bar"><i></i></div><ul>${CE.mod.map((m, k) => `<li data-k="${k}"><span class="ce-ck"><svg viewBox="0 0 24 24"><path d="M5 12.5l4.2 4.2L19 7"/></svg></span>${m}</li>`).join('')}</ul></div>`;
    const exam = `<div class="ce-two"><div class="ce-rem"><span class="ce-wa">!</span><div><b>Lembrete</b><p>Sua prova é em 3 dias. Avisamos por WhatsApp e e-mail.</p></div></div>
      <div class="ce-ex">${CE.exam.map(([s, v]) => `<div class="ce-er" data-v="${v}"><span>${s}</span><div class="ce-bar"><i></i></div><b></b></div>`).join('')}</div></div>`;
    const res = `<div class="ce-two"><div class="ce-cert"><span class="ce-seal"><svg viewBox="0 0 24 24"><path d="M12 2.5l2.4 1.8 3-.2.9 2.9 2.4 1.8-1 2.8 1 2.8-2.4 1.8-.9 2.9-3-.2L12 21.5l-2.4-1.8-3 .2-.9-2.9L3.3 15.2l1-2.8-1-2.8L5.7 7.8l.9-2.9 3 .2z"/><path class="ck" d="M8 12.2l2.7 2.7L16.2 9"/></svg></span><span class="rw-cl">Certificado EdifyCert</span><b class="ce-big">${CE.level}</b><span>Ana Lima · Escola Horizonte</span></div>
      <div class="ce-res"><div class="ce-mail"><span class="ce-mi">@</span><div><b>Resultado enviado</b><p>O resultado e o certificado chegaram por e-mail.</p></div></div><div class="ce-coin">${ri('coin')}<b>+<span data-coins></span> EdiCoins</b></div></div></div>`;
    const page = `<div class="rw-page ce-page">
      <div class="ce-banner"><i class="b1"></i><i class="b2"></i><div><b>EdifyCert for Teachers</b><p>A certificação de inglês para professores do programa bilíngue. Inscreva-se, prepare-se no My Development e receba o seu certificado.</p></div><span class="ce-badge">${ri('i_cert')}</span></div>
      <div class="rw-hello"><span class="rw-badge"><svg viewBox="0 0 24 24"><path class="st" d="M12 2.5l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.4 6.1 20.5l1.2-6.5L2.5 9.4l6.6-.9z"/><path class="ck" d="M7.5 12.4l3 3 6-6.2"/></svg></span><b>Hello, teacher!</b>
        <span class="rw-pill">${ri('coin')}<b class="rw-bal" data-bal></b></span></div>
      <ol class="ce-steps">${CE.steps.map((s, k) => `<li data-k="${k}"><i>${k + 1}</i><span>${s}</span></li>`).join('')}</ol>
      ${sec('form', 1, 'Formulário de inscrição', form)}${sec('lvl', 2, 'Confirmação e nível', lvl)}${sec('mod', 3, 'Acesso ao My Development', mod)}${sec('exam', 4, 'Prova', exam)}${sec('res', 5, 'Pós-prova', res)}
    </div>`;
    const cursor = card ? '' : `<span class="rw-cur"><svg viewBox="0 0 24 24" width="22" height="22"><path d="M4 2.5l15 9.2-6.6 1.4 3.7 7.1-2.9 1.5-3.7-7.2L4.6 19z" fill="#1D1D1B" stroke="#fff" stroke-width="1.6" stroke-linejoin="round"/></svg></span>`;
    return `<div class="dv dv-is-d${card ? ' dv-card dv-card-d' : ''}" data-dev="cert"><div class="dv-win">
      <div class="dv-bar"><span class="dots"><i></i><i></i><i></i></span></div>
      <div class="dv-vp"><div class="rw-app"><div class="rw-top">${ri('header')}</div><div class="rw-body"><aside class="rw-side">${ri('side')}</aside><div class="rw-scroll">${page}</div></div></div>${cursor}</div>
    </div></div>`;
  }

  function runCert(root, E) {
    const vp = root.querySelector('.dv-vp'), scroll = root.querySelector('.rw-scroll'), page = root.querySelector('.rw-page'), cur = root.querySelector('.rw-cur');
    const q = (s) => root.querySelector(s), qa = (s) => [...root.querySelectorAll(s)];
    const to = async (sel, off = 70, dur = 1000) => {
      const el = sel ? q(sel) : null;
      const max = page.offsetHeight - scroll.clientHeight;
      const y = Math.max(0, Math.min(max, el ? el.offsetTop - off : 0));
      page.style.transitionDuration = dur + 'ms'; page.style.transform = `translateY(${-y}px)`;
      await E.wait(dur);
    };
    const count = (el, a, b, dur, f = (n) => String(Math.round(n))) => new Promise((res) => {
      const t0 = performance.now();
      const st = (now) => { const k = Math.min(1, (now - t0) / dur), e = 1 - Math.pow(1 - k, 3); el.textContent = f(a + (b - a) * e); if (k < 1 && E.st.alive) requestAnimationFrame(st); else res(); };
      requestAnimationFrame(st);
    });
    const curTo = async (sel, dur = 700, ax = 0.5, ay = 0.6) => {
      const el = typeof sel === 'string' ? q(sel) : sel;
      const r = el.getBoundingClientRect(), R = vp.getBoundingClientRect();
      cur.style.transitionDuration = dur + 'ms';
      cur.style.transform = `translate(${r.left - R.left + r.width * ax}px, ${r.top - R.top + r.height * ay}px)`;
      await E.wait(dur);
    };
    const click = async (el) => { el.classList.add('press'); await E.wait(160); el.classList.remove('press'); };
    const step = (n) => qa('.ce-steps li').forEach((li, k) => { li.classList.toggle('done', k < n); li.classList.toggle('on', k === n); });
    const open = (id) => q(`[data-sec="${id}"]`).classList.add('open');
    const done = (id) => q(`[data-sec="${id}"]`).classList.add('done');
    function reset() {
      root.classList.remove('rw-full');
      qa('.ce-sec').forEach((s) => s.classList.remove('open', 'done')); open('form');
      qa('.ce-f b').forEach((b) => { b.textContent = ''; }); qa('.ce-f').forEach((f) => f.classList.remove('foc'));
      qa('.ce-chips i').forEach((c) => c.classList.remove('on')); qa('.ce-mod li').forEach((l) => l.classList.remove('on'));
      qa('.ce-bar i').forEach((b) => { b.style.width = '0'; }); qa('.ce-er b, .ce-pc').forEach((b) => { b.textContent = ''; });
      qa('[data-bal], [data-coins]').forEach((b) => { b.textContent = ''; }); step(0);
      page.style.transitionDuration = '0ms'; page.style.transform = 'translateY(0)';
      if (cur) cur.style.transitionDuration = '0ms';
    }
    function poster() {
      root.classList.add('rw-full');
      qa('.ce-sec').forEach((s) => s.classList.add('open', 'done'));
      qa('.ce-f b').forEach((b) => { b.textContent = b.dataset.v; });
      q(`.ce-chips i[data-c="${CE.level}"]`).classList.add('on'); qa('.ce-mod li').forEach((l) => l.classList.add('on'));
      q('.ce-mod .ce-bar i').style.width = '100%'; q('.ce-pc').textContent = '100%';
      qa('.ce-er').forEach((r) => { r.querySelector('i').style.width = r.dataset.v + '%'; r.querySelector('b').textContent = r.dataset.v; });
      qa('[data-coins]').forEach((b) => { b.textContent = CE.coins; }); qa('[data-bal]').forEach((b) => { b.textContent = CE.coins; });
      step(5);
    }
    async function loop() {
      reset();
      cur.style.transform = `translate(${vp.clientWidth * 0.75}px, ${vp.clientHeight * 0.75}px)`;
      await E.wait(1200);
      await to('.ce-steps', 20, 900);
      for (const f of qa('.ce-f[data-f]')) {
        await curTo(f, 520, 0.3, 0.7); qa('.ce-f').forEach((x) => x.classList.remove('foc')); f.classList.add('foc');
        const b = f.querySelector('b'), v = b.dataset.v;
        if (f.classList.contains('sel')) { await E.wait(250); b.textContent = v; }
        else for (let c = 1; c <= v.length; c++) { b.textContent = v.slice(0, c); await E.wait(38); }
        await E.wait(150);
      }
      qa('.ce-f').forEach((x) => x.classList.remove('foc'));
      const chip = q(`.ce-chips i[data-c="${CE.level}"]`);
      await curTo(chip, 520); await click(chip); chip.classList.add('on'); await E.wait(300);
      const send = q('.ce-send'); await curTo(send, 520); await click(send);
      done('form'); step(1); open('lvl'); root.classList.add('rw-full');
      await to('[data-sec="lvl"]', 20, 900); await E.wait(1400);
      done('lvl'); step(2); open('mod');
      await to('[data-sec="mod"]', 20, 900);
      q('.ce-mod .ce-bar i').style.width = '100%'; count(q('.ce-pc'), 0, 100, 1400, (n) => Math.round(n) + '%');
      for (const li of qa('.ce-mod li')) { await E.wait(430); li.classList.add('on'); }
      await E.wait(600); done('mod'); step(3); open('exam');
      await to('[data-sec="exam"]', 20, 900); await E.wait(700);
      for (const r of qa('.ce-er')) { r.querySelector('i').style.width = r.dataset.v + '%'; count(r.querySelector('b'), 0, +r.dataset.v, 700); await E.wait(450); }
      await E.wait(700); done('exam'); step(4); open('res');
      await to('[data-sec="res"]', 20, 900);
      qa('[data-coins], [data-bal]').forEach((b) => count(b, 0, CE.coins, 900));
      await E.wait(600); step(5); done('res');
      await curTo('.ce-cert', 800); await E.wait(2600);
      await to(null, 0, 1200); await E.wait(800);
    }
    return { loop, poster };
  }

  /* ---------- Nave a Vela: Painel do portfólio e Diagnóstico (design system do Nave) ---------- */
  const NV = {
    pt: {
      sample: 'Dados fictícios', home: 'Home', title: 'Visão geral do portfólio', period: 'Período', comp: 'Comparação', cut: 'Recorte', all: 'Todas as escolas',
      segs: ['Todos', 'Anos iniciais', 'Anos finais', 'Ensino médio'], base: 'Base no período', value: 'Valor', com: 'Movimento comercial', sat: 'Satisfação e uso',
      k: ['Escolas', 'Alunos contratados', 'Professores com turma', 'Ticket médio por aluno', 'ACV total', 'ACV médio por escola', 'Captação', 'Renovação', 'Churn', 'NPS', 'Ativação de alunos', 'Ativação de professores'],
      subs: ['escolas novas', '% da base anterior', '% da base anterior', 'último ciclo', '% fizeram trilha', '% fizeram a formação'],
      vs: 'vs 2025', tipH: 'Como calculamos', tip: 'Escolas que renovaram ÷ escolas com contrato no fim do ano anterior. Fonte: base de contratos.',
      pictH: 'Alunos e professores por segmento', pictL: 'Cada ícone vale a mesma quantidade de alunos.', apr: 'alunos/prof.',
      dTitle: 'Diagnóstico de portfólio', dEye: 'Diagnóstico', how: 'De onde vêm os sinais', meth: ['Dados de uso e receita', 'Margem e preço', 'Modelo de servir', 'Conversas com stakeholders', 'Clientes e usuários', 'Visitas in loco'],
      mx: 'Priorização', y: 'Impacto em receita', x: 'Esforço', lo: 'Baixo', hi: 'Alto', roll: 'Desdobramento', slots: ['Piloto', 'MVP', 'Projeto'], test: 'Teste pequeno antes do produto robusto', stamp: 'Plano aprovado', hyp: 'Hipótese'
    },
    en: {
      sample: 'Sample data', home: 'Home', title: 'Portfolio overview', period: 'Period', comp: 'Compared to', cut: 'Scope', all: 'All schools',
      segs: ['All', 'Elementary', 'Middle school', 'High school'], base: 'Base in the period', value: 'Value', com: 'Sales movement', sat: 'Satisfaction and usage',
      k: ['Schools', 'Contracted students', 'Teachers with a class', 'Average ticket per student', 'Total ACV', 'Average ACV per school', 'New schools', 'Renewal', 'Churn', 'NPS', 'Student activation', 'Teacher activation'],
      subs: ['new schools', '% of last base', '% of last base', 'last cycle', '% did the track', '% did the training'],
      vs: 'vs 2025', tipH: 'How we calculate it', tip: 'Schools that renewed ÷ schools under contract at the end of last year. Source: contracts base.',
      pictH: 'Students and teachers by segment', pictL: 'Each icon stands for the same number of students.', apr: 'students/teacher',
      dTitle: 'Portfolio diagnosis', dEye: 'Diagnosis', how: 'Where the signals come from', meth: ['Usage and revenue data', 'Margin and pricing', 'Service model', 'Stakeholder conversations', 'Clients and users', 'On-site visits'],
      mx: 'Prioritization', y: 'Revenue impact', x: 'Effort', lo: 'Low', hi: 'High', roll: 'Rollout', slots: ['Pilot', 'MVP', 'Project'], test: 'A small test before a robust product', stamp: 'Plan approved', hyp: 'Hypothesis'
    }
  };
  /* valores fictícios: [todos, anos finais] */
  const DV = [[640, 212], [182400, 51300], [9120, 2610], [1180, 1240], [215, 64], [336, 302], [84, 27], [78, 82], [9, 7], [62, 66], [41, 47], [57, 61]];
  const DF = ['n', 'n', 'n', 'rs', 'mi', 'mil', 'n', 'p', 'p', 'n', 'p', 'p'];
  const SEGV = [[52400, 3150], [51300, 2610], [41900, 2280], [36800, 1080]];
  const nvf = (L) => (v, f) => {
    const n = Math.round(v).toLocaleString(L === 'en' ? 'en-US' : 'pt-BR');
    return f === 'rs' ? (L === 'en' ? 'R$ ' : 'R$ ') + n : f === 'mi' ? `R$ ${n} ${L === 'en' ? 'M' : 'mi'}` : f === 'mil' ? `R$ ${n} ${L === 'en' ? 'K' : 'mil'}` : f === 'p' ? n + '%' : n;
  };
  const winD = (kind, inner, card) => `<div class="dv dv-is-d${card ? ' dv-card dv-card-d' : ''}" data-dev="${kind}"><div class="dv-win">
      <div class="dv-bar"><span class="dots"><i></i><i></i><i></i></span></div>
      <div class="dv-vp"><div class="rw-app nv-app">${inner}</div>${card ? '' : `<span class="rw-cur"><svg viewBox="0 0 24 24" width="22" height="22"><path d="M4 2.5l15 9.2-6.6 1.4 3.7 7.1-2.9 1.5-3.7-7.2L4.6 19z" fill="#000" stroke="#fff" stroke-width="1.6" stroke-linejoin="round"/></svg></span>`}</div></div></div>`;
  const nvTop = (L, page) => `<div class="nv-top"><span class="nv-logo"><b>nave</b> a vela</span><nav>${(L === 'en' ? ['Home', 'Journey', 'Products', 'Roadmap'] : ['Home', 'Jornada', 'Produtos', 'Roadmap']).map((x, k) => `<span${k === page ? ' class="on"' : ''}>${x}</span>`).join('')}</nav><span class="nv-av">RS</span></div>`;

  function dashHTML(L, card) {
    const t = NV[L];
    const kc = (i, cls = '') => `<div class="nv-k ${cls}" data-i="${i}"><span class="nv-kl">${t.k[i]}${i === 7 ? ' <i class="nv-info" id="nvinfo">i</i>' : ''}</span><b class="nv-num" data-k="${i}">—</b><span class="nv-ks">${i >= 6 ? t.subs[i - 6] + ' · ' : ''}${t.vs}: <em data-d="${i}">—</em></span></div>`;
    const icon = '<svg viewBox="0 0 24 24"><circle cx="12" cy="7" r="4"/><path d="M4 21c0-4.4 3.6-7 8-7s8 2.6 8 7z"/></svg>';
    const rows = t.segs.slice(1).map((s, r) => `<div class="nv-row" data-r="${r}"><b>${s}</b><div class="nv-pict">${icon.repeat(20)}</div><span class="nv-rv" data-a="${r}">—</span><span class="nv-rv" data-p="${r}">—</span><span class="nv-rv sm" data-x="${r}">—</span></div>`).join('');
    const inner = `${nvTop(L, 0)}<div class="nv-scroll"><div class="rw-page nv-page">
      <header class="nv-h"><div class="nv-hr"><p class="nv-eye">${t.home}</p><span class="nv-sample">${t.sample}</span></div><h1>${t.title}</h1>
        <div class="nv-meta"><span>${t.period} <b>2026</b></span><span>${t.comp} <b>2025</b></span><span>${t.cut} <b>${t.all}</b></span></div>
        <div class="nv-seg" id="nvseg">${t.segs.map((s, k) => `<span data-s="${k}"${k === 0 ? ' class="on"' : ''}>${s}</span>`).join('')}</div></header>
      <h2>${t.base}</h2><div class="nv-g3">${kc(0, 'blue')}${kc(1)}${kc(2)}</div>
      <div class="nv-g2"><div><h2>${t.value}</h2><div class="nv-g3 c">${kc(3)}${kc(4)}${kc(5)}</div></div></div>
      <div class="nv-g2 two"><div><h2>${t.com}</h2><div class="nv-g3 c">${kc(6)}${kc(7, 'mag')}${kc(8)}</div></div><div><h2>${t.sat}</h2><div class="nv-g3 c">${kc(9)}${kc(10)}${kc(11)}</div></div></div>
      <div class="nv-tip" id="nvtip"><b>${t.tipH}</b><span>${t.tip}</span></div>
      <h2 class="nv-ph">${t.pictH}</h2><p class="nv-lead">${t.pictL}</p><div class="nv-rows">${rows}</div>
    </div></div>`;
    return winD('dash', inner, card);
  }

  function diagHTML(L, card) {
    const t = NV[L];
    const chips = Array.from({ length: 9 }, (_, k) => `<span class="nv-chip" data-k="${k}" data-m="${k % 6}">H${k + 1}</span>`).join('');
    const quad = ['q0', 'q1', 'q2', 'q3'].map((q) => `<div class="nv-q" id="${q}"></div>`).join('');
    const inner = `${nvTop(L, 1)}<div class="nv-scroll"><div class="rw-page nv-page nv-diag">
      <header class="nv-h"><div class="nv-hr"><p class="nv-eye">${t.dEye}</p><span class="nv-sample">${t.sample}</span></div><h1>${t.dTitle}</h1></header>
      <div class="nv-dg">
        <section class="nv-card"><h2>${t.how}</h2><ul class="nv-meth">${t.meth.map((m, k) => `<li data-m="${k}"><i></i>${m}</li>`).join('')}</ul><div class="nv-pool" id="nvpool">${chips}</div></section>
        <section class="nv-card"><h2>${t.mx}</h2><div class="nv-mx"><span class="nv-ay">${t.y}</span><div class="nv-grid">${quad}</div><span class="nv-ax">${t.x}</span><span class="nv-lo">${t.lo}</span><span class="nv-hi">${t.hi}</span></div></section>
        <section class="nv-card"><h2>${t.roll}</h2><p class="nv-lead">${t.test}</p><div class="nv-slots">${t.slots.map((s, k) => `<div class="nv-slot"><span>${s}</span><div id="nvs${k}"></div></div>`).join('')}</div><span class="nv-stamp" id="nvstamp">${t.stamp}</span></section>
      </div></div></div>`;
    return winD('diag', inner, card);
  }

  function nvHelpers(root, E) {
    const vp = root.querySelector('.dv-vp'), cur = root.querySelector('.rw-cur');
    const q = (s) => root.querySelector(s), qa = (s) => [...root.querySelectorAll(s)];
    const scale = () => parseFloat(getComputedStyle(root.querySelector('.rw-app')).getPropertyValue('--s')) || 1;
    const curTo = async (sel, dur = 700, ax = 0.5, ay = 0.6) => {
      const el = typeof sel === 'string' ? q(sel) : sel;
      const r = el.getBoundingClientRect(), R = vp.getBoundingClientRect();
      cur.style.transitionDuration = dur + 'ms';
      cur.style.transform = `translate(${r.left - R.left + r.width * ax}px, ${r.top - R.top + r.height * ay}px)`;
      await E.wait(dur);
    };
    const click = async (el) => { el.classList.add('press'); await E.wait(150); el.classList.remove('press'); };
    const count = (el, a, b, dur, f) => new Promise((res) => {
      const t0 = performance.now();
      const st = (now) => { const k = Math.min(1, (now - t0) / dur), e = 1 - Math.pow(1 - k, 3); el.textContent = f(a + (b - a) * e); if (k < 1 && E.st.alive) requestAnimationFrame(st); else res(); };
      requestAnimationFrame(st);
    });
    const flip = (el, target, dur = 600) => {
      const a = el.getBoundingClientRect(); target.appendChild(el); const b = el.getBoundingClientRect(), s = scale();
      el.animate([{ transform: `translate(${(a.left - b.left) / s}px, ${(a.top - b.top) / s}px)` }, { transform: 'none' }], { duration: dur, easing: 'cubic-bezier(0.65,0,0.35,1)' });
    };
    return { vp, cur, q, qa, curTo, click, count, flip };
  }

  function runDash(root, E) {
    const H = nvHelpers(root, E), { q, qa } = H;
    const L = lang(), f = nvf(L);
    const page = root.querySelector('.nv-page'), scroll = root.querySelector('.nv-scroll');
    const set = (col, anim) => qa('.nv-num').forEach((el) => {
      const i = +el.dataset.k, v = DV[i][col];
      if (anim) H.count(el, el._v || 0, v, 700, (n) => f(n, DF[i])); else el.textContent = f(v, DF[i]);
      el._v = v;
      const d = q(`[data-d="${i}"]`); d.textContent = (col ? '▲ +' : '▲ +') + (DF[i] === 'p' ? (3 + i % 4) + ' p.p.' : (6 + i % 7) + '%');
    });
    const rows = (on) => qa('.nv-row').forEach((r, k) => {
      r.classList.toggle('on', on === -1 || k === on);
      q(`[data-a="${k}"]`).textContent = f(SEGV[k][0], 'n'); q(`[data-p="${k}"]`).textContent = f(SEGV[k][1], 'n');
      q(`[data-x="${k}"]`).textContent = Math.round(SEGV[k][0] / SEGV[k][1]) + ' ' + NV[L].apr;
    });
    const seg = (k) => qa('.nv-seg span').forEach((s) => s.classList.toggle('on', +s.dataset.s === k));
    const to = async (y, dur = 900) => { page.style.transitionDuration = dur + 'ms'; page.style.transform = `translateY(${-Math.min(y, page.offsetHeight - scroll.clientHeight)}px)`; await E.wait(dur); };
    function reset() {
      qa('.nv-num').forEach((el) => { el.textContent = '—'; el._v = 0; }); qa('[data-d]').forEach((d) => { d.textContent = '—'; });
      qa('.nv-rv').forEach((r) => { r.textContent = '—'; }); qa('.nv-row').forEach((r) => r.classList.remove('on'));
      seg(0); q('#nvtip').classList.remove('open'); root.classList.remove('nv-full');
      page.style.transitionDuration = '0ms'; page.style.transform = 'none';
    }
    function poster() { set(1); seg(2); rows(1); root.classList.add('nv-full'); }
    async function loop() {
      reset();
      H.cur.style.transitionDuration = '0ms'; H.cur.style.transform = `translate(${H.vp.clientWidth * 0.8}px, ${H.vp.clientHeight * 0.75}px)`;
      await E.wait(1300);
      root.classList.add('nv-full'); set(0, true); await E.wait(1500);
      const b = q('.nv-seg span[data-s="2"]'); await H.curTo(b, 800); await H.click(b); seg(2); set(1, true);
      await E.wait(1400);
      await H.curTo('#nvinfo', 800, 0.5, 0.5); q('#nvtip').classList.add('open'); await E.wait(2600); q('#nvtip').classList.remove('open');
      await to(q('.nv-ph').offsetTop - 30, 1000); rows(-1); await E.wait(400);
      await H.curTo('.nv-row[data-r="1"]', 700, 0.3, 0.5); rows(1); await E.wait(2200);
      await to(0, 1000);
      const a = q('.nv-seg span[data-s="0"]'); await H.curTo(a, 700); await H.click(a); seg(0); set(0, true);
      await E.wait(1800);
    }
    return { loop, poster };
  }

  function runDiag(root, E) {
    const H = nvHelpers(root, E), { q, qa } = H;
    const dest = ['q0', 'q1', 'q0', 'q2', 'q3', 'q1', 'q0', 'q3', 'q2'];
    function reset() {
      qa('.nv-chip').forEach((c) => { q('#nvpool').appendChild(c); c.classList.remove('in', 'hot'); });
      [...qa('.nv-chip')].sort((a, b) => a.dataset.k - b.dataset.k).forEach((c) => q('#nvpool').appendChild(c));
      qa('.nv-meth li').forEach((l) => l.classList.remove('on')); q('#nvstamp').classList.remove('open');
    }
    function poster() {
      qa('.nv-meth li').forEach((l) => l.classList.add('on'));
      qa('.nv-chip').forEach((c, k) => { c.classList.add('in'); q('#' + dest[k]).appendChild(c); });
      qa('#q0 .nv-chip').forEach((c, k) => { c.classList.add('hot'); q('#nvs' + k).appendChild(c); });
      q('#nvstamp').classList.add('open');
    }
    async function loop() {
      reset();
      H.cur.style.transitionDuration = '0ms'; H.cur.style.transform = `translate(${H.vp.clientWidth * 0.8}px, ${H.vp.clientHeight * 0.8}px)`;
      await E.wait(1000);
      for (const li of qa('.nv-meth li')) {
        li.classList.add('on');
        qa(`.nv-chip[data-m="${li.dataset.m}"]`).forEach((c) => c.classList.add('in'));
        await E.wait(380);
      }
      await E.wait(600);
      const cs = qa('.nv-chip');
      for (let k = 0; k < cs.length; k++) { H.flip(cs[k], q('#' + dest[k]), 620); await E.wait(140); }
      await E.wait(900);
      await H.curTo('#q0', 800, 0.5, 0.5);
      qa('#q0 .nv-chip').forEach((c) => c.classList.add('hot')); await E.wait(900);
      const hot = qa('#q0 .nv-chip');
      for (let k = 0; k < hot.length; k++) { H.flip(hot[k], q('#nvs' + k), 650); await E.wait(260); }
      await E.wait(500); q('#nvstamp').classList.add('open');
      await E.wait(2800);
    }
    return { loop, poster };
  }

  function html(kind, L, card) {
    L = L || lang();
    if (kind === 'dash') return dashHTML(L, card);
    if (kind === 'diag') return diagHTML(L, card);
    return kind === 'rewards' ? rewardsHTML(card) : kind === 'cert' ? certHTML(card) : phoneHTML(kind, L || lang(), card); }

  /* ---------- motor ---------- */
  class Stop extends Error {}
  function engine(root, kind) {
    const st = { paused: false, visible: false, alive: true, timers: new Set() };
    const ready = () => st.alive && st.visible && !st.paused;
    const wait = (ms) => new Promise((res, rej) => {
      let left = ms, last = performance.now();
      const tick = () => {
        if (!st.alive) return rej(new Stop());
        const now = performance.now();
        if (ready()) left -= now - last;
        last = now;
        if (left <= 0) return res();
        const id = setTimeout(() => { st.timers.delete(id); tick(); }, Math.min(60, Math.max(16, left)));
        st.timers.add(id);
      };
      tick();
    });
    return { st, wait };
  }

  function runPhone(root, kind, E) {
    const d = PHONES[kind];
    const scr = root.querySelector('.dv-scr'), dot = root.querySelector('.dv-dot'), typed = root.querySelector('.dv-typed');
    const panel = root.querySelector('.dv-panel'), pimg = panel.querySelector('img');
    const layer = (k) => scr.querySelector(`.dv-l[data-k="${k}"]`);
    let cur = layer(d.poster[0]);
    const step = (s) => root.querySelectorAll('.dv-steps li').forEach((li, i, all) => {
      const on = li.dataset.s === s, idx = [...all].findIndex((x) => x.dataset.s === s);
      li.classList.toggle('on', on); li.classList.toggle('done', i < idx);
    });
    const show = (k, slide) => {
      const n = layer(k); if (!n || n === cur) return;
      n.classList.remove('in', 'slide'); void n.offsetWidth;
      n.classList.add('on', slide ? 'slide' : 'fade', 'in');
      const old = cur; cur = n; old.classList.remove('in');
      setTimeout(() => { if (old !== cur) old.classList.remove('on', 'in', 'slide', 'fade'); }, 520);
      typed.classList.remove('on'); typed.textContent = '';
    };
    const tap = async (host, x, y) => {
      host.appendChild(dot);
      dot.style.left = x + '%'; dot.style.top = y + '%';
      dot.classList.remove('go'); void dot.offsetWidth; dot.classList.add('go');
      await E.wait(420);
    };
    async function loop() {
      for (const a of d.script) {
        const [op, p, q, r] = a;
        if (op === 'show' || op === 'swap') {
          if (op === 'show' && panel.classList.contains('open') && p !== 'city') panel.classList.remove('open');
          show(p, op === 'show'); if (q) step(q); await E.wait(op === 'show' ? 380 : 160);
        } else if (op === 'tap') await tap(scr, p, q);
        else if (op === 'ptap') await tap(panel, p, q);
        else if (op === 'type') {
          typed.style.left = p + '%'; typed.style.top = q + '%'; typed.textContent = ''; typed.classList.add('on');
          for (let c = 1; c <= r.length; c++) { typed.textContent = r.slice(0, c); await E.wait(55); }
        } else if (op === 'panel') {
          pimg.src = `${IMG}${d.dir}/${p}.webp`; if (q) step(q);
          panel.classList.add('open'); await E.wait(420);
        } else if (op === 'close') { panel.classList.remove('open'); await E.wait(300); }
        else if (op === 'wait') await E.wait(p);
      }
    }
    return loop;
  }

  function runRewards(root, E) {
    const vp = root.querySelector('.dv-vp'), scroll = root.querySelector('.rw-scroll'), page = root.querySelector('.rw-page'), cur = root.querySelector('.rw-cur');
    const app = root.querySelector('.rw-app');
    const q = (s) => root.querySelector(s), qa = (s) => [...root.querySelectorAll(s)];
    const scale = () => parseFloat(getComputedStyle(app).getPropertyValue('--s')) || 1;
    let y = 0;
    const to = async (sel, off = 70, dur = 1100) => {
      const el = typeof sel === 'string' ? q(sel) : sel;
      const max = page.offsetHeight - scroll.clientHeight;
      y = Math.max(0, Math.min(max, el ? el.offsetTop - off : 0));
      page.style.transitionDuration = dur + 'ms'; page.style.transform = `translateY(${-y}px)`;
      await E.wait(dur);
    };
    const count = (el, from, to_, dur, f = fmt) => new Promise((res) => {
      const t0 = performance.now();
      const stepf = (now) => {
        const k = Math.min(1, (now - t0) / dur), e = 1 - Math.pow(1 - k, 3);
        el.textContent = f(from + (to_ - from) * e);
        if (k < 1 && E.st.alive) requestAnimationFrame(stepf); else res();
      };
      requestAnimationFrame(stepf);
    });
    const fill = async (el) => {
      const v = el.dataset.v; el.closest('.rw-c').classList.add('got');
      if (isNaN(+v)) el.textContent = v; else count(el, 0, +v, 600, (n) => String(Math.round(n)));
      await E.wait(240);
    };
    const curTo = async (sel, dur = 800) => {
      const el = q(sel), s = scale();
      const r = el.getBoundingClientRect(), R = vp.getBoundingClientRect();
      cur.style.transitionDuration = dur + 'ms';
      cur.style.transform = `translate(${(r.left - R.left + r.width * 0.55) / 1}px, ${(r.top - R.top + r.height * 0.6) / 1}px)`;
      await E.wait(dur);
      return s;
    };
    function reset() {
      root.classList.remove('rw-full');
      qa('.rw-c').forEach((c) => c.classList.remove('got')); qa('.rw-v').forEach((v) => { v.textContent = ''; });
      qa('[data-bal]').forEach((b) => { b.textContent = ''; }); qa('[data-pct]').forEach((b) => { b.textContent = ''; });
      qa('.rw-acts li').forEach((l) => l.classList.remove('in')); root.classList.remove('rw-prog-on', 'rw-hi', 'rw-press');
      page.style.transitionDuration = '0ms'; page.style.transform = 'translateY(0)'; y = 0;
      cur.style.transitionDuration = '0ms';
    }
    function poster() {
      root.classList.add('rw-full', 'rw-prog-on');
      qa('.rw-c').forEach((c) => c.classList.add('got')); qa('.rw-v').forEach((v) => { v.textContent = v.dataset.v; });
      qa('[data-bal]').forEach((b) => { b.textContent = fmt(RW.total); }); qa('[data-pct]').forEach((b) => { b.textContent = b.dataset.pct + '%'; });
      qa('.rw-acts li').forEach((l) => l.classList.add('in'));
    }
    async function loop() {
      reset();
      cur.style.transform = `translate(${vp.clientWidth * 0.72}px, ${vp.clientHeight * 0.7}px)`;
      await E.wait(1400);
      await to('.rw-hello', 20, 900);
      root.classList.add('rw-full'); await E.wait(500);
      for (const v of qa('.rw-grid')[0].querySelectorAll('.rw-v')) await fill(v);
      await E.wait(500);
      await to('.rw-two', 30, 1000);
      for (const v of qa('.rw-two .rw-v')) await fill(v);
      await E.wait(500);
      await to('.rw-mp', 30, 900);
      root.classList.add('rw-prog-on');
      qa('[data-pct]').forEach((b) => count(b, 0, +b.dataset.pct, 900, (n) => Math.round(n) + '%'));
      await E.wait(1200);
      await to('.rw-coins', 40, 900);
      const bals = qa('[data-bal]'); let sum = 0;
      const lis = qa('.rw-acts li').reverse();
      for (let k = 0; k < lis.length; k++) {
        lis[k].classList.add('in');
        const add = RW.acts[lis.length - 1 - k][2], from = sum; sum += add;
        bals.forEach((b) => count(b, from, Math.min(sum, RW.total), 380));
        await E.wait(360);
      }
      bals.forEach((b) => count(b, sum, RW.total, 400));
      await E.wait(700);
      await curTo('.rw-btn', 900); root.classList.add('rw-hi'); await E.wait(450);
      root.classList.add('rw-press'); await E.wait(180); root.classList.remove('rw-press');
      await E.wait(2200);
      root.classList.remove('rw-hi');
      await to(null, 0, 1200);
      await E.wait(900);
    }
    return { loop, poster, reset };
  }

  /* ---------- montagem ---------- */
  function fitRewards(root) {
    const app = root.querySelector('.rw-app'); if (!app) return () => {};
    const ro = new ResizeObserver(() => { const w = app.parentElement.clientWidth; if (w) app.style.setProperty('--s', (w / 1280).toFixed(4)); });
    ro.observe(app.parentElement);
    return () => ro.disconnect();
  }

  function mount(root, opts = {}) {
    const kind = root.dataset.dev;
    const offs = [];
    const RUN = { rewards: runRewards, cert: runCert, dash: runDash, diag: runDiag };
    const desk = !!RUN[kind];
    const runD = RUN[kind];
    if (desk) offs.push(fitRewards(root));
    if (opts.card) { if (desk) runD(root, { st: { alive: false }, wait: () => Promise.resolve() }).poster(); return () => offs.forEach((f) => f()); }
    const E = engine(root, kind);
    const btn = opts.toggle;
    let R = null;
    if (desk) { R = runD(root, E); R.poster(); }
    if (reduce()) { if (btn) btn.parentElement.hidden = true; return () => offs.forEach((f) => f()); }
    const loop = desk ? R.loop : runPhone(root, kind, E);
    let started = false;
    const io = new IntersectionObserver((es) => es.forEach((e) => {
      E.st.visible = e.isIntersecting;
      if (e.isIntersecting && !started) {
        started = true;
        (async () => { try { while (E.st.alive) await loop(); } catch (err) { if (!(err instanceof Stop)) console.error(err); } })();
      }
    }), { threshold: 0.3 });
    io.observe(root);
    if (btn) {
      const T = () => (window.UI && window.UI[lang()]) || { pause: 'Pausar', play: 'Reproduzir' };
      const ico = { pause: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14M16 5v14" stroke="currentColor" stroke-width="3" stroke-linecap="round"/></svg>', play: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4.5v15l12-7.5z" fill="currentColor"/></svg>' };
      const paint = () => { btn.setAttribute('aria-pressed', String(E.st.paused)); btn.innerHTML = (E.st.paused ? ico.play : ico.pause) + `<span>${E.st.paused ? T().play : T().pause}</span>`; root.classList.toggle('dv-paused', E.st.paused); };
      paint();
      btn.addEventListener('click', () => { E.st.paused = !E.st.paused; paint(); });
    }
    offs.push(() => { E.st.alive = false; io.disconnect(); E.st.timers.forEach(clearTimeout); });
    return () => offs.forEach((f) => f());
  }

  function mountAll(scope) {
    const offs = [];
    scope.querySelectorAll('[data-dev]').forEach((el) => {
      const wrap = el.closest('.mock-wrap');
      offs.push(mount(el, { card: el.classList.contains('dv-card') || !!el.closest('.card-media'), toggle: wrap ? wrap.querySelector('.dv-toggle') : null }));
    });
    return () => offs.forEach((f) => f());
  }

  window.DEV = { html, mountAll, has: (k) => ['rewards', 'cert', 'dash', 'diag'].includes(k) || !!PHONES[k] };
})();
