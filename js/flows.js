/* Fluxogramas dos cases, em SVG. Cada nó e cada linha ficam visíveis em repouso;
   ao entrar na tela, um pulso laranja percorre as linhas uma vez (repetível no hover). */
(function () {
  const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

  function textLines(cx, cy, label, size, cls) {
    const lines = String(label).split('\n');
    const lh = size * 1.25;
    const y0 = cy - ((lines.length - 1) * lh) / 2;
    return `<text class="${cls || ''}" x="${cx}" y="${y0}" font-size="${size}" text-anchor="middle" dominant-baseline="central">` +
      lines.map((l, i) => `<tspan x="${cx}" dy="${i === 0 ? 0 : lh}">${esc(l)}</tspan>`).join('') + `</text>`;
  }

  function node(o) {
    const { x, y, w, h, t, kind = 'base', i = 0, rx = 14, size = 17, sub } = o;
    const cx = x + w / 2, cy = y + h / 2;
    let txt = textLines(cx, sub ? cy - 9 : cy, t, size, 'fn-t');
    if (sub) txt += textLines(cx, cy + 15, sub, 13, 'fn-s');
    return `<g class="fn k-${kind}" style="--i:${i}"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}"/>${txt}</g>`;
  }

  function circle(o) {
    const { cx, cy, r, t, kind = 'base', i = 0, size = 16 } = o;
    return `<g class="fn k-${kind}" style="--i:${i}"><circle cx="${cx}" cy="${cy}" r="${r}"/>${textLines(cx, cy, t, size, 'fn-t mono')}</g>`;
  }

  function edge(id, o) {
    const { d, i = 0, dash, head = true, cls = '' } = o;
    const m = head ? ` marker-end="url(#${id}-a)"` : '';
    return `<path class="fe ${dash ? 'dash' : ''} ${cls}" d="${d}"${m}/>` +
      `<path class="fp" d="${d}" pathLength="1" style="--i:${i}"/>`;
  }

  function note(o) {
    const { x, y, t, rot = -3, arrow, size = 24, anchor = 'start' } = o;
    const lines = String(t).split('\n');
    const lh = size * 1.05;
    const tx = `<text class="fnote" x="${x}" y="${y}" font-size="${size}" text-anchor="${anchor}" transform="rotate(${rot} ${x} ${y})">` +
      lines.map((l, k) => `<tspan x="${x}" dy="${k === 0 ? 0 : lh}">${esc(l)}</tspan>`).join('') + `</text>`;
    return tx + (arrow ? `<path class="farrow" d="${arrow}"/>` : '');
  }

  function label(x, y, t, cls) {
    return `<text class="${cls || 'flabel'}" x="${x}" y="${y}">${esc(t)}</text>`;
  }

  function wrap(id, w, h, title, inner) {
    return `<svg class="flow-svg" viewBox="0 0 ${w} ${h}" role="img" aria-labelledby="${id}-t">` +
      `<title id="${id}-t">${esc(title)}</title>` +
      `<defs><marker id="${id}-a" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">` +
      `<path d="M1 1 L9 5 L1 9" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></marker></defs>` +
      inner + `</svg>`;
  }

  const F = {};

  F['rewards-loop'] = (L) => {
    const s = (pt, en) => (L === 'en' ? en : pt);
    const id = 'f-rew';
    let g = label(20, 40, s('TRÊS PILARES', 'THREE PILLARS'), 'flabel mono');
    const pil = [s('Pedagógico', 'Teaching'), s('Linguístico', 'Language'), s('Uso de recursos', 'Use of resources')];
    pil.forEach((t, k) => {
      const y = 60 + k * 86;
      g += node({ x: 20, y, w: 200, h: 56, t, i: k });
      g += edge(id, { d: `M220 ${y + 28} C 280 ${y + 28}, 280 212, 328 212`, i: k });
    });
    g += node({ x: 330, y: 180, w: 220, h: 64, t: s('Ação de formação', 'Training action'), kind: 'blue', i: 3 });
    g += node({ x: 640, y: 60, w: 180, h: 60, t: 'EdiCoins', kind: 'orange', i: 4 });
    g += node({ x: 760, y: 200, w: 180, h: 60, t: 'Voucher', i: 5 });
    g += node({ x: 590, y: 330, w: 230, h: 72, t: s('Certificação\nde 60 horas', '60-hour\ncertificate'), kind: 'ink', i: 6 });
    g += edge(id, { d: 'M550 196 C 590 196, 600 90, 638 90', i: 3 });
    g += edge(id, { d: 'M760 120 C 800 150, 850 160, 850 198', i: 4 });
    g += edge(id, { d: 'M850 260 C 850 320, 860 366, 822 366', i: 5 });
    g += edge(id, { d: 'M590 366 C 500 366, 440 320, 440 246', i: 6, dash: true });
    g += label(470, 330, s('ano seguinte', 'next year'), 'flabel small');
    g += node({ x: 20, y: 350, w: 200, h: 56, t: s('Alunos no Edify Play', 'Students on Edify Play'), kind: 'ghost', size: 16, i: 7 });
    g += edge(id, { d: 'M120 288 V348', i: 7, dash: true, head: false });
    g += note({ x: 236, y: 398, t: s('professor e aluno andam juntos', 'teacher and student move together'), rot: -3, size: 22 });
    return wrap(id, 960, 430, s('Mecânica do Teacher\'s Rewards', 'Teacher\'s Rewards mechanic'), g);
  };

  F['cert-funnel'] = (L) => {
    const s = (pt, en) => (L === 'en' ? en : pt);
    const id = 'f-cert';
    let g = label(20, 22, s('CANAIS QUE MAIS CONVERTIAM', 'BEST-CONVERTING CHANNELS'), 'flabel mono');
    const ch = [[20, 140, s('Comunidade', 'Community')], [174, 180, 'My Development'], [368, 130, s('Mentores', 'Mentors')]];
    ch.forEach(([x, w, t], k) => {
      g += node({ x, y: 36, w, h: 44, t, kind: 'tint', size: 15, rx: 22, i: k });
      g += edge(id, { d: `M${x + w / 2} 80 C ${x + w / 2} 112, 80 112, 80 146`, i: k });
    });
    const st = [[20, 120, s('Inscrição', 'Sign-up')], [172, 150, s('Preparação', 'Preparation')], [354, 115, 'Reading'], [501, 120, 'Listening'], [653, 120, 'Speaking'], [805, 135, s('Certificado', 'Certificate')]];
    st.forEach(([x, w, t], k) => {
      g += node({ x, y: 150, w, h: 64, t, kind: k === 1 ? 'blue' : k === 5 ? 'ink' : 'base', size: 16, i: k + 3 });
      if (k < st.length - 1) {
        const nx = st[k + 1][0];
        g += edge(id, { d: `M${x + w} 182 H${nx - 2}`, i: k + 3 });
      }
    });
    g += textLines(247, 246, s('níveis · Oral Clinics\nsimulado · prática com IA', 'levels · Oral Clinics\nmock test · AI practice'), 13, 'fn-s');
    g += edge(id, { d: 'M338 182 C 338 230, 338 260, 338 300', i: 9, cls: 'drop' });
    g += edge(id, { d: 'M637 182 C 637 230, 637 260, 637 300', i: 10, cls: 'drop' });
    g += note({ x: 290, y: 338, t: s('muitos nem começavam', 'many never started'), rot: -3 });
    g += note({ x: 590, y: 338, t: s('a etapa oral segurava', 'speaking held people back'), rot: -2 });
    return wrap(id, 960, 380, s('Funil do EdifyCert com os pontos de abandono', 'EdifyCert funnel with drop-off points'), g);
  };

  F['dash-build'] = (L) => {
    const s = (pt, en) => (L === 'en' ? en : pt);
    const id = 'f-dash';
    let g = label(20, 24, s('CONSTRUÇÃO EM TRÊS ETAPAS', 'BUILT IN THREE STAGES'), 'flabel mono');
    g += node({ x: 20, y: 40, w: 270, h: 76, t: s('1 · Protótipo', '1 · Prototype'), kind: 'blue', i: 0 });
    g += node({ x: 345, y: 40, w: 270, h: 76, t: s('2 · Gestão e ingestão\nde dados', '2 · Data management\nand ingestion'), i: 1 });
    g += node({ x: 670, y: 40, w: 270, h: 76, t: s('3 · Liberação segura\nno ambiente da empresa', '3 · Secure release\ninside the company'), kind: 'orange', i: 2 });
    g += edge(id, { d: 'M290 78 H343', i: 0 });
    g += edge(id, { d: 'M615 78 H668', i: 1 });
    g += note({ x: 690, y: 150, t: s('tudo em três meses', 'all in three months'), rot: -3, size: 22 });
    g += label(20, 228, s('CICLO DE REVISÃO DE CADA VERSÃO', 'REVIEW CYCLE FOR EVERY VERSION'), 'flabel mono');
    const steps = [s('Construir', 'Build'), 'Visual', s('Usabilidade', 'Usability'), s('Textos', 'Copy'), s('Números', 'Numbers')];
    steps.forEach((t, k) => {
      const x = 20 + k * 190;
      g += node({ x, y: 244, w: 150, h: 56, t, rx: 28, kind: k === 0 ? 'blue' : 'base', i: k + 2 });
      if (k < steps.length - 1) g += edge(id, { d: `M${x + 150} 272 H${x + 188}`, i: k + 2 });
    });
    g += edge(id, { d: 'M855 300 C 855 384, 95 384, 95 302', i: 7, dash: true });
    g += label(480, 372, s('próxima versão', 'next version'), 'flabel small mid');
    g += label(480, 420, s('Quatro das cinco etapas usam skills que eu escrevi: ui-design-rules, ui-audit-check, ux-laws-audit e data-analysis.', 'Four of the five steps use skills I wrote: ui-design-rules, ui-audit-check, ux-laws-audit and data-analysis.'), 'flabel small mid');
    return wrap(id, 960, 440, s('Construção do painel e ciclo de revisão', 'Dashboard build and review cycle'), g);
  };

  F['pratica-timeline'] = (L) => {
    const s = (pt, en) => (L === 'en' ? en : pt);
    const id = 'f-tl';
    const xs = [130, 370, 610, 850];
    const t = [s('Live de abertura\npela manhã', 'Opening live\nin the morning'), s('Lives por\nsegmento', 'Lives by\ngrade band'), s('Conteúdo na\nplataforma', 'Content on\nthe platform'), s('Sessões práticas\nonline', 'Online practice\nsessions')];
    let g = '';
    g += `<path class="fbracket" d="M40 92 V80 H460 V92"/>` + label(250, 66, s('DIA ÚNICO · JAN/2027', 'SINGLE DAY · JAN 2027'), 'flabel mono mid');
    g += `<path class="fbracket" d="M740 92 V80 H940 V92"/>` + label(840, 66, s('JAN A FEV/2027', 'JAN TO FEB 2027'), 'flabel mono mid');
    for (let k = 0; k < 3; k++) g += edge(id, { d: `M${xs[k] + 24} 130 H${xs[k + 1] - 26}`, i: k, head: true });
    xs.forEach((x, k) => {
      g += circle({ cx: x, cy: 130, r: 22, t: String(k + 1), kind: k === 0 ? 'blue' : 'base', i: k });
      g += node({ x: x - 105, y: 176, w: 210, h: 76, t: t[k], kind: k === 3 ? 'orange' : 'base', size: 16, i: k });
    });
    return wrap(id, 960, 270, s('Formato da formação em quatro etapas', 'Four-step training format'), g);
  };


  F['play-before'] = (L) => {
    const s = (pt, en) => (L === 'en' ? en : pt);
    const id = 'f-before';
    let g = '';
    g += note({ x: 24, y: 108, t: s('qual eu uso?', 'which one?'), rot: -4 });
    g += node({ x: 20, y: 130, w: 150, h: 64, t: s('Aluno', 'Student'), kind: 'blue', rx: 32, i: 0 });
    g += node({ x: 300, y: 40, w: 270, h: 64, t: s('Trilha do livro', 'Textbook track'), i: 1 });
    g += node({ x: 300, y: 220, w: 270, h: 64, t: s('Trilha com diagnóstico', 'Track with placement test'), size: 16, i: 1 });
    g += edge(id, { d: 'M170 162 C 240 162, 240 72, 298 72', i: 0 });
    g += edge(id, { d: 'M170 162 C 240 162, 240 252, 298 252', i: 0 });
    g += node({ x: 690, y: 130, w: 250, h: 64, t: s('Mesma atividade\npara todos os níveis', 'Same activity\nfor every level'), kind: 'ghost', size: 16, i: 2 });
    g += edge(id, { d: 'M570 72 C 630 72, 630 162, 688 162', i: 1, dash: true });
    g += edge(id, { d: 'M570 252 C 630 252, 630 162, 688 162', i: 1, dash: true });
    return wrap(id, 960, 300, s('Antes: duas trilhas paralelas', 'Before: two parallel tracks'), g);
  };

  F['play-journey'] = (L) => {
    const s = (pt, en) => (L === 'en' ? en : pt);
    const id = 'f-journey';
    let g = label(20, 30, s('O CAMINHO ÚNICO DO ALUNO', 'THE STUDENT\'S SINGLE PATH'), 'flabel mono');
    const st = [[20, 180, s('1º acesso do ano', 'First visit\nof the year'), 'base'], [240, 170, s('Diagnóstico', 'Placement test'), 'blue'], [450, 210, s('Trilha no nível\ndo aluno', 'Track at the\nstudent\'s level'), 'orange'], [700, 240, s('Abre conforme\nele avança', 'Opens up as\nthey progress'), 'base']];
    st.forEach(([x, w, t, k], i) => {
      g += node({ x, y: 50, w, h: 72, t, kind: k, size: 16, i });
      if (i < st.length - 1) g += edge(id, { d: `M${x + w} 86 H${st[i + 1][0] - 2}`, i });
    });
    g += label(20, 210, s('À PARTE, PELO PROFESSOR', 'SEPARATELY, BY THE TEACHER'), 'flabel mono');
    g += node({ x: 240, y: 226, w: 170, h: 60, t: s('Professor', 'Teacher'), kind: 'ink', rx: 30, i: 4 });
    g += node({ x: 450, y: 226, w: 210, h: 60, t: 'Homework', i: 5 });
    g += node({ x: 700, y: 226, w: 240, h: 60, t: s('Aluno recebe no app', 'Student gets it in the app'), kind: 'ghost', size: 16, i: 6 });
    g += edge(id, { d: 'M410 256 H448', i: 4 });
    g += edge(id, { d: 'M660 256 H698', i: 5 });
    g += note({ x: 24, y: 318, t: s('o livro saiu da trilha', 'the textbook left the track'), rot: -3, size: 22, arrow: 'M250 312 C 330 318, 400 304, 446 284' });
    return wrap(id, 960, 340, s('Caminho único com diagnóstico e homework', 'Single path with placement test and homework'), g);
  };

  F['play-landscape'] = (L) => {
    const s = (pt, en) => (L === 'en' ? en : pt);
    const id = 'f-land';
    let g = '';
    g += `<g class="fdev"><rect x="130" y="30" width="150" height="250" rx="24"/></g>`;
    g += `<rect class="fdev-i" x="146" y="66" width="118" height="40" rx="8"/><rect class="fdev-i" x="146" y="116" width="118" height="96" rx="10"/><rect class="fdev-a" x="226" y="128" width="30" height="30" rx="15"/>`;
    g += `<path class="fe" d="M160 240 H250" marker-start="url(#${id}-a)" marker-end="url(#${id}-a)"/>`;
    g += label(205, 312, s('Antes: vertical, com scroll lateral', 'Before: portrait, sideways scroll'), 'flabel small mid');
    g += edge(id, { d: 'M320 160 H418', i: 0 });
    g += `<g class="fdev"><rect x="440" y="60" width="480" height="210" rx="28"/></g>`;
    g += `<rect class="fdev-i" x="462" y="82" width="44" height="166" rx="10"/>`;
    [0, 1, 2].forEach((k) => { g += `<rect class="${k === 1 ? 'fdev-a' : 'fdev-i'}" x="${524 + k * 128}" y="112" width="112" height="120" rx="12"/>`; });
    g += label(680, 312, s('Depois: paisagem', 'After: landscape'), 'flabel small mid');
    g += note({ x: 470, y: 42, t: s('como quase todo app de ensino infantil', 'like almost every learning app for kids'), rot: -2, size: 22 });
    return wrap(id, 960, 330, s('Do vertical para paisagem', 'From portrait to landscape'), g);
  };

  F['rewards-phases'] = (L) => {
    const s = (pt, en) => (L === 'en' ? en : pt);
    const id = 'f-phases';
    const xs = [170, 480, 790];
    const yr = ['2023', '2023', '2025'];
    const t = [s('MVP fora da plataforma\nNotion, formulários,\ne-mail e Zapier', 'Off-platform MVP\nNotion, forms,\nemail and Zapier'), s('Saldo e landing page\ndentro da plataforma', 'Balance and landing\npage on the platform'), s('Integração total,\nsem controle manual', 'Full integration,\nno manual control')];
    let g = '';
    for (let k = 0; k < 2; k++) g += edge(id, { d: `M${xs[k] + 24} 80 H${xs[k + 1] - 26}`, i: k });
    xs.forEach((x, k) => {
      g += label(x, 32, yr[k], 'flabel mono mid');
      g += circle({ cx: x, cy: 80, r: 22, t: String(k + 1), kind: k === 2 ? 'blue' : 'base', i: k });
      g += node({ x: x - 140, y: 128, w: 280, h: 96, t: t[k], kind: k === 0 ? 'orange' : 'base', size: 15, i: k });
    });
    return wrap(id, 960, 244, s('Fases do Teacher\'s Rewards', 'Teacher\'s Rewards phases'), g);
  };

  F['nave-diag'] = (L) => {
    const s = (pt, en) => (L === 'en' ? en : pt);
    const id = 'f-nave';
    let g = '';
    g += node({ x: 20, y: 140, w: 150, h: 56, t: s('Hipótese', 'Hypothesis'), kind: 'orange', rx: 28, i: 0 });
    const m = [[s('Análise de dados', 'Data analysis'), s('preditiva · margem · preço\nmodelo de servir', 'predictive · margin · pricing\nservice model')], [s('Conversas', 'Conversations'), s('stakeholders · clientes\ninternos e externos · usuários', 'stakeholders · internal and\nexternal clients · users')], [s('Campo', 'Fieldwork'), s('visitas às escolas', 'school visits')]];
    m.forEach(([t, sub], k) => {
      const y = 20 + k * 104;
      g += node({ x: 230, y, w: 260, h: 88, t, sub, size: 17, i: k + 1 });
      g += edge(id, { d: `M170 168 C 200 168, 200 ${y + 44}, 228 ${y + 44}`, i: k });
      g += edge(id, { d: `M490 ${y + 44} C 525 ${y + 44}, 525 168, 558 168`, i: k + 1 });
    });
    g += node({ x: 560, y: 118, w: 170, h: 100, t: s('Base única', 'One base'), sub: s('mesmo denominador', 'same denominator'), kind: 'blue', i: 4 });
    g += edge(id, { d: 'M730 168 H768', i: 4 });
    g += node({ x: 770, y: 118, w: 170, h: 100, t: s('Dores não\nidentificadas ou\nnão atacadas', 'Pains not yet\nidentified or\ntackled'), size: 15, i: 5 });
    g += edge(id, { d: 'M855 218 V318', i: 5 });
    g += node({ x: 770, y: 320, w: 170, h: 84, t: s('Priorização por\nimpacto em\nreceita', 'Ranked by\nrevenue\nimpact'), size: 15, kind: 'ink', i: 6 });
    g += label(300, 346, s('DESDOBRAMENTO', 'ROLLOUT'), 'flabel mono');
    [[600, s('Piloto', 'Pilot')], [460, 'MVP'], [320, s('Projeto', 'Project')]].forEach(([x, t], k) => {
      g += node({ x, y: 358, w: 120, h: 50, t, kind: 'tint', rx: 25, i: 7 + k });
    });
    g += edge(id, { d: 'M770 383 H722', i: 6 });
    g += `<path class="fe dash" d="M600 383 H582 M460 383 H442"/>`;
    g += note({ x: 320, y: 446, t: s('teste pequeno antes de produto robusto', 'small test before a full build'), rot: -2, size: 22 });
    return wrap(id, 960, 462, s('Método do diagnóstico de portfólio', 'Portfolio diagnosis method'), g);
  };

  F['pratica-weekly'] = (L) => {
    const s = (pt, en) => (L === 'en' ? en : pt);
    const id = 'f-weekly';
    let g = '';
    g += node({ x: 370, y: 30, w: 220, h: 60, t: s('Combinado', 'Agreed'), kind: 'blue', rx: 30, i: 0 });
    g += node({ x: 690, y: 160, w: 220, h: 60, t: s('Entregue', 'Delivered'), rx: 30, i: 1 });
    g += node({ x: 370, y: 290, w: 220, h: 60, t: s('Próximos passos', 'Next steps'), rx: 30, i: 2 });
    g += node({ x: 50, y: 160, w: 220, h: 60, t: s('Pendências', 'Open items'), kind: 'orange', rx: 30, i: 3 });
    g += edge(id, { d: 'M590 60 C 720 60, 800 100, 800 158', i: 0 });
    g += edge(id, { d: 'M800 220 C 800 290, 720 320, 592 320', i: 1 });
    g += edge(id, { d: 'M370 320 C 240 320, 160 290, 160 222', i: 2 });
    g += edge(id, { d: 'M160 160 C 160 100, 240 60, 368 60', i: 3 });
    g += `<text class="fbig" x="480" y="184" text-anchor="middle" dominant-baseline="central" style="font-size:52px">45 min</text>`;
    g += note({ x: 480, y: 236, t: s('dono e prazo para tudo', 'an owner and a date for everything'), rot: -2, anchor: 'middle', size: 22 });
    return wrap(id, 960, 380, s('Pauta fixa da Weekly de Formação', 'Training Weekly fixed agenda'), g);
  };

  F['personas-method'] = (L) => {
    const s = (pt, en) => (L === 'en' ? en : pt);
    const id = 'f-pers';
    let g = label(20, 28, s('PROFESSORES', 'TEACHERS'), 'flabel mono');
    g += node({ x: 20, y: 40, w: 210, h: 64, t: s('Entrevistas\nestruturadas', 'Structured\ninterviews'), size: 16, i: 0 });
    g += node({ x: 260, y: 40, w: 230, h: 64, t: s('Sente, pensa, faz e fala\n+ quatro pilares', 'Feels, thinks, does, says\n+ four pillars'), size: 14, i: 1 });
    g += edge(id, { d: 'M230 72 H258', i: 0 });
    g += label(20, 158, s('ALUNOS · TRÊS FONTES', 'STUDENTS · THREE SOURCES'), 'flabel mono');
    [s('Survey no app', 'In-app survey'), s('Entrevistas e observação', 'Interviews and observation'), s('Uso por faixa etária', 'Usage by age')].forEach((t, k) => {
      const y = 170 + k * 54;
      g += node({ x: 20, y, w: 210, h: 44, t, size: 14, rx: 22, i: k });
      g += edge(id, { d: `M230 ${y + 22} C 245 ${y + 22}, 245 244, 258 244`, i: k, head: false });
    });
    g += node({ x: 260, y: 208, w: 230, h: 72, t: s('Piaget e Vygotsky', 'Piaget and Vygotsky'), sub: s('estágio cognitivo', 'cognitive stage'), size: 15, i: 3 });
    g += node({ x: 540, y: 120, w: 170, h: 80, t: s('Arquétipos', 'Archetypes'), kind: 'blue', i: 4 });
    g += edge(id, { d: 'M490 72 C 515 72, 515 160, 538 160', i: 2 });
    g += edge(id, { d: 'M490 244 C 515 244, 515 160, 538 160', i: 3 });
    g += node({ x: 760, y: 120, w: 180, h: 80, t: s('Hipótese para\noutra marca', 'Hypothesis for\nanother brand'), size: 16, i: 5 });
    g += edge(id, { d: 'M710 160 H758', i: 4 });
    g += node({ x: 700, y: 262, w: 240, h: 72, t: s('O arquétipo aparece em\nprodutos diferentes?', 'Does the archetype show\nup in other products?'), size: 14, kind: 'orange', i: 6 });
    g += edge(id, { d: 'M850 200 V260', i: 5 });
    g += node({ x: 520, y: 380, w: 210, h: 60, t: s('Sim: é perfil de\nprofessor ou aluno', 'Yes: a teacher or\nstudent profile'), size: 14, kind: 'ink', i: 7 });
    g += node({ x: 760, y: 380, w: 180, h: 60, t: s('Não: era\ndo produto', 'No: it was\nthe product'), size: 14, kind: 'ghost', i: 7 });
    g += edge(id, { d: 'M780 334 C 780 360, 625 350, 625 378', i: 6 });
    g += edge(id, { d: 'M850 334 V378', i: 6, dash: true });
    g += note({ x: 24, y: 400, t: s('discovery antigo se revisita', 'old discovery gets revisited'), rot: -3, size: 22 });
    return wrap(id, 960, 456, s('Método do discovery de personas', 'Persona discovery method'), g);
  };

  window.FLOWS = F;
})();
