/* Conteúdo do portfólio em PT e EN.
   Regras: Writing System do Rafael (sem frase de contraste, sem travessão, sem negrito no corpo,
   "Product Manager" por extenso no hero, na bio e no 1º parágrafo de cada case).
   Nenhum número real da Edify ou do Nave a Vela; nenhum nome interno (squad, programa comercial);
   o destaque é o papel do Rafael como PM. */

/* Links provisórios: troque aqui quando tiver as URLs. Vazio = botão de mockup. */
window.LINKS = {
  linkedin: `https://www.linkedin.com/in/rafael-santos-silva0/`,
  email: `rafael.caldeiramaia@gmail.com`,
  github: `https://github.com/caldeira-maia`,
  cv: ``,
  skills: `https://rafaelcaldeira.gumroad.com/l/pm-ai-skills-pack`,      /* pacote com as 6 skills no Gumroad (fallback quando a skill não tem url própria) */
  frameworks: `https://rafaelcaldeira.gumroad.com`,  /* loja no Gumroad (fallback quando o framework não tem url própria) */
  wallpapers: `https://rafaelcaldeira.gumroad.com`,
  photo: `img/rafael.webp`,
  font: ``  /* https://rafaelcaldeira.gumroad.com/l/rafael-hand-handwritten-font quando a fonte for publicada */
};

window.UI = {
  pt: {
    skip: `Pular para o conteúdo`,
    nav: { home: `Início`, cases: `Cases`, resources: `Recursos`, about: `Sobre`, contact: `Contato` },
    menu: `Menu`, close: `Fechar`,
    seeCases: `Ver cases`, seeAllCases: `Ver todos os cases`, aboutMe: `Sobre mim`, seeCase: `Ver case`,
    seeResources: `Ver recursos`, next: `Próximo case`, back: `Todos os cases`,
    pause: `Pausar`, play: `Reproduzir`, hoverPlay: `Passe o mouse`,
    placeholder: `Link provisório. Este botão ainda não aponta para nenhum lugar.`,
    mockNote: `Tela recriada para o portfólio, com dados de exemplo.`,
    swipe: `Deslize para ver o fluxo inteiro`,
    types: { produto: `Produto`, processo: `Processo` },
    hero: {
      h1: `Olá. Eu sou o Rafael. Um Product Manager.`,
      sub: `Transformo o uso de produto em hábito.`,
      lead: `Começo pela conversa com quem usa e pelos dados de uso. Quando o produto entra na rotina, ele vira retenção, e retenção vira receita.`,
      note: `porque resolvo um problema real`
    },
    how: {
      overline: `COMO EU TRABALHO`,
      h2: `Oito hábitos que eu não pulo`,
      items: [
        { t: `Discovery contínuo`, p: `Entrevisto, monto personas, visito o cliente onde ele usa o produto e faço cliente oculto em concorrente, antes e depois de lançar.` },
        { t: `Escuta ativa`, p: `Mantenho conversa direta com quem usa. A dor real aparece ali, bem antes de aparecer num relatório.` },
        { t: `Testar e observar o produto`, p: `Uso o produto toda semana para ver a dor antes que ela vire chamado de suporte.` },
        { t: `Hipótese antes de solução`, p: `Valido o problema antes de pedir a primeira linha de código.` },
        { t: `Cruzar fontes até a causa`, p: `Lojas, suporte, entregas e dados de uso na mesma linha do tempo, até achar a causa raiz.` },
        { t: `Prototipar rápido com IA`, p: `Testo a ideia com um protótipo funcional e com o usuário antes da primeira sprint.` },
        { t: `Medir sempre`, p: `Engajamento, retenção por coorte e receita, com cada segmento lido separado.` },
        { t: `Comunicar com leitura crítica`, p: `Meta batida ou não, explico o porquê e o que muda na estratégia.` }
      ]
    },
    statement: {
      overline: `NO QUE EU ACREDITO`,
      text: `Um produto entra na rotina quando resolve uma dor que a pessoa sente de verdade.`,
      lead: `Por isso começo entendendo essa dor de perto, com quem usa e com o dado de uso. Meu forte é transformar o que aprendo ali em produto que as pessoas voltam a usar, e medir se elas continuam.`,
      sign: `Rafael`
    },
    featured: { overline: `CASES EM DESTAQUE`, h2: `Três produtos, começando pelo resultado`, lead: `Cada case segue a mesma ordem: o problema, o processo e o impacto.`, prev: `Case anterior`, nextC: `Próximo case`, of: `de` },
    teaser: {
      overline: `RECURSOS`,
      h2: `Skills e frameworks que eu uso no trabalho`,
      p: `Skills que eu escrevi para Claude, ChatGPT e outros LLMs, cada uma com um método passo a passo e um critério de qualidade. E os frameworks que uso para levar discovery e priorização a um formato repetível.`,
      skillsN: `skills`, frameworksN: `frameworks`,
      bonus: `de bônus, uma fonte feita da minha letra`,
      sample: `anota aí`
    },
    contactStrip: { h2: `Vamos conversar`, p: `Me chama no LinkedIn, manda um e-mail ou veja no GitHub o que eu ando construindo.` },
    casesPage: {
      overline: `CASES`,
      h1: `Cases`,
      lead: `Produtos que eu construí e processos que eu conduzi como Product Manager. Em cada um, conto o problema, o caminho até a resposta e o que mudou depois.`,
      filters: { all: `Todos`, produto: `Produto`, processo: `Processo` }
    },
    casePage: {
      role: `Papel`, period: `Período`, user: `Usuário`, status: `Status`, platforms: `Plataformas`,
      shows: `O que este case mostra`,
      decision: `A decisão`, chose: `Escolhi`, why: `Por quê`, gaveUp: `Abri mão de`, gained: `Ganhei`,
      figure: `Fig.`
    },
    resources: {
      overline: `RECURSOS`,
      h1: `Coisas que eu criei e você pode usar`,
      lead: `Skills que eu escrevi para Claude, ChatGPT e outros LLMs, os frameworks que uso em discovery e priorização, wallpapers e a fonte da minha letra.`,
      filters: { all: `Todos`, font: `Fonte`, skills: `Skills`, frameworks: `Frameworks`, wallpapers: `Wallpapers` },
      tester: `Escreva algo para testar`,
      testerDefault: `isso mudou tudo`,
      styles: [`Regular`, `Italic`, `Bold`, `Bold Italic`],
      fontTitle: `RafaelHand`,
      fontP: `Fonte feita a partir da minha caligrafia, em quatro estilos. Serve para anotação, comentário à margem e assinatura.`,
      fontFor: `Para quem quer um toque manuscrito em apresentação, post ou protótipo.`,
      fontFormat: `OTF, TTF e WOFF2 · 4 estilos`,
      fontPrice: `Grátis · uso pessoal e educacional`,
      downloadFont: `Baixar a fonte`,
      getSkill: `Pegar a skill`,
      getFramework: `Quero o framework`,
      forLabel: `Para`,
      formatLabel: `Formato`,
      skillsH: `Skills para LLMs`,
      skillsP: `Instruções que fazem o modelo seguir um método de trabalho, passo a passo, com critério de qualidade.`,
      frameworksH: `Frameworks`,
      frameworksP: `Os modelos que eu uso para levar discovery e priorização a um formato repetível.`,
      bundle: `Pacote com as 6 skills`,
      wallpapersH: `Wallpapers`,
      wallpapersP: `Padrões do mesmo sistema visual deste portfólio, na resolução nativa de cada MacBook e iPhone recente.`,
      getWallpapers: `Quero os wallpapers`,
      priceLabel: `Uso`
    },
    about: {
      overline: `SOBRE`,
      h1: `Oi, eu sou o Rafael.`,
      lead: `Product Manager. Me divido entre o Rio de Janeiro e São Paulo. Gosto de produto que resolve um problema de verdade e de entender a fundo quem usa.`,
      ps: [
        `Hoje faço a gestão de portfólio do Nave a Vela, na Arco Educação. Cuido do conjunto de produtos e serviços da marca: entendo o que está funcionando, encontro as dores que ainda ninguém atacou e decido onde investir primeiro.`,
        `Antes, na Edify Education, criei o Teacher's Rewards e fui Product Manager do EdifyCert e do Edify Play. Nos três, o trabalho foi fazer o produto entrar na rotina de quem usa, com o resultado medido em retenção.`,
        `Gosto de chegar perto do problema. Converso com quem usa, observo o uso, cruzo com os dados e só então desenho a solução, que testo pequeno antes de construir grande.`
      ],
      outsideOverline: `FORA DO TRABALHO`,
      outsideH2: `Onde eu passo o resto do tempo`,
      photoAlt: `Foto de Rafael Caldeira-Maia`, photoSoon: `foto em breve`,
      mapLabel: `Mapa do Brasil com Rio de Janeiro e São Paulo marcados`,
      mapHint: `clica no Rio ou em SP`, closeScene: `Fechar`,
      cities: { rj: ``, sp: `` },
      outside: [
        { t: `Leitura e escrita`, p: `Leio muito, ficção e não ficção. Meus favoritos são Chimamanda Ngozi Adichie, Jeffrey Eugenides e Sándor Márai. Conheci o ensaio na faculdade e desde então escrevo ensaios e crônicas.`, note: `` },
        { t: `Games`, p: `Não joguei videogame na infância. Já adulto, comprei um Nintendo Switch, comecei por Pokémon e fiquei: Sword and Shield, Legends: Arceus, Brilliant Diamond and Shining Pearl, Violet, Legends: Z-A e agora Pokémon Champions.`, note: `` },
        { t: `Treino`, p: `Treino com foco em hipertrofia, e o meu objetivo é fazer mais check-ins na academia que os meus amigos. Sou muito competitivo.`, note: `` }
      ],
      cvOverline: `CURRÍCULO`,
      cvH2: `Onde eu trabalhei`,
      cvBtn: `Baixar CV em PDF`,
      cv: [
        { when: `2026 · hoje`, org: `Arco Educação`, role: `Gestão de Portfólio · Nave a Vela`, items: [`Diagnóstico de portfólio que virou o plano estratégico da área.`, `Painel de dados com 12 telas, do problema à liberação em três meses.`, `Discovery de personas levado da Edify para o portfólio do Nave a Vela.`] },
        { when: `2025 · 2026`, org: `Edify Education`, role: `Product Manager · Edify Play`, items: [`Caminho único com diagnóstico no início do ano e trilha no nível de cada aluno.`, `A retenção no terceiro mês quase dobrou, de 24% para 44%.`, `App levado do formato vertical para paisagem, a partir de benchmark.`] },
        { when: `2023 · 2025`, org: `Edify Education`, role: `Product Manager · Formação de professores`, items: [`Criei o Teacher's Rewards do zero, do MVP fora da plataforma à integração total. Em um ano, a fatia da base que concluiu formação online quase triplicou.`, `Product Manager do EdifyCert de 2023 a 2024: certificação integrada à plataforma do professor, com 3,4 vezes mais professores concluindo as provas em um ano.`] },
        { when: `2013 · 2023`, org: `Editorial`, role: `Edição e gestão de projetos`, items: [`Projetos digitais e impressos, com escopo, prazo, qualidade e narrativa.`, `Trabalho reconhecido no EdTech Awards e apresentado no SXSW EDU 2024.`] }
      ],
      eduH: `Formação`,
      edu: `Comunicação Social · UFRJ`,
      skillsH: `O que eu faço bem`,
      skills: [`Discovery com usuários e stakeholders`, `Retenção e uso recorrente`, `Leitura de dados por segmento`, `Prototipagem com IA`, `Produto do zero`, `MVP antes de produto robusto`, `Visão de negócio: renovação, ACV e churn`, `Comunicação com liderança`]
    },
    contact: {
      overline: `CONTATO`,
      channels: [
        { k: `linkedin`, label: `LinkedIn` },
        { k: `email`, label: `Entre em contato comigo` },
        { k: `github`, label: `GitHub` }
      ],
      email: `Entre em contato comigo`, cv: `Currículo`
    },
    footer: { rights: `Rafael Caldeira-Maia · 2026`, made: `Feito com vibe coding e muito café.` }
  },

  en: {
    skip: `Skip to content`,
    nav: { home: `Home`, cases: `Cases`, resources: `Resources`, about: `About`, contact: `Contact` },
    menu: `Menu`, close: `Close`,
    seeCases: `See cases`, seeAllCases: `See all cases`, aboutMe: `About me`, seeCase: `See case`,
    seeResources: `See resources`, next: `Next case`, back: `All cases`,
    pause: `Pause`, play: `Play`, hoverPlay: `Hover to play`,
    placeholder: `Placeholder link. This button doesn't point anywhere yet.`,
    mockNote: `Screen rebuilt for the portfolio, with sample data.`,
    swipe: `Swipe to see the whole flow`,
    types: { produto: `Product`, processo: `Process` },
    hero: {
      h1: `Hello. I'm Rafael. A Product Manager.`,
      sub: `I turn product use into habit.`,
      lead: `I start with conversations with users and with usage data. When a product becomes part of someone's routine, it turns into retention, and retention turns into revenue.`,
      note: `because I solve a real problem`
    },
    how: {
      overline: `HOW I WORK`,
      h2: `Eight habits I don't skip`,
      items: [
        { t: `Continuous discovery`, p: `I interview, build personas, visit customers where they use the product and mystery-shop competitors, before and after launch.` },
        { t: `Active listening`, p: `I keep a direct line to the people who use the product. The real pain shows up there long before it shows up in a report.` },
        { t: `Test and watch the product`, p: `I use the product every week to spot the pain before it becomes a support ticket.` },
        { t: `Hypothesis before solution`, p: `I validate the problem before asking for the first line of code.` },
        { t: `Cross sources to the cause`, p: `Store reviews, support, releases and usage on one timeline, until the root cause shows.` },
        { t: `Prototype fast with AI`, p: `I test the idea with a working prototype and with users before the first sprint.` },
        { t: `Always measure`, p: `Engagement, cohort retention and revenue, with each segment read separately.` },
        { t: `Report with a critical read`, p: `Goal hit or missed, I explain why and what changes in the strategy.` }
      ]
    },
    statement: {
      overline: `WHAT I BELIEVE`,
      text: `A product becomes part of someone's routine when it solves a pain they really feel.`,
      lead: `So I start by understanding that pain up close, with the people who use the product and with usage data. My strength is turning what I learn there into products people come back to, and measuring whether they keep coming back.`,
      sign: `Rafael`
    },
    featured: { overline: `FEATURED CASES`, h2: `Three products, results first`, lead: `Every case follows the same order: the problem, the process and the impact.`, prev: `Previous case`, nextC: `Next case`, of: `of` },
    teaser: {
      overline: `RESOURCES`,
      h2: `Skills and frameworks I use at work`,
      p: `Skills I wrote for Claude, ChatGPT and other LLMs, each with a step-by-step method and a quality bar. And the frameworks I use to make discovery and prioritization repeatable.`,
      skillsN: `skills`, frameworksN: `frameworks`,
      bonus: `and as a bonus, a font made from my handwriting`,
      sample: `write that down`
    },
    contactStrip: { h2: `Let's talk`, p: `Find me on LinkedIn, send me an email or see what I'm building on GitHub.` },
    casesPage: {
      overline: `CASES`,
      h1: `Cases`,
      lead: `Products I built and processes I ran as a Product Manager. In each one, I walk through the problem, the path to the answer and what changed afterward.`,
      filters: { all: `All`, produto: `Product`, processo: `Process` }
    },
    casePage: {
      role: `Role`, period: `Timeline`, user: `User`, status: `Status`, platforms: `Platforms`,
      shows: `What this case shows`,
      decision: `The decision`, chose: `I chose`, why: `Why`, gaveUp: `I gave up`, gained: `I gained`,
      figure: `Fig.`
    },
    resources: {
      overline: `RESOURCES`,
      h1: `Things I made that you can use`,
      lead: `Skills I wrote for Claude, ChatGPT and other LLMs, the frameworks I use in discovery and prioritization, wallpapers and the font made from my handwriting.`,
      filters: { all: `All`, font: `Font`, skills: `Skills`, frameworks: `Frameworks`, wallpapers: `Wallpapers` },
      tester: `Type something to try it`,
      testerDefault: `this changed everything`,
      styles: [`Regular`, `Italic`, `Bold`, `Bold Italic`],
      fontTitle: `RafaelHand`,
      fontP: `A font made from my handwriting, in four styles. Good for notes, margin comments and signatures.`,
      fontFor: `For anyone who wants a handwritten touch in a deck, a post or a prototype.`,
      fontFormat: `OTF, TTF and WOFF2 · 4 styles`,
      fontPrice: `Free · personal and educational use`,
      downloadFont: `Download the font`,
      getSkill: `Get the skill`,
      getFramework: `Get the framework`,
      forLabel: `For`,
      formatLabel: `Format`,
      skillsH: `Skills for LLMs`,
      skillsP: `Instructions that make the model follow a working method, step by step, with a quality bar.`,
      frameworksH: `Frameworks`,
      frameworksP: `The models I use to make discovery and prioritization repeatable.`,
      bundle: `Pack with all 6 skills`,
      wallpapersH: `Wallpapers`,
      wallpapersP: `Patterns from the same visual system as this portfolio, at native resolution for every recent MacBook and iPhone.`,
      getWallpapers: `Get the wallpapers`,
      priceLabel: `Use`
    },
    about: {
      overline: `ABOUT`,
      h1: `Hi, I'm Rafael.`,
      lead: `Product Manager. I split my time between Rio de Janeiro and São Paulo. I like products that solve a real problem and getting to know the people who use them.`,
      ps: [
        `Today I run portfolio management for Nave a Vela, at Arco Educação. I look after the brand's whole set of products and services: I find out what's working, spot the pains nobody has tackled yet and decide where to invest first.`,
        `Before that, at Edify Education, I built Teacher's Rewards and was Product Manager for EdifyCert and Edify Play. In all three, the work was getting the product into its users' routine, with results measured in retention.`,
        `I like getting close to the problem. I talk to the people who use the product, watch how they use it, cross-check with the data and only then design the solution, which I test small before building big.`
      ],
      outsideOverline: `OUTSIDE WORK`,
      outsideH2: `Where the rest of my time goes`,
      photoAlt: `Photo of Rafael Caldeira-Maia`, photoSoon: `photo coming soon`,
      mapLabel: `Map of Brazil with Rio de Janeiro and São Paulo marked`,
      mapHint: `tap Rio or SP`, closeScene: `Close`,
      cities: { rj: ``, sp: `` },
      outside: [
        { t: `Reading and writing`, p: `I read a lot, fiction and nonfiction. My favorites are Chimamanda Ngozi Adichie, Jeffrey Eugenides and Sándor Márai. I found the essay in college and have been writing essays and chronicles ever since.`, note: `` },
        { t: `Gaming`, p: `I didn't play video games as a kid. As an adult I bought a Nintendo Switch, started with Pokémon and stayed: Sword and Shield, Legends: Arceus, Brilliant Diamond and Shining Pearl, Violet, Legends: Z-A and now Pokémon Champions.`, note: `` },
        { t: `Working out`, p: `I train with a focus on hypertrophy, and my goal is to log more gym check-ins than my friends. I'm very competitive.`, note: `` }
      ],
      cvOverline: `RESUME`,
      cvH2: `Where I've worked`,
      cvBtn: `Download resume (PDF)`,
      cv: [
        { when: `2026 · now`, org: `Arco Educação`, role: `Portfolio Management · Nave a Vela`, items: [`Portfolio diagnosis that became the team's strategic plan.`, `A 12-screen data dashboard, from problem to release in three months.`, `Persona discovery carried from Edify into Nave a Vela's portfolio.`] },
        { when: `2025 · 2026`, org: `Edify Education`, role: `Product Manager · Edify Play`, items: [`A single path with a start-of-year placement test and a track at each student's level.`, `Third-month retention nearly doubled, from 24% to 44%.`, `Moved the app from portrait to landscape, based on benchmarking.`] },
        { when: `2023 · 2025`, org: `Edify Education`, role: `Product Manager · Teacher development`, items: [`Built Teacher's Rewards from scratch, from an off-platform MVP to full integration. Within a year, the share of teachers finishing online training nearly tripled.`, `Product Manager for EdifyCert from 2023 to 2024: certification built into the teacher platform, with 3.4 times as many teachers finishing the exams within a year.`] },
        { when: `2013 · 2023`, org: `Publishing`, role: `Editing and project management`, items: [`Digital and print projects, owning scope, deadlines, quality and narrative.`, `Work recognized at the EdTech Awards and presented at SXSW EDU 2024.`] }
      ],
      eduH: `Education`,
      edu: `Social Communication · UFRJ`,
      skillsH: `What I'm good at`,
      skills: [`Discovery with users and stakeholders`, `Retention and recurring use`, `Reading data by segment`, `Prototyping with AI`, `Zero-to-one products`, `MVP before a full build`, `Business sense: renewal, ACV and churn`, `Communicating with leadership`]
    },
    contact: {
      overline: `CONTACT`,
      channels: [
        { k: `linkedin`, label: `LinkedIn` },
        { k: `email`, label: `Contact me` },
        { k: `github`, label: `GitHub` }
      ],
      email: `Contact me`, cv: `Resume`
    },
    footer: { rights: `Rafael Caldeira-Maia · 2026`, made: `Made with vibe coding and a lot of coffee.` }
  }
};

/* Recursos */
window.RESOURCES = {
  skills: [
    { id: `product-doc-writer`, url: `https://rafaelcaldeira.gumroad.com/l/prd-writer-ai-skill`, pt: { p: `Faz uma entrevista rápida com você e escreve um PRD, um resumo para stakeholders, um registro de riscos, um plano de ação ou um resumo executivo.`, for: `PMs que escrevem PRD, briefing e plano de ação` }, en: { p: `Runs a quick interview with you, then writes a PRD, a stakeholder brief, a risk log, an action plan or an executive summary.`, for: `PMs who write PRDs, briefs and action plans` } },
    { id: `presentation-maker`, url: `https://rafaelcaldeira.gumroad.com/l/slide-deck-ai-skill`, pt: { p: `Transforma um relatório, uma análise ou um tema em um deck visual que termina em plano de ação.`, for: `Quem precisa levar dados para uma reunião` }, en: { p: `Turns a report, an analysis or a topic into a visual deck that ends in an action plan.`, for: `Anyone who takes data into a meeting` } },
    { id: `ui-design-rules`, url: `https://rafaelcaldeira.gumroad.com/l/ui-design-review-ai-skill`, pt: { p: `Audita e constrói telas, slides e dashboards com princípios de layout e regras de UX, e devolve correções exatas por severidade.`, for: `Designers e PMs que revisam interface` }, en: { p: `Audits and builds screens, slides and dashboards with layout principles and UX rules, and returns exact fixes by severity.`, for: `Designers and PMs who review interfaces` } },
    { id: `ux-laws-audit`, url: `https://rafaelcaldeira.gumroad.com/l/laws-of-ux-audit-ai-skill`, pt: { p: `Confere um design contra as 30 Laws of UX e devolve um scorecard por lei, com os achados priorizados.`, for: `Times de produto que querem critério além do gosto` }, en: { p: `Checks a design against the 30 Laws of UX and returns a scorecard per law, with prioritized findings.`, for: `Product teams who want criteria beyond taste` } },
    { id: `data-analysis`, url: `https://rafaelcaldeira.gumroad.com/l/metrics-analysis-ai-skill`, pt: { p: `Analisa dados e mudanças de métrica com denominador declarado, segmentos separados e cuidado com sazonalidade e causa.`, for: `PMs que leem métrica toda semana` }, en: { p: `Analyzes data and metric changes with a stated denominator, separate segments and care with seasonality and causation.`, for: `PMs who read metrics every week` } },
    { id: `portfolio-builder`, url: `https://rafaelcaldeira.gumroad.com/l/portfolio-case-study-ai-skill`, pt: { p: `Escreve cases de produto, monta a home do portfólio e audita com scorecard, sem inventar número nem história.`, for: `PMs montando ou revisando o portfólio` }, en: { p: `Writes product cases, structures the portfolio home and audits it with a scorecard, without inventing numbers or stories.`, for: `PMs building or reviewing a portfolio` } }
  ],
  frameworks: [
    { id: `personas`, url: `https://rafaelcaldeira.gumroad.com/l/data-driven-personas-playbook`, pt: { t: `Personas a partir de entrevista e dado de uso`, p: `O roteiro que eu uso para montar personas a partir de entrevista, visita e dado de uso, com as dores de cada perfil de usuário.`, for: `Quem faz produto para mais de um perfil de usuário`, format: `PDF e EPUB` }, en: { t: `Personas from interviews and usage data`, p: `The guide I use to build personas from interviews, on-site visits and usage data, with each user profile's pains.`, for: `Anyone building for more than one type of user`, format: `PDF and EPUB` } },
    { id: `signals`, url: `https://rafaelcaldeira.gumroad.com/l/problem-prioritization-framework`, pt: { t: `Matriz de sinais e alavancas`, p: `Do problema mapeado à alavanca priorizada por impacto em receita, separando o que já tem dono do que ninguém está cuidando.`, for: `Quem precisa priorizar um portfólio`, format: `PDF e EPUB` }, en: { t: `Signals and levers matrix`, p: `From mapped problem to a lever prioritized by revenue impact, separating what already has an owner from what nobody is handling.`, for: `Anyone who has to prioritize a portfolio`, format: `PDF and EPUB` } }
  ],
  wallpapers: [
    { id: `bold`, img: `img/wallpapers/bold.webp`, url: `https://rafaelcaldeira.gumroad.com/l/bold-geometric-wallpapers`, pt: { t: `Bold Geometric`, p: `Três padrões com formas chapadas em fundo azul e laranja: azul doodle, laranja orgânico e azul pílulas.`, for: `Quem gosta de uma tela com cor forte`, format: `36 PNG · 5 MacBooks e 7 iPhones` }, en: { t: `Bold Geometric`, p: `Three patterns with flat shapes on strong blue and orange backgrounds: blue doodle, orange organic and blue pills.`, for: `Anyone who likes a screen with strong color`, format: `36 PNG · 5 MacBooks and 7 iPhones` } },
    { id: `calm`, img: `img/wallpapers/calm.webp`, url: `https://rafaelcaldeira.gumroad.com/l/minimal-paper-wallpapers`, pt: { t: `Minimal Paper`, p: `Três padrões leves em fundo de papel: grade, discos e faixa, com poucas formas em azul, laranja e preto.`, for: `Quem prefere uma tela clara e calma`, format: `36 PNG · 5 MacBooks e 7 iPhones` }, en: { t: `Minimal Paper`, p: `Three light patterns on a paper background: grid, discs and band, with a few shapes in blue, orange and black.`, for: `Anyone who prefers a light, calm screen`, format: `36 PNG · 5 MacBooks and 7 iPhones` } }
  ]
};

/* Cases. type: produto | processo.
   blocks: {h,p[]} texto · {fig,cap} fluxograma · {decision:{...}} · {arch:[...]} arquétipos */
window.FEATURED = [`edify-play`, `teachers-rewards`, `edifycert`];

window.CASES = [
  {
    id: `edify-play`, type: `produto`, theme: `blue`, mock: `trail`, dev: { hero: `play-h`, card: `play-h` },
    pt: {
      product: `Edify Play`, overline: `EDIFY PLAY · APP DE INGLÊS`,
      title: `A retenção do aluno quase dobrou em um ano`,
      summary: `Juntei duas trilhas que confundiam o aluno num caminho único, com diagnóstico no início do ano. A fatia de alunos que ainda usava o app três meses depois foi de 24% para 44%.`,
      stats: [[`1,8x`, `retenção no 3º mês`], [`5% → 44%`, `dos alunos fizeram o diagnóstico`], [`+51%`, `alunos ativos por mês`]],
      tags: [`Retenção`, `Redesenho de fluxo`, `Benchmark`, `Diagnóstico por dados`],
      meta: [[`role`, `Product Manager do app`], [`period`, `jun/2025 a jul/2026`], [`user`, `Alunos de 6 a 17 anos de escolas do programa bilíngue do Edify`], [`platforms`, `Android, iOS e WebGL`]],
      mockCap: `O app em paisagem: login, diagnóstico de nível, a trilha no nível do aluno, a cidade e o homework que o professor envia.`,
      mockNote: `Telas do produto, com dados de exemplo.`,
      blocks: [
        { h: `O problema`, p: [`Fui Product Manager do Edify Play, um app gamificado de inglês para crianças e adolescentes de escolas do programa bilíngue do Edify. A meta era fazer o aluno voltar ao app com frequência, porque é o uso recorrente que mostra que o produto entrou na rotina.`, `O aluno tinha duas trilhas ao mesmo tempo, uma com as atividades do livro e outra de desenvolvimento com um diagnóstico antes, e não sabia qual usar. As atividades eram iguais para todos, qualquer que fosse o nível de inglês. A tela vertical ainda tinha um scroll lateral que os alunos não sabiam usar, sobretudo no computador. Só 1 em cada 20 alunos chegava a fazer o diagnóstico de nível.`] },
        { fig: `play-before`, cap: `Duas trilhas paralelas e a mesma atividade para todos os níveis: o aluno não sabia por onde começar.` },
        { h: `O processo`, p: [`Defini a retenção como norte do produto e cruzei avaliações nas lojas, chamados de suporte, entregas e dados de uso na mesma linha do tempo para entender onde o aluno travava.`, `Redesenhei o caminho do aluno num fluxo único. No primeiro acesso do ano ele faz o diagnóstico, o diagnóstico libera uma trilha no nível dele e a trilha abre conforme ele avança. As atividades do livro foram para uma seção nova de Homework, que o professor envia quando quiser.`] },
        { fig: `play-journey`, cap: `O caminho único: diagnóstico, trilha no nível do aluno e homework enviado pelo professor.` },
        { dev: `play-v`, cap: `A primeira versão do caminho único, ainda no vertical: login, trilha, cidade, nivelamento e o Training Center.` },
        { p: [`A jornada personalizada passou a ser do aluno e o Homework, do professor. O diagnóstico define o nível e libera a trilha. O Homework traz as atividades do livro no ritmo da aula, quando o professor decide enviar. Assim o aluno tem um caminho só no app e o professor continua dono do conteúdo do livro.`] },
        { decision: { title: `Separar a trilha do aluno do livro do professor`, rows: [[`chose`, `Tirar as atividades do livro da trilha e criar o Homework, enviado pelo professor.`], [`why`, `Com duas trilhas paralelas, o aluno não sabia qual seguir.`], [`gaveUp`, `Manter o livro como uma trilha própria dentro do app.`]] } },
        { p: [`Em paralelo, fiz benchmark de produtos de ensino para crianças e adolescentes e vi que quase todos são horizontais. Levei o app para o formato paisagem, que tira o scroll lateral e aproveita melhor a tela.`] },
        { fig: `play-landscape`, cap: `Do vertical com scroll lateral para o formato paisagem, a partir de benchmark.` },
        { h: `O impacto`, p: [`O diagnóstico passou de 5% para 44% dos alunos ativos, e 7 em cada 10 alunos que fizeram o diagnóstico no início do ano começaram a trilha no próprio nível em até 30 dias. A trilha personalizada chegou a 3 em cada 4 alunos no primeiro ano.`, `A retenção quase dobrou. Entre os alunos que começaram o ano em fevereiro e março, a fatia que ainda usava o app três meses depois foi de 24% para 44%. A média de alunos ativos por mês cresceu 51%, e cada aluno passou a usar 56% mais áreas do app.`, `O formato paisagem facilitou a navegação, ajudou na retenção e resolveu bugs antigos do app. Os alunos receberam bem a nova versão.`] }
      ]
    },
    en: {
      product: `Edify Play`, overline: `EDIFY PLAY · ENGLISH APP`,
      title: `Student retention nearly doubled in a year`,
      summary: `I merged two tracks that confused students into a single path with a start-of-year placement test. The share of students still using the app three months later went from 24% to 44%.`,
      stats: [[`1.8x`, `third-month retention`], [`5% → 44%`, `of students took the placement test`], [`+51%`, `monthly active students`]],
      tags: [`Retention`, `Flow redesign`, `Benchmarking`, `Data diagnosis`],
      meta: [[`role`, `Product Manager for the app`], [`period`, `Jun 2025 to Jul 2026`], [`user`, `Students aged 6 to 17 at schools in Edify's bilingual program`], [`platforms`, `Android, iOS and WebGL`]],
      mockCap: `The app in landscape: login, placement test, the track at the student's level, the city and the homework the teacher sends.`,
      mockNote: `Product screens, with sample data.`,
      blocks: [
        { h: `The problem`, p: [`I was the Product Manager for Edify Play, a gamified English app for kids and teens at schools in Edify's bilingual program. The goal was to get students coming back often, because recurring use is what shows a product has become part of a routine.`, `Students had two tracks at once, one with their textbook activities and another for development with a placement test first, and didn't know which to use. Activities were the same for everyone, whatever their English level. The portrait screen also had a sideways scroll students didn't know how to use, especially on a computer. Only 1 in 20 students ever took the placement test.`] },
        { fig: `play-before`, cap: `Two parallel tracks and the same activity for every level: students didn't know where to start.` },
        { h: `The process`, p: [`I made retention the product's north star and put store reviews, support tickets, releases and usage data on one timeline to see where students got stuck.`, `I redesigned the student path into a single flow. On their first visit of the year they take the placement test, the test unlocks a track at their level, and the track opens up as they progress. Textbook activities moved to a new Homework section that teachers send whenever they want.`] },
        { fig: `play-journey`, cap: `The single path: placement test, a track at the student's level and homework sent by the teacher.` },
        { dev: `play-v`, cap: `The first version of the single path, still in portrait: login, track, city, placement and the Training Center.` },
        { p: [`The personalized journey became the student's, and Homework became the teacher's. The placement test sets the level and unlocks the track. Homework brings the textbook activities at the pace of the class, whenever the teacher chooses to send them. Students get a single path in the app, and teachers keep ownership of the textbook content.`] },
        { decision: { title: `Separate the student's track from the teacher's textbook`, rows: [[`chose`, `Take textbook activities out of the track and create Homework, sent by the teacher.`], [`why`, `With two parallel tracks, students didn't know which to follow.`], [`gaveUp`, `Keeping the textbook as its own track inside the app.`]] } },
        { p: [`In parallel, I benchmarked learning products for kids and teens and saw that almost all of them are horizontal. I moved the app to landscape, which removes the sideways scroll and makes better use of the screen.`] },
        { fig: `play-landscape`, cap: `From portrait with a sideways scroll to landscape, based on benchmarking.` },
        { h: `The impact`, p: [`Placement test reach went from 5% to 44% of active students, and 7 in 10 students who took it at the start of the year began a track at their own level within 30 days. The personalized track reached 3 in 4 students in its first year.`, `Retention nearly doubled. Among students who started the year in February and March, the share still using the app three months later went from 24% to 44%. Average monthly active students grew 51%, and each student used 56% more areas of the app.`, `Landscape made navigation easier, helped retention and fixed long-standing bugs. Students welcomed the new version.`] }
      ]
    }
  },

  {
    id: `teachers-rewards`, type: `produto`, theme: `orange`, mock: `rewards`, dev: { hero: `rewards`, card: `rewards` },
    pt: {
      product: `Teacher's Rewards`, overline: `TEACHER'S REWARDS · PROGRAMA PARA PROFESSORES`,
      title: `A formação online de professores quase triplicou em um ano`,
      summary: `Criei do zero um programa de pontos e prêmios que leva o professor à formação o ano inteiro, começando por um MVP fora da plataforma. Em um ano, a fatia da base que concluiu formação online foi de 3,9% para 11,1%.`,
      stats: [[`2,8x`, `professores concluindo formação online`], [`+51%`, `módulos por professor engajado`], [`23% → 31%`, `da base no evento voluntário de abertura`]],
      tags: [`Produto do zero`, `MVP`, `Discovery`, `Hábito`],
      meta: [[`role`, `Product Manager, do zero à integração`], [`period`, `nov/2023 a jun/2025`], [`user`, `Professores de inglês de escolas do programa bilíngue do Edify`]],
      mockCap: `O painel do professor no Teacher's Toolkit: cada ação de formação preenche uma dimensão, soma EdiCoins e libera o resgate do prêmio.`,
      mockNote: `Tela do produto recriada, com dados de exemplo.`,
      blocks: [
        { h: `O problema`, p: [`Como Product Manager, criei o Teacher's Rewards do zero. A qualidade de um programa bilíngue depende do preparo do professor, mas, fora dos momentos obrigatórios, ele quase não voltava às formações e aos recursos.`, `A pergunta era como levar esse professor à formação durante o ano inteiro. Em 2024, menos de 4% dos professores concluíam um módulo de formação online no ano, e menos de um quarto ia ao evento de abertura.`] },
        { h: `O processo`, p: [`Antes de desenhar qualquer mecânica, escrevi uma hipótese, conversei com professores e coordenadores e montei personas de professor. Apareceu alguém que busca reconhecimento, valorização e espaço para crescer. A persona que representava mais de 60% da base dava aula em mais de uma escola, e para ela tempo de formação era tempo sem receber. Daí veio a hipótese: um incentivo financeiro que reconhecesse esse tempo.`, `Desenhei uma mecânica de EdiCoins: cada ação de formação vale pontos e os pontos viram voucher. A pontuação tem três pilares, pedagógico, linguístico e uso de recursos, e o último conta o uso do app pelos alunos. Assim, o engajamento do professor e o do aluno andam juntos.`] },
        { fig: `rewards-loop`, cap: `A mecânica liga a formação do professor ao uso do app pelos alunos.` },
        { p: [`O plano inicial era um programa integrado à plataforma do professor. Validei antes como MVP, testando bastante com o professor: montei a operação no Notion, com formulários, envio de e-mail e integrações no Zapier, e garanti o acesso ao BI de uso para contar os pontos.`, `Depois vieram a página de saldo dentro da plataforma e uma landing page com o regulamento e a loja. Em 2025, simplifiquei a adesão e o programa passou a rodar inteiro na plataforma, sem controle manual.`] },
        { fig: `rewards-phases`, cap: `Do MVP fora da plataforma à integração total, uma fase por vez.` },
        { decision: { title: `Validar como MVP antes de integrar`, rows: [[`chose`, `Rodar o programa fora da plataforma, com Notion e Zapier, e testar bastante com o professor.`], [`why`, `Provar o valor do programa antes de investir em desenvolvimento.`], [`gaveUp`, `Lançar já integrado à plataforma.`]] } },
        { h: `O impacto`, p: [`Em um ano, a fatia de professores que concluiu ao menos um módulo de formação online quase triplicou, e cada professor engajado passou a concluir 51% mais módulos. A presença no evento de abertura, que é voluntário, foi de 23% para 31% da base, e a fatia que trocou pontos por prêmio subiu de 13% para 17%.`, `Para o professor, o reconhecimento pesou mais que o prêmio: mais da metade dos comentários positivos falava disso. E quem conhecia bem o programa avaliava melhor a experiência, com NPS 20 pontos maior.`, `O programa virou o eixo do calendário anual de formação, ligado à certificação de inglês e à prática com IA. A leitura dos professores por faixa de pontos orientou a ativação, e propus um indicador novo de engajamento real: a parcela de professores nas faixas mais altas, que em 2025 chegou a 37%.`] }
      ]
    },
    en: {
      product: `Teacher's Rewards`, overline: `TEACHER'S REWARDS · TEACHER PROGRAM`,
      title: `Online teacher training nearly tripled in a year`,
      summary: `I built a points and rewards program from scratch that brings teachers to training all year, starting with an MVP outside the platform. Within a year, the share of teachers finishing online training went from 3.9% to 11.1%.`,
      stats: [[`2.8x`, `teachers finishing online training`], [`+51%`, `modules per engaged teacher`], [`23% → 31%`, `of teachers at the voluntary opening event`]],
      tags: [`Zero to one`, `MVP`, `Discovery`, `Habit`],
      meta: [[`role`, `Product Manager, from zero to integration`], [`period`, `Nov 2023 to Jun 2025`], [`user`, `English teachers at schools in Edify's bilingual program`]],
      mockCap: `The teacher's dashboard in Teacher's Toolkit: each training action fills a dimension, adds EdiCoins and unlocks the reward.`,
      mockNote: `Product screen rebuilt, with sample data.`,
      blocks: [
        { h: `The problem`, p: [`As Product Manager, I built Teacher's Rewards from scratch. A bilingual program is only as good as its teachers' preparation, but outside the mandatory moments, teachers rarely came back to training or resources.`, `The question was how to bring those teachers to training throughout the year. In 2024, fewer than 4% of teachers finished an online training module in a year, and fewer than a quarter attended the opening event.`] },
        { h: `The process`, p: [`Before designing any mechanic, I wrote a hypothesis, talked to teachers and coordinators and built teacher personas. What came up was someone looking for recognition, appreciation and room to grow. The persona behind more than 60% of the teachers taught at more than one school, and for her, training time was unpaid time. That led to the hypothesis: a financial incentive that recognized that time.`, `I designed an EdiCoins mechanic: each training action earns points, and points turn into a voucher. Scoring has three pillars, teaching, language and use of resources, and the last one counts students' use of the app. That way, teacher and student engagement move together.`] },
        { fig: `rewards-loop`, cap: `The mechanic ties teacher training to students' use of the app.` },
        { p: [`The original plan was a program built into the teacher platform. I validated it first as an MVP, testing a lot with teachers: I ran operations on Notion, with forms, email and Zapier integrations, and secured access to usage BI to count points.`, `Then came the balance page inside the platform and a landing page with the rules and the store. In 2025 I simplified sign-up and the program moved entirely onto the platform, with no manual control.`] },
        { fig: `rewards-phases`, cap: `From an off-platform MVP to full integration, one phase at a time.` },
        { decision: { title: `Validate as an MVP before integrating`, rows: [[`chose`, `Run the program outside the platform, on Notion and Zapier, and test a lot with teachers.`], [`why`, `Prove the program's value before investing in development.`], [`gaveUp`, `Launching fully integrated from day one.`]] } },
        { h: `The impact`, p: [`Within a year, the share of teachers who finished at least one online training module nearly tripled, and each engaged teacher finished 51% more modules. Attendance at the opening event, which is voluntary, went from 23% to 31% of teachers, and the share who traded points for a reward rose from 13% to 17%.`, `For teachers, recognition weighed more than the reward itself: over half of the positive comments were about it. Teachers who knew the program well also rated the experience higher, with an NPS 20 points above the rest.`, `The program became the backbone of the yearly training calendar, tied to the English certification and AI practice. Reading teachers by point band guided activation, and I proposed a new metric for real engagement: the share of teachers in the top bands, which reached 37% in 2025.`] }
      ]
    }
  },

  {
    id: `edifycert`, type: `produto`, theme: `blue`, mock: `cert`, dev: { hero: `cert`, card: `cert` },
    pt: {
      product: `EdifyCert`, overline: `EDIFYCERT · CERTIFICAÇÃO PARA PROFESSORES`,
      title: `Três vezes mais professores até o fim da certificação`,
      summary: `Assumi uma certificação de inglês com pouco engajamento e a integrei à plataforma do professor, com preparação por nível e prática com IA. Em um ano, 3,4 vezes mais professores concluíram as provas.`,
      stats: [[`3,4x`, `professores concluindo as três provas`], [`57% → 64%`, `taxa de conclusão`], [`1 em 2`, `inscritos voltou no ano seguinte`]],
      tags: [`Experiência do usuário`, `Integração de produto`, `Funil`, `IA aplicada`],
      meta: [[`role`, `Product Manager da certificação`], [`period`, `2023 a 2024`], [`user`, `Professores de inglês de escolas do programa bilíngue do Edify`]],
      mockCap: `A certificação dentro do Teacher's Toolkit: o professor se inscreve, recebe o nível, faz o Módulo 1 no My Development, presta a prova e recebe o certificado com EdiCoins.`,
      mockNote: `Tela criada para o portfólio no visual do produto, com dados de exemplo.`,
      blocks: [
        { h: `O problema`, p: [`Como Product Manager, assumi o EdifyCert, a certificação de proficiência em inglês para professores, do A2 ao C1. O professor bilíngue é o modelo de inglês na sala de aula.`, `A certificação tinha pouquíssimo engajamento: poucos professores se inscreviam, e menos ainda chegavam a fazer as provas. A experiência ficava separada do produto que o professor já usava. Em 2023, pouco mais da metade dos inscritos chegava ao fim das três provas.`] },
        { h: `O processo`, p: [`Li o funil etapa por etapa e por segmento. Quase um terço dos inscritos não começava nenhuma prova. Entre os que começavam, a maioria ia até o fim, e quem desistia no caminho parava antes da prova oral. A comunicação dependia de lembretes individuais por WhatsApp, espalhados em muitas frentes.`, `Olhei também por nível. Quatro em cada cinco inscritos já escolhiam B2 ou C1, e os professores que mais precisavam da certificação chegavam pouco até ela. Esse dado virou uma trilha de preparação para os níveis iniciais, lançada no ano seguinte.`] },
        { fig: `cert-funnel`, cap: `O funil por etapa mostrou os dois pontos de abandono que viraram foco.` },
        { p: [`Redesenhei a experiência dentro da plataforma do professor: inscrição no My Development, módulos por nível, Oral Clinics por faixa e prática de conversação com IA, tudo no mesmo lugar. As provas passaram a valer pontos no Teacher's Rewards.`] },
        { decision: { title: `Concentrar a comunicação onde convertia`, rows: [[`chose`, `Levar a comunicação para a comunidade, o módulo na plataforma e os mentores.`], [`why`, `Juntos, esses três canais trouxeram dois terços das inscrições.`], [`gaveUp`, `Depender de lembrete individual, professor por professor.`]] } },
        { h: `O impacto`, p: [`Em um ano, as inscrições mais que triplicaram, e o número de professores que concluíram as três provas cresceu ainda mais, 3,4 vezes. A taxa de conclusão subiu de 57% para 64% com o volume maior, e mais da metade de quem tinha se inscrito no ano anterior voltou.`, `Os pontos de abandono viraram foco de reengajamento e de revisão da etapa oral, e a preparação passou a fazer parte do calendário de formação do professor.`] }
      ]
    },
    en: {
      product: `EdifyCert`, overline: `EDIFYCERT · TEACHER CERTIFICATION`,
      title: `Three times as many teachers through to certification`,
      summary: `I took over an English certification with little engagement and built it into the teacher platform, with level-based prep and AI practice. Within a year, 3.4 times as many teachers finished the exams.`,
      stats: [[`3.4x`, `teachers finishing all three exams`], [`57% → 64%`, `completion rate`], [`1 in 2`, `sign-ups came back the next year`]],
      tags: [`User experience`, `Product integration`, `Funnel`, `Applied AI`],
      meta: [[`role`, `Product Manager for the certification`], [`period`, `2023 to 2024`], [`user`, `English teachers at schools in Edify's bilingual program`]],
      mockCap: `Certification inside Teacher's Toolkit: teachers sign up, get their level, take Module 1 in My Development, sit the exam and receive their certificate with EdiCoins.`,
      mockNote: `Screen created for the portfolio in the product's look, with sample data.`,
      blocks: [
        { h: `The problem`, p: [`As Product Manager, I took over EdifyCert, the English proficiency certification for teachers, from A2 to C1. A bilingual teacher is the English role model in the classroom.`, `The certification had very little engagement: few teachers signed up, and fewer still took the exams. The experience sat apart from the product teachers already used. In 2023, just over half of the teachers who signed up made it through all three exams.`] },
        { h: `The process`, p: [`I read the funnel stage by stage and by segment. Almost a third of sign-ups never started an exam. Most of those who started went all the way, and those who dropped out along the way stopped before the speaking exam. Communication relied on one-to-one WhatsApp reminders spread across many fronts.`, `I also looked at it by level. Four in five sign-ups were already choosing B2 or C1, and the teachers who needed the certification most rarely reached it. That finding became a preparation track for the lower levels, launched the following year.`] },
        { fig: `cert-funnel`, cap: `The stage-by-stage funnel showed the two drop-off points that became the focus.` },
        { p: [`I redesigned the experience inside the teacher platform: sign-up in My Development, level modules, Oral Clinics by band and AI conversation practice, all in one place. Exams started earning points in Teacher's Rewards.`] },
        { decision: { title: `Focus communication where it converted`, rows: [[`chose`, `Move communication to the community, the platform module and mentors.`], [`why`, `Together, those three channels brought in two thirds of sign-ups.`], [`gaveUp`, `Relying on one-to-one reminders, teacher by teacher.`]] } },
        { h: `The impact`, p: [`Within a year, sign-ups more than tripled, and the number of teachers who finished all three exams grew even faster, 3.4 times. The completion rate went from 57% to 64% at the larger volume, and more than half of the previous year's sign-ups came back.`, `The drop-off points became the focus of re-engagement and of a review of the speaking stage, and preparation became part of the teacher training calendar.`] }
      ]
    }
  },

  {
    id: `painel-portfolio`, type: `produto`, theme: `ink`, mock: `dash`, dev: { hero: `dash`, card: `dash` },
    pt: {
      product: `Dashboard Nave`, overline: `DASHBOARD NAVE · FERRAMENTA INTERNA`,
      title: `12 telas de dados no ar em três meses`,
      summary: `Levei do problema à liberação um painel para que qualquer equipe da marca leia os números e faça as próprias análises, do comercial ao roadmap do portfólio.`,
      stats: [[`3 meses`, `do problema à liberação`], [`12 telas`, `de dados, portfólio e referência`], [`8 filtros`, `que valem para o painel todo`]],
      tags: [`Produto do zero`, `Prototipagem com IA`, `Dados`, `Skills próprias`],
      meta: [[`role`, `Product Manager, da análise à liberação`], [`period`, `set a nov/2026`], [`user`, `Equipes do Nave a Vela`], [`status`, `No ar`]],
      mockCap: `Um filtro vale para o painel todo, e a definição de cada número fica no próprio card.`,
      mockNote: `Tela recriada no design system do Nave a Vela, com dados fictícios.`,
      blocks: [
        { h: `O problema`, p: [`Como Product Manager na gestão de portfólio do Nave a Vela, identifiquei que as equipes da marca, numa empresa com mais de 5 mil funcionários, não tinham acesso fácil aos dados. Os números estavam no Metabase, mas os painéis tinham pouca interação e pediam saber onde procurar.`, `A dor também era minha. O objetivo era dar a cada equipe autonomia para ler os dados da marca e fazer as próprias análises, numa cultura de dados ainda em formação.`] },
        { h: `O processo`, p: [`A minha referência era o Mixpanel, onde explorar um número é filtrar e clicar. Fiz quatro escolhas de desenho: filtros que valem para o painel todo, comparação de 2024 a 2027, a definição de cada indicador no próprio card e caminhos entre abas, como ir da retenção para a lista de escolas perdidas.`, `Organizei as 12 telas em três grupos. Dados reúne visão geral, acompanhamento quinzenal, comercial, base, NPS, engajamento e escolas. Portfólio reúne produtos, jornada, roadmap e análises. Referência traz o glossário, com o cálculo e a fonte de cada indicador.`, `Conduzi a construção em três etapas: primeiro o protótipo, depois a gestão e a ingestão de dados, por último a liberação no ambiente da empresa, de forma segura e sem risco de vazamento.`] },
        { fig: `dash-build`, cap: `As três etapas da construção e o ciclo de revisão pelo qual passa cada versão.` },
        { decision: { title: `Prototipar antes de ligar os dados`, rows: [[`chose`, `Começar pelo protótipo e validar estrutura e leitura antes da ingestão de dados.`], [`why`, `Assim a validação acontece antes de depender de dados.`], [`gaveUp`, `Ver dados reais desde o primeiro dia.`]] } },
        { p: [`Cada versão passa por cinco etapas: construir, visual, usabilidade, textos e números. Quatro delas usam skills que eu escrevi para o Claude, e elas estão na página de Recursos.`] },
        { h: `O impacto`, p: [`O painel saiu em três meses, da análise inicial à liberação, e as 12 telas estão no ar com o Design System do Nave. Qualquer equipe filtra o painel inteiro de uma vez e lê como cada número é calculado sem sair da tela.`, `O modelo foi pensado para ser replicado nas outras marcas do grupo.`] }
      ]
    },
    en: {
      product: `Dashboard Nave`, overline: `DASHBOARD NAVE · INTERNAL TOOL`,
      title: `12 data screens live in three months`,
      summary: `I took a dashboard from problem to release so any team at the brand can read the numbers and run its own analysis, from sales to the portfolio roadmap.`,
      stats: [[`3 months`, `from problem to release`], [`12 screens`, `of data, portfolio and reference`], [`8 filters`, `that apply to the whole dashboard`]],
      tags: [`Zero to one`, `AI prototyping`, `Data`, `My own skills`],
      meta: [[`role`, `Product Manager, from analysis to release`], [`period`, `Sep to Nov 2026`], [`user`, `Nave a Vela teams`], [`status`, `Live`]],
      mockCap: `One filter applies to the whole dashboard, and every number's definition sits on its own card.`,
      mockNote: `Screen rebuilt in Nave a Vela's design system, with made-up data.`,
      blocks: [
        { h: `The problem`, p: [`As Product Manager running portfolio management at Nave a Vela, I saw that the brand's teams, in a company of more than 5,000 people, had no easy access to data. The numbers lived in Metabase, but dashboards had little interaction and you needed to know where to look.`, `The pain was mine too. The goal was to give every team the autonomy to read the brand's data and run their own analysis, in a data culture that was still forming.`] },
        { h: `The process`, p: [`My reference was Mixpanel, where exploring a number means filtering and clicking. I made four design choices: filters that apply to the whole dashboard, a 2024 to 2027 comparison, each metric's definition on its own card, and paths between tabs, like going from retention to the list of lost schools.`, `I grouped the 12 screens in three sets. Data covers the overview, biweekly tracking, sales, base, NPS, engagement and schools. Portfolio covers products, journey, roadmap and analyses. Reference holds the glossary, with each metric's calculation and source.`, `I ran the build in three stages: the prototype first, then data management and ingestion, and finally a secure release inside the company environment, with no risk of leaks.`] },
        { fig: `dash-build`, cap: `The three build stages and the review cycle every version goes through.` },
        { decision: { title: `Prototype before connecting data`, rows: [[`chose`, `Start with the prototype and validate structure and reading before data ingestion.`], [`why`, `That way validation happens before depending on data.`], [`gaveUp`, `Seeing real data from day one.`]] } },
        { p: [`Every version goes through five steps: build, visual, usability, copy and numbers. Four of them use skills I wrote for Claude, and they're on the Resources page.`] },
        { h: `The impact`, p: [`The dashboard shipped in three months, from first analysis to release, and all 12 screens are live with Nave's Design System. Any team filters the whole dashboard at once and sees how each number is calculated without leaving the screen.`, `The model was designed to be replicated across the group's other brands.`] }
      ]
    }
  },

  {
    id: `discovery-personas`, type: `processo`, theme: `orange`, mock: `personas`,
    pt: {
      product: `Discovery de personas`, overline: `DISCOVERY · PERSONAS DE PROFESSORES E ALUNOS`,
      title: `Dez arquétipos de professores e alunos que viraram a base do discovery da marca`,
      summary: `Fiz o discovery de professores e alunos para um programa bilíngue e depois testei se as personas descreviam o público de qualquer escola privada.`,
      tags: [`Discovery`, `Pesquisa qualitativa e quantitativa`, `Personas`, `Pensamento crítico`],
      meta: [[`role`, `Product Manager, conduzi as duas pesquisas`], [`period`, `dez/2023, nov/2025 e releitura em set/2026`], [`user`, `Professores da rede privada e alunos de 6 a 17 anos`]],
      mockCap: `Cada arquétipo reúne o que a pessoa sente, pensa, faz e fala, a dor central e a hipótese que ainda precisa ser confirmada.`,
      blocks: [
        { h: `O problema`, p: [`Como Product Manager, eu precisava saber para quem estava desenhando. Na educação, é comum falar de "o professor" e "o aluno" como se fossem uma pessoa só. Dentro da mesma base havia perfis com necessidades opostas, e decidir pela média deixava todos meio atendidos.`, `Fiz as pesquisas para um programa bilíngue. Quando cheguei ao Nave a Vela, a pergunta mudou: aquelas personas descreviam professores e alunos em geral, ou só o público de um produto?`] },
        { h: `O processo`, p: [`Para os professores, fiz entrevistas estruturadas em várias regiões do país, com um roteiro de perguntas abertas que fui ajustando ao longo das conversas. Organizei o que ouvia em quatro pilares (formação continuada, preparação de aula, objetivos profissionais e tecnologia) e no mapa do que cada pessoa sente, pensa, faz e fala, com objetivos e dores. Cruzei com apuração interna, externa e documental.`, `Para os alunos, tracei três fontes: um survey dentro do app, entrevistas e observação em escolas, e dados de uso por faixa etária ao longo de vários meses. A leitura se apoiou em Piaget, para os estágios cognitivos, e em Vygotsky, para a mediação de que cada idade precisa.`] },
        { fig: `personas-method`, cap: `Duas pesquisas, três fontes no caso dos alunos, e um teste para saber o que vale além do produto.` },
        { arch: `teachers` },
        { arch: `students` },
        { decision: { title: `Levar as personas como hipótese a confirmar`, rows: [[`chose`, `Apresentar as personas à nova marca como hipóteses, cada uma com o que precisa ser confirmado e como.`], [`why`, `Uma pesquisa feita para um programa bilíngue pode descrever o público daquele produto. Se o arquétipo aparece em produtos diferentes, é perfil de professor ou de aluno.`], [`gaveUp`, `Aplicar as personas direto nas decisões da marca.`]] } },
        { h: `O impacto`, p: [`Os cinco arquétipos de professor viraram o ponto de partida do discovery da marca, cada um com o que o motiva e o que o trava. Do lado do aluno, a leitura por estágio cognitivo mostrou que a queda de engajamento no começo da adolescência acompanha uma mudança de fase do próprio aluno, o que vale para qualquer produto digital nessa idade.`, `Propus à equipe de estratégia de produto um roteiro único de entrevista com professor, um corte de uso por faixa etária comparável entre marcas e uma nova rodada da pesquisa de professores.`] },
        { fw: { id: `personas`, h: `Como levar para outros mercados`, p: `A mesma estrutura serve a qualquer produto com mais de um perfil de usuário: pesquisa qualitativa e dado de uso lidos juntos, arquétipos descritos pelo que a pessoa sente, pensa, faz e fala, e cada persona tratada como hipótese até se repetir em outro produto. O passo a passo completo está no framework.` } }
      ]
    },
    en: {
      product: `Persona discovery`, overline: `DISCOVERY · TEACHER AND STUDENT PERSONAS`,
      title: `Ten teacher and student archetypes that became the brand's discovery baseline`,
      summary: `I ran discovery with teachers and students for a bilingual program, then tested whether the personas described the audience of any private school.`,
      tags: [`Discovery`, `Qualitative and quantitative research`, `Personas`, `Critical thinking`],
      meta: [[`role`, `Product Manager, ran both studies`], [`period`, `Dec 2023, Nov 2025 and a re-read in Sep 2026`], [`user`, `Private school teachers and students aged 6 to 17`]],
      mockCap: `Each archetype brings together what the person feels, thinks, does and says, the core pain and the hypothesis still to be confirmed.`,
      blocks: [
        { h: `The problem`, p: [`As Product Manager, I needed to know who I was designing for. In education it's common to talk about "the teacher" and "the student" as if each were one person. Within the same base there were profiles with opposite needs, and deciding for the average left everyone half served.`, `I ran the studies for a bilingual program. When I joined Nave a Vela, the question changed: did those personas describe teachers and students in general, or only one product's audience?`] },
        { h: `The process`, p: [`For teachers, I ran structured interviews across several regions of Brazil, with open questions I adjusted as the conversations went on. I organized what I heard into four pillars (ongoing training, lesson prep, career goals and technology) and into a map of what each person feels, thinks, does and says, with goals and pains. I cross-checked it with internal, external and document research.`, `For students, I triangulated three sources: an in-app survey, interviews and observation at schools, and usage data by age over several months. The reading drew on Piaget, for cognitive stages, and Vygotsky, for the support each age needs.`] },
        { fig: `personas-method`, cap: `Two studies, three sources for students, and a test to see what holds beyond the product.` },
        { arch: `teachers` },
        { arch: `students` },
        { decision: { title: `Carry the personas as hypotheses to confirm`, rows: [[`chose`, `Present the personas to the new brand as hypotheses, each with what needs confirming and how.`], [`why`, `Research done for a bilingual program may describe that product's audience. If an archetype shows up across different products, it's a teacher or student profile.`], [`gaveUp`, `Applying the personas straight to the brand's decisions.`]] } },
        { h: `The impact`, p: [`The five teacher archetypes became the starting point for the brand's discovery, each with what drives it and what holds it back. On the student side, reading by cognitive stage showed that the drop in engagement in early adolescence follows a change in the student's own development, which holds for any digital product at that age.`, `I proposed to the product strategy team a single teacher interview guide, a usage cut by age comparable across brands, and a new round of teacher research.`] },
        { fw: { id: `personas`, h: `Taking it to other markets`, p: `The same structure works for any product with more than one type of user: qualitative research and usage data read together, archetypes described by what the person feels, thinks, does and says, and each persona treated as a hypothesis until it shows up in another product. The full step-by-step is in the framework.` } }
      ]
    }
  },

  {
    id: `diagnostico-nave`, type: `processo`, theme: `blue`, mock: `diag`, dev: { hero: `diag`, card: `diag` },
    pt: {
      product: `Diagnóstico de portfólio`, overline: `NAVE A VELA · DIAGNÓSTICO DE PORTFÓLIO`,
      title: `Um diagnóstico que virou o plano da área`,
      summary: `Meu primeiro passo na gestão de portfólio: um diagnóstico que parte de uma hipótese, cruza dados e campo e termina em testes pequenos.`,
      tags: [`Pensamento crítico`, `Análise de dados`, `Discovery de campo`, `Priorização`],
      meta: [[`role`, `Product Manager, gestão de portfólio`], [`period`, `ago a out/2026`], [`user`, `Escolas: gestão, coordenação, professores e alunos`]],
      mockCap: `Cada fonte de análise gera hipóteses, priorizadas por impacto em receita e esforço. As mais fortes saem como piloto, MVP ou projeto.`,
      mockNote: `Tela recriada no design system do Nave a Vela, com dados de exemplo.`,
      blocks: [
        { h: `O problema`, p: [`Quando assumi como Product Manager a gestão de portfólio do Nave a Vela, o primeiro passo foi entender o portfólio antes de mexer nele.`, `Eu precisava saber o que estava funcionando, quais dores das escolas ainda não tinham sido identificadas ou atacadas e onde investir primeiro.`] },
        { h: `O processo`, p: [`O diagnóstico partiu de uma hipótese, sem ficar preso a ela. Trabalhei em três frentes: análise de dados, com leituras preditiva, de margem, de preço e de modelo de servir; conversas com stakeholders, clientes internos e externos e usuários; e visitas às escolas.`, `Antes de qualquer número, fechei uma base única, com o mesmo denominador para todo percentual, e li cada dado por segmento.`] },
        { fig: `nave-diag`, cap: `Da hipótese ao desdobramento: três frentes de investigação, uma base única e testes pequenos antes de produto robusto.` },
        { p: [`Com as dores mapeadas, priorizei as que ainda não tinham sido identificadas ou atacadas, pelo impacto em receita, numa matriz de sinais e alavancas.`] },
        { decision: { title: `Testar pequeno antes de construir grande`, rows: [[`chose`, `Desdobrar cada prioridade em piloto, projeto ou MVP antes de pensar num produto robusto.`], [`why`, `Assim a dor é confirmada antes do investimento maior.`]] } },
        { h: `O impacto`, p: [`O diagnóstico virou o plano estratégico da área, aprovado pela liderança, e cada prioridade saiu com um indicador de partida e um de efeito.`, `Ficou também um método que eu repito: hipótese, dados, campo, priorização e teste pequeno.`] }
      ]
    },
    en: {
      product: `Portfolio diagnosis`, overline: `NAVE A VELA · PORTFOLIO DIAGNOSIS`,
      title: `A diagnosis that became the team's plan`,
      summary: `My first step in portfolio management: a diagnosis that starts from a hypothesis, cross-reads data and fieldwork and ends in small tests.`,
      tags: [`Critical thinking`, `Data analysis`, `Field discovery`, `Prioritization`],
      meta: [[`role`, `Product Manager, portfolio management`], [`period`, `Aug to Oct 2026`], [`user`, `Schools: leadership, coordinators, teachers and students`]],
      mockCap: `Each source of analysis yields hypotheses, ranked by revenue impact and effort. The strongest ones become a pilot, an MVP or a project.`,
      mockNote: `Screen rebuilt in Nave a Vela's design system, with sample data.`,
      blocks: [
        { h: `The problem`, p: [`When I took on portfolio management at Nave a Vela as Product Manager, the first step was understanding the portfolio before changing anything.`, `I needed to know what was working, which school pains hadn't been identified or tackled yet, and where to invest first.`] },
        { h: `The process`, p: [`The diagnosis started from a hypothesis without being boxed in by it. I worked on three fronts: data analysis, with predictive, margin, pricing and service-model reads; conversations with stakeholders, internal and external clients and users; and school visits.`, `Before any number, I settled on a single base, with the same denominator for every percentage, and read each data point by segment.`] },
        { fig: `nave-diag`, cap: `From hypothesis to rollout: three lines of inquiry, one base and small tests before a full build.` },
        { p: [`With the pains mapped, I prioritized the ones nobody had identified or tackled yet, by revenue impact, in a signals and levers matrix.`] },
        { decision: { title: `Test small before building big`, rows: [[`chose`, `Break each priority into a pilot, a project or an MVP before thinking about a full product.`], [`why`, `That way the pain is confirmed before the bigger investment.`]] } },
        { h: `The impact`, p: [`The diagnosis became the team's strategic plan, approved by leadership, and each priority came with a baseline metric and an effect metric.`, `It also left me with a method I repeat: hypothesis, data, fieldwork, prioritization and small tests.`] }
      ]
    }
  }
];

/* Arquétipos do case de personas (sem nomes e sem números) */
window.ARCH = {
  teachers: {
    pt: { overline: `ARQUÉTIPOS DE PROFESSOR`, h: `Cinco professores que existem em qualquer escola`, items: [
      [`A pragmática`, `Decide por tempo e retorno. Material que não vem pronto vira retrabalho.`],
      [`O first mover`, `Já é referência entre os colegas e quer trilha e palco para crescer.`],
      [`A coordenadora`, `Ainda dá aula, decide a adoção e precisa provar valor para as famílias.`],
      [`O cético`, `Recebe toda a comunicação e não adota nada.`],
      [`A recém-formada`, `Engaja na formação e não leva o que aprendeu para a sala.`]] },
    en: { overline: `TEACHER ARCHETYPES`, h: `Five teachers you'll find in any school`, items: [
      [`The pragmatist`, `Decides by time and return. Material that doesn't come ready means rework.`],
      [`The first mover`, `Already a reference among peers and wants a path and a stage to grow.`],
      [`The coordinator`, `Still teaches, decides on adoption and has to prove value to families.`],
      [`The skeptic`, `Gets every message and adopts nothing.`],
      [`The new graduate`, `Engages in training and doesn't carry it into the classroom.`]] }
  },
  students: {
    pt: { overline: `ARQUÉTIPOS DE ALUNO`, h: `Cinco alunos, um por estágio cognitivo`, items: [
      [`6 a 7 anos`, `O curioso iniciante`, `Pré-operacional`, `Pontos, recompensas e personalização`],
      [`8 a 9 anos`, `O entusiasmado competidor`, `Operacional concreto inicial`, `Competição, coleção e progresso visível`],
      [`10 a 11 anos`, `O equilibrado produtivo`, `Operacional concreto avançado`, `Progresso real e utilidade percebida`],
      [`12 a 14 anos`, `O crítico desengajado`, `Operacional formal inicial`, `Relevância cultural e autonomia`],
      [`15 a 17 anos`, `O ausente resistente`, `Operacional formal avançado`, `Retorno prático, como vestibular e certificação`]] },
    en: { overline: `STUDENT ARCHETYPES`, h: `Five students, one per cognitive stage`, items: [
      [`Ages 6 to 7`, `The curious beginner`, `Preoperational`, `Points, rewards and customization`],
      [`Ages 8 to 9`, `The eager competitor`, `Early concrete operational`, `Competition, collecting and visible progress`],
      [`Ages 10 to 11`, `The steady achiever`, `Late concrete operational`, `Real progress and perceived usefulness`],
      [`Ages 12 to 14`, `The disengaged critic`, `Early formal operational`, `Cultural relevance and autonomy`],
      [`Ages 15 to 17`, `The resistant absentee`, `Late formal operational`, `Practical return, like exams and certification`]] },
    labels: { pt: [`Estágio`, `O que motiva`], en: [`Stage`, `What drives them`] }
  }
};

/* Textos da versão site-first (mockup "Home site-first", nov/2026). */
Object.assign(window.UI.pt, {
  talk: `Contato`,
  tzArt: `Ilustração: Rafael no computador escrevendo uma skill`,
  menuOpen: `Abrir menu`, menuClose: `Fechar menu`,
  heroPills: [`Escuto antes`, `Prototipo rápido`, `Meço o uso`],
  stPills: { rotina: `uso → hábito`, dor: `problema real`, verdade: `medido no uso` },
  homeHow: { h2: `Oito hábitos que eu não pulo`, show: [0, 1, 2, 3, 4, 5, 6, 7], foot: [`Os outros três hábitos estão em `, `Sobre`, `.`] },
  more: { p: `Tem mais de onde vieram esses.`, pills: [`Diagnóstico de portfólio`, `Discovery de personas`] },
  cardCat: { 'edify-play': `Produto · App de inglês`, 'teachers-rewards': `Produto · Programa para professores`, edifycert: `Produto · Certificação para professores`, 'painel-portfolio': `Produto · Ferramenta interna`, 'discovery-personas': `Processo · Personas de professores e alunos`, 'diagnostico-nave': `Processo · Diagnóstico de portfólio` },
  ft: { h2: `Bora conversar?`, lead: `Me chama no LinkedIn, manda um e-mail ou veja no GitHub o que eu ando construindo.`, email: `E-mail`, cv: `Currículo` },
  ovl: { h2: `Escolhe o canal.`, close: `Fechar contato`, label: `Contato` },
  onPage: `Nesta página`, cvShort: `Currículo`,
  moreHabits: { overline: `COMO EU TRABALHO`, h2: `Oito hábitos que eu não pulo`, show: [1, 2, 7] },
  traj: {
    overline: `Trajetória`, h2: `Do texto ao produto`,
    items: [
      { when: `Formação`, a: `Comunicação`, b: `na UFRJ`, p: `Comunicação Social. Foi lá que conheci o ensaio.` },
      { when: `6 anos`, a: `Seis anos`, b: `de editorial`, p: `Dois deles em editora didática, tratando livro como produto.` },
      { when: `2023 · 2026`, a: `Edify`, b: `Education`, p: `Teacher's Rewards, EdifyCert, Language Lab e Edify Play.` },
      { when: `2026 · hoje`, a: `Nave`, b: `a Vela`, p: `Gestão de portfólio na Arco Educação.` }
    ]
  },
  art: {}
});
Object.assign(window.UI.en, {
  talk: `Contact`,
  tzArt: `Illustration: Rafael at the computer writing a skill`,
  menuOpen: `Open menu`, menuClose: `Close menu`,
  heroPills: [`I listen first`, `I prototype fast`, `I measure use`],
  stPills: { routine: `use → habit`, pain: `real problem`, feel: `measured in use` },
  homeHow: { h2: `Eight habits I don't skip`, show: [0, 1, 2, 3, 4, 5, 6, 7], foot: [`The other three habits are on the `, `About`, ` page.`] },
  more: { p: `There's more where these came from.`, pills: [`Portfolio diagnosis`, `Persona discovery`] },
  cardCat: { 'edify-play': `Product · English app`, 'teachers-rewards': `Product · Teacher program`, edifycert: `Product · Teacher certification`, 'painel-portfolio': `Product · Internal tool`, 'discovery-personas': `Process · Teacher and student personas`, 'diagnostico-nave': `Process · Portfolio diagnosis` },
  ft: { h2: `Shall we talk?`, lead: `Find me on LinkedIn, send me an email or see what I'm building on GitHub.`, email: `Email`, cv: `Resume` },
  ovl: { h2: `Pick a channel.`, close: `Close contact`, label: `Contact` },
  onPage: `On this page`, cvShort: `Resume`,
  moreHabits: { overline: `HOW I WORK`, h2: `Eight habits I don't skip`, show: [1, 2, 7] },
  traj: {
    overline: `Path`, h2: `From text to product`,
    items: [
      { when: `Education`, a: `Communication`, b: `at UFRJ`, p: `Social Communication. That's where I found the essay.` },
      { when: `6 years`, a: `Six years`, b: `in publishing`, p: `Two of them at a textbook publisher, treating books as products.` },
      { when: `2023 · 2026`, a: `Edify`, b: `Education`, p: `Teacher's Rewards, EdifyCert, Language Lab and Edify Play.` },
      { when: `2026 · now`, a: `Nave`, b: `a Vela`, p: `Portfolio management at Arco Educação.` }
    ]
  },
  /* textos dentro das telas recriadas e das cenas (PT → EN) */
  art: {
    'Minha trilha': `My track`, 'Diagnóstico': `Placement test`, 'Trilha liberada': `Track unlocked`, 'Homework': `Homework`, 'Enviado pelo professor': `Sent by the teacher`,
    'Minha formação': `My training`, 'Pontos': `Points`, 'Selo conquistado': `Badge earned`,
    'Certificação': `Certification`, 'Em andamento': `In progress`, 'Concluída': `Completed`, 'Inscrição': `Sign-up`, 'Preparo': `Prep`, 'Prova': `Exam`, 'Certificado': `Certificate`,
    'Prova agendada': `Exam scheduled`, 'Language Lab concluído': `Language Lab completed`, 'Certificado liberado': `Certificate ready`, 'Pronto para baixar': `Ready to download`,
    'Painel do portfólio': `Portfolio dashboard`, 'Portfólio': `Portfolio`, 'Comercial': `Sales`,
    'Arquétipos': `Archetypes`, '10 perfis': `10 profiles`, 'Prof.': `Teacher`, 'Aluno': `Student`,
    'Sinais e alavancas': `Signals and levers`, 'Hipótese': `Hypothesis`, 'Teste pequeno': `Small test`,
    'ensaio': `essay`, 'crônica': `chronicle`, '+1 nível': `+1 level`, 'EU': `ME`, 'AMIGOS': `FRIENDS`
  }
});
