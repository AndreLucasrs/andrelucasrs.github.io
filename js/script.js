var TRANSLATIONS = {
  pt: {
    'nav.sobre': 'Sobre',
    'nav.projetos': 'Projetos',
    'nav.experiencia': 'Experiência',
    'nav.skills': 'Skills',
    'nav.contato': 'Contato',
    'aria.langToggle': 'Alternar idioma (PT/EN)',
    'aria.themeToggle': 'Alternar tema claro/escuro',
    'aria.consoleTrigger': 'Abrir console',
    'aria.consoleTitle': 'Console (ou pressione `)',
    'aria.navToggle': 'Abrir menu',
    'hero.eyebrow': 'Distrito Federal, Brasil',
    'hero.role': 'Engenheiro de Software Sênior · sistemas distribuídos e pagamentos',
    'hero.lede': 'Desenvolvo sistemas de pagamento desde 2020: Pix, crédito e assinaturas. Hoje estou no Mercado Livre. Nas horas livres, mantenho o <a href=\"https://github.com/AndreLucasrs/aegis4j\"><code>aegis4j</code></a>, uma lib de agentes de IA para a JVM.',
    'hero.emailBtn': 'Enviar e-mail',
    'sobre.title': 'Sobre',
    'sobre.p1': 'Comecei em 2015 como estagiário no <abbr title=\"Tribunal de Contas da União\">TCU</abbr> e depois trabalhei em consultorias que atendiam BNDES, CGU, Anatel, Sicoob e Sebrae. Desde 2020 trabalho com pagamentos: Pix na TQI/PagSeguro, crédito e débito automático no PicPay e, hoje, assinaturas e catálogo de conteúdo no Mercado Livre.',
    'sobre.p2': 'Sou formado em Análise e Desenvolvimento de Sistemas pelo <a href=\"https://www.ifg.edu.br/formosa\" target=\"_blank\" rel=\"noopener\">Instituto Federal de Goiás (IFG)</a>, onde fui bicampeão da maratona de programação com a equipe Fullstack Overkill. Gosto de arquitetura orientada a eventos e de resiliência em sistemas financeiros. Ultimamente uso o Claude Code no dia a dia para documentação, skills reutilizáveis e validação ponta a ponta.',
    'projetos.title': 'Projetos',
    'proj.orca.desc': 'A CLI da fábrica, que o plugin Software Factory usa. Você entrega um card e recebe uma PR em rascunho. Agentes fazem cada etapa no <a href=\"https://github.com/stablyai/orca\" target=\"_blank\" rel=\"noopener\">Orca</a>, um script do branch base decide se o código passa e um modelo de outra família revisa. Quando o aprovador fica em dúvida, o job para e pergunta. Funciona com Claude, Codex, Cursor e outros agentes.',
    'proj.orcaPlugin.desc': 'Plugin do Orca que coloca a fábrica na barra lateral: lista os jobs e suas etapas, abre o relatório visual, responde às decisões pendentes e inicia jobs novos. Por baixo, roda a CLI <a href=\"https://github.com/AndreLucasrs/orca-software-factory\">orca-software-factory</a>.',
    'proj.lens.desc': 'Plugin do Orca e CLI que mostram o que foi entregue entre duas revisões do git: um HTML que funciona offline e diagramas Excalidraw de sequência, fluxo e arquitetura. Coloca o pedido ao lado da entrega, com mapa de mudanças, riscos, testes e diff por arquivo. A fábrica gera um ao fim de cada job.',
    'proj.aegis4j.desc': 'Lib Java/Kotlin para colocar agentes de IA em produção na JVM: guardrails, skills com progressive disclosure, RAG, cliente MCP e roteamento de modelo. Os providers são próprios, sem framework de IA de terceiro.',
    'proj.cronos.desc': 'App de cronograma de projetos que usa o aegis4j inteiro (guardrails, skills, RAG, roteamento e MCP), com testes de ponta a ponta.',
    'proj.shine.desc': 'Site da minha marca pessoal de tecnologia, com portfólio e blog técnico.',
    'proj.linkOrcaDev': 'orca.dev →',
    'proj.linkOpenOrca': 'Abrir no Orca →',
    'proj.linkGithub': 'GitHub →',
    'proj.viewGithub': 'Ver no GitHub →',
    'experiencia.title': 'Experiência',
    'exp.meli.dates': 'dez 2022 — atual',
    'exp.meli.role': 'Engenheiro de Software Sênior',
    'exp.meli.desc': 'No Mercado Pago, trabalhei no motor de pagamentos recorrentes (Meli+, seguros), do design ao monitoramento em produção. Desde fev/2025, no Mercado Play, desenvolvo microsserviços para o catálogo de conteúdos.',
    'exp.picpay.dates': 'ago 2021 — dez 2022',
    'exp.picpay.role': 'Engenheiro de Software Sênior',
    'exp.picpay.desc': 'No time de empréstimos, integrei parceiros e ampliei a oferta depois da aquisição do GuiaBolso. Liderei o desenvolvimento e o lançamento do débito automático para empréstimos e fui promovido a sênior.',
    'exp.tqi.dates': 'set 2020 — ago 2021',
    'exp.tqi.role': 'Engenheiro de Software',
    'exp.tqi.desc': 'Trabalhei no lançamento do Pix e melhorei o tempo de resposta das integrações de transferência. Também ajudei a construir a nova versão do split de pagamento, orientada a eventos.',
    'exp.tit.dates': 'jul 2020 — ago 2020',
    'exp.tit.role': 'Desenvolvedor Java',
    'exp.tit.desc': 'Features em Java e Angular, com testes unitários.',
    'exp.mergit.dates': 'set 2019 — jul 2020',
    'exp.mergit.role': 'Desenvolvedor de Software',
    'exp.mergit.desc': 'Desenvolvimento full-stack do "EmConta" (comparador de preços de serviços para\n' +
      '                        microempreendedores) e do "Cash Flow" (gestão de caixa para pequenos negócios).',
    'exp.mirante.dates': 'jun 2019 — set 2019',
    'exp.mirante.role': 'Desenvolvedor Java',
    'exp.mirante.desc': 'Sistemas do Sicoob em Java, com Apache Flex e EJB.',
    'exp.polisys2019.dates': 'jan 2019 — mai 2019',
    'exp.polisys2019.role': 'Desenvolvedor Full Stack',
    'exp.polisys2019.desc': 'Sistema de gestão de reuniões para o BNDES.',
    'exp.polisys2017.dates': 'ago 2017 — dez 2018',
    'exp.polisys2017.role': 'Estagiário de Desenvolvimento',
    'exp.polisys2017.desc': 'Portal de transparência para a CGU e sistema de gestão de contas associadas para a Anatel,\n' +
      '                        com testes unitários e de integração.',
    'exp.tcu.dates': 'dez 2015 — ago 2017',
    'exp.tcu.role': 'Estagiário de Desenvolvimento Web',
    'exp.tcu.desc': 'Aplicações em Oracle APEX, SQL e PL/SQL: modelagem de dados, documentação e manutenção.',
    'skills.title': 'Skills',
    'skills.languages': 'Linguagens',
    'skills.backend': 'Backend',
    'skills.frontend': 'Frontend',
    'skills.data': 'Dados & infra',
    'skills.observability': 'Observabilidade & testes',
    'skills.ai': 'IA aplicada',
    'footer.lede': 'Vamos conversar?',
    'footer.shineTitle': 'Site da Shine Tecnologia',
    'meta.title': 'André Lucas — Engenheiro de Software',
    'aria.consoleClose': 'Fechar console',
    'aria.consoleInputLabel': 'Comando do console',
    'console.intro': 'Digite "help" para ver os comandos disponíveis.',
    'console.helpText': 'comandos: help, whoami, skills, projects, experience, contact, ls, theme, clear, exit',
    'console.themeToggled': 'tema alternado.',
    'console.notFoundPrefix': 'comando não encontrado: ',
    'console.notFoundSuffix': ' (tente "help")',
    'console.cmd.whoami': 'André Lucas, engenheiro de software sênior. Sistemas distribuídos e pagamentos, hoje no Mercado Livre.',
    'console.cmd.skills': 'Java, Kotlin, TypeScript, Spring, Kafka, PostgreSQL, AWS/GCP, Kubernetes, RAG, MCP.',
    'console.cmd.projects': 'orca-software-factory (+ plugin e delivery-lens), aegis4j, Cronos, Shine Tecnologia. Veja a seção \"Projetos\".',
    'console.cmd.experience': 'Mercado Livre → PicPay → TQI/PagSeguro → ... → TCU. Veja a seção "Experiência".',
    'console.cmd.contact': 'andrelrs.v@gmail.com, ou LinkedIn/GitHub no rodapé.',
    'console.cmd.sudo': 'Permissão negada. (relaxa, você não precisa de root nesse site)',
    'console.cmd.ls': 'sobre  projetos  experiencia  skills  contato',
    'console.cmd.pwd': '/home/andre/portfolio'
  },
  en: {
    'nav.sobre': 'About',
    'nav.projetos': 'Projects',
    'nav.experiencia': 'Experience',
    'nav.skills': 'Skills',
    'nav.contato': 'Contact',
    'aria.langToggle': 'Toggle language (EN/PT)',
    'aria.themeToggle': 'Toggle light/dark theme',
    'aria.consoleTrigger': 'Open console',
    'aria.consoleTitle': 'Console (or press `)',
    'aria.navToggle': 'Open menu',
    'hero.eyebrow': 'Distrito Federal, Brazil',
    'hero.role': 'Senior Software Engineer · distributed systems and payments',
    'hero.lede': 'I\'ve built payment systems since 2020: Pix, credit and subscriptions. Today I\'m at Mercado Livre. In my spare time, I maintain <a href=\"https://github.com/AndreLucasrs/aegis4j\"><code>aegis4j</code></a>, an AI agent library for the JVM.',
    'hero.emailBtn': 'Send email',
    'sobre.title': 'About',
    'sobre.p1': 'I started in 2015 as an intern at the <abbr title=\"Brazilian Federal Court of Accounts\">TCU</abbr>, then worked at consulting firms serving BNDES, CGU, Anatel, Sicoob and Sebrae. Since 2020 I\'ve worked in payments: Pix at TQI/PagSeguro, credit and auto-debit at PicPay and, today, subscriptions and the content catalog at Mercado Livre.',
    'sobre.p2': 'I hold a degree in Systems Analysis and Development from <a href=\"https://www.ifg.edu.br/formosa\" target=\"_blank\" rel=\"noopener\">Instituto Federal de Goiás (IFG)</a>, where I won the programming marathon twice with team Fullstack Overkill. I like event-driven architecture and resilience in financial systems. Lately I use Claude Code every day for documentation, reusable skills and end-to-end validation.',
    'projetos.title': 'Projects',
    'proj.orca.desc': 'The factory CLI that the Software Factory plugin runs. A card goes in, a draft PR comes out. Agents do each step inside <a href=\"https://github.com/stablyai/orca\" target=\"_blank\" rel=\"noopener\">Orca</a>, a script from the base branch decides if the code passes, and a model from another family reviews it. When the approver is unsure, the job stops and asks. Works with Claude, Codex, Cursor and other agents.',
    'proj.orcaPlugin.desc': 'An Orca plugin that puts the factory in the sidebar: lists jobs and their stages, opens the visual report, answers pending decisions and starts new jobs. Under the hood it runs the <a href=\"https://github.com/AndreLucasrs/orca-software-factory\">orca-software-factory</a> CLI.',
    'proj.lens.desc': 'An Orca plugin and CLI that show what was delivered between two git revisions: an HTML file that works offline plus Excalidraw sequence, flow and architecture diagrams. It puts the request next to the delivery, with a change map, risks, tests and per-file diff. The factory renders one at the end of every job.',
    'proj.aegis4j.desc': 'Java/Kotlin library for running AI agents in production on the JVM: guardrails, skills with progressive disclosure, RAG, an MCP client and model routing. Its own providers, no third-party AI framework.',
    'proj.cronos.desc': 'A project schedule app that uses all of aegis4j (guardrails, skills, RAG, routing and MCP), tested end to end.',
    'proj.shine.desc': 'Website for my personal tech brand, with a portfolio and technical blog.',
    'proj.linkOrcaDev': 'orca.dev →',
    'proj.linkOpenOrca': 'Open in Orca →',
    'proj.linkGithub': 'GitHub →',
    'proj.viewGithub': 'View on GitHub →',
    'experiencia.title': 'Experience',
    'exp.meli.dates': 'Dec 2022 — present',
    'exp.meli.role': 'Senior Software Engineer',
    'exp.meli.desc': 'At Mercado Pago, I worked on the recurring payments engine (Meli+, insurance), from design to production monitoring. Since Feb/2025, at Mercado Play, I build microservices for the content catalog.',
    'exp.picpay.dates': 'Aug 2021 — Dec 2022',
    'exp.picpay.role': 'Senior Software Engineer',
    'exp.picpay.desc': 'On the loans team, I integrated partners and expanded the offering after the GuiaBolso acquisition. I led the development and launch of auto-debit for loans and was promoted to senior.',
    'exp.tqi.dates': 'Sep 2020 — Aug 2021',
    'exp.tqi.role': 'Software Engineer',
    'exp.tqi.desc': 'I worked on the Pix launch and improved response times for transfer integrations. I also helped build the new event-driven version of payment split.',
    'exp.tit.dates': 'Jul 2020 — Aug 2020',
    'exp.tit.role': 'Java Developer',
    'exp.tit.desc': 'Features in Java and Angular, with unit tests.',
    'exp.mergit.dates': 'Sep 2019 — Jul 2020',
    'exp.mergit.role': 'Software Developer',
    'exp.mergit.desc': 'Full-stack development of "EmConta" (a service price comparator for micro-entrepreneurs) and\n' +
      '                        "Cash Flow" (cash management for small businesses).',
    'exp.mirante.dates': 'Jun 2019 — Sep 2019',
    'exp.mirante.role': 'Java Developer',
    'exp.mirante.desc': 'Sicoob systems in Java, with Apache Flex and EJB.',
    'exp.polisys2019.dates': 'Jan 2019 — May 2019',
    'exp.polisys2019.role': 'Full Stack Developer',
    'exp.polisys2019.desc': 'Meeting management system for BNDES.',
    'exp.polisys2017.dates': 'Aug 2017 — Dec 2018',
    'exp.polisys2017.role': 'Development Intern',
    'exp.polisys2017.desc': 'Transparency portal for CGU and an associated accounts management system for Anatel, with\n' +
      '                        unit and integration tests.',
    'exp.tcu.dates': 'Dec 2015 — Aug 2017',
    'exp.tcu.role': 'Web Development Intern',
    'exp.tcu.desc': 'Applications in Oracle APEX, SQL and PL/SQL: data modeling, documentation and maintenance.',
    'skills.title': 'Skills',
    'skills.languages': 'Languages',
    'skills.backend': 'Backend',
    'skills.frontend': 'Frontend',
    'skills.data': 'Data & infra',
    'skills.observability': 'Observability & testing',
    'skills.ai': 'Applied AI',
    'footer.lede': "Let's talk?",
    'footer.shineTitle': 'Shine Tecnologia website',
    'meta.title': 'André Lucas — Software Engineer',
    'aria.consoleClose': 'Close console',
    'aria.consoleInputLabel': 'Console command',
    'console.intro': 'Type "help" to see available commands.',
    'console.helpText': 'commands: help, whoami, skills, projects, experience, contact, ls, theme, clear, exit',
    'console.themeToggled': 'theme toggled.',
    'console.notFoundPrefix': 'command not found: ',
    'console.notFoundSuffix': ' (try "help")',
    'console.cmd.whoami': 'André Lucas, senior software engineer. Distributed systems and payments, currently at Mercado Livre.',
    'console.cmd.skills': 'Java, Kotlin, TypeScript, Spring, Kafka, PostgreSQL, AWS/GCP, Kubernetes, RAG, MCP.',
    'console.cmd.projects': 'orca-software-factory (+ plugin and delivery-lens), aegis4j, Cronos, Shine Tecnologia. See the \"Projects\" section.',
    'console.cmd.experience': 'Mercado Livre → PicPay → TQI/PagSeguro → ... → TCU. See the "Experience" section.',
    'console.cmd.contact': 'andrelrs.v@gmail.com, or LinkedIn/GitHub in the footer.',
    'console.cmd.sudo': "Permission denied. (relax, you don't need root on this site)",
    'console.cmd.ls': 'about  projects  experience  skills  contact',
    'console.cmd.pwd': '/home/andre/portfolio'
  }
}

function getCurrentLang () {
  return document.documentElement.getAttribute('lang') === 'en' ? 'en' : 'pt'
}

function applyLanguage (lang) {
  var dict = TRANSLATIONS[lang] || TRANSLATIONS.pt
  document.documentElement.lang = lang === 'en' ? 'en' : 'pt-br'

  document.querySelectorAll('[data-i18n]').forEach(function (el) {
    var key = el.getAttribute('data-i18n')
    if (dict[key] !== undefined) el.textContent = dict[key]
  })
  document.querySelectorAll('[data-i18n-html]').forEach(function (el) {
    var key = el.getAttribute('data-i18n-html')
    if (dict[key] !== undefined) el.innerHTML = dict[key]
  })
  document.querySelectorAll('[data-i18n-aria]').forEach(function (el) {
    var key = el.getAttribute('data-i18n-aria')
    if (dict[key] !== undefined) el.setAttribute('aria-label', dict[key])
  })
  document.querySelectorAll('[data-i18n-title]').forEach(function (el) {
    var key = el.getAttribute('data-i18n-title')
    if (dict[key] !== undefined) el.setAttribute('title', dict[key])
  })
  if (dict['meta.title']) document.title = dict['meta.title']
}

(function () {
  var root = document.documentElement
  var stored = localStorage.getItem('theme')
  if (stored) root.setAttribute('data-theme', stored)

  var storedLang = localStorage.getItem('lang')
  applyLanguage(storedLang === 'en' ? 'en' : 'pt')
})()

window.onload = function () {
  var themeToggle = document.getElementById('theme-toggle')
  var langToggle = document.getElementById('lang-toggle')
  var navToggle = document.getElementById('nav-toggle')
  var nav = document.getElementById('site-nav')
  var root = document.documentElement

  themeToggle.addEventListener('click', function () {
    var current = root.getAttribute('data-theme')
    var prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches
    var isDark = current === 'dark' || (!current && prefersDark)
    var next = isDark ? 'light' : 'dark'
    root.setAttribute('data-theme', next)
    localStorage.setItem('theme', next)
  })

  langToggle.addEventListener('click', function () {
    var current = root.getAttribute('lang') === 'en' ? 'en' : 'pt'
    var next = current === 'en' ? 'pt' : 'en'
    applyLanguage(next)
    localStorage.setItem('lang', next)
  })

  navToggle.addEventListener('click', function () {
    var open = nav.classList.toggle('open')
    navToggle.setAttribute('aria-expanded', open ? 'true' : 'false')
  })

  nav.querySelectorAll('a').forEach(function (link) {
    link.addEventListener('click', function () {
      nav.classList.remove('open')
      navToggle.setAttribute('aria-expanded', 'false')
    })
  })

  // Scroll reveal ---------------------------------------------------------

  var revealTargets = document.querySelectorAll('.reveal')
  if ('IntersectionObserver' in window && revealTargets.length) {
    var revealObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible')
          revealObserver.unobserve(entry.target)
        }
      })
    }, { threshold: 0.15, rootMargin: '0px 0px -60px 0px' })

    revealTargets.forEach(function (el) { revealObserver.observe(el) })
  } else {
    revealTargets.forEach(function (el) { el.classList.add('is-visible') })
  }

  // Experience timeline fill ------------------------------------------------

  var timelineWrap = document.querySelector('.timeline-wrap')
  var timelineFill = document.getElementById('timeline-fill')

  if (timelineWrap && timelineFill) {
    var ticking = false

    var updateTimeline = function () {
      ticking = false
      var rect = timelineWrap.getBoundingClientRect()
      var vh = window.innerHeight
      var start = vh * 0.85
      var end = vh * 0.35
      var span = rect.height + (start - end)
      var progress = span > 0 ? (start - rect.top) / span : 0
      progress = Math.max(0, Math.min(1, progress))
      timelineFill.style.height = (progress * 100) + '%'
    }

    var onScroll = function () {
      if (!ticking) {
        ticking = true
        window.requestAnimationFrame(updateTimeline)
      }
    }

    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    updateTimeline()
  }

  // Console easter egg ------------------------------------------------------

  var consoleTrigger = document.getElementById('console-trigger')
  var consolePanel = document.getElementById('console')
  var consoleClose = document.getElementById('console-close')
  var consoleOutput = document.getElementById('console-output')
  var consoleInput = document.getElementById('console-input')

  if (consolePanel && consoleOutput && consoleInput) {
    var printLine = function (text, cls) {
      var p = document.createElement('p')
      if (cls) p.className = cls
      p.textContent = text
      consoleOutput.appendChild(p)
      consoleOutput.scrollTop = consoleOutput.scrollHeight
    }

    var runCommand = function (raw) {
      var dict = TRANSLATIONS[getCurrentLang()]
      var cmd = raw.trim().toLowerCase()
      printLine('> ' + raw, 'cmd')
      if (!cmd) return
      if (cmd === 'help') {
        printLine(dict['console.helpText'])
        return
      }
      if (cmd === 'clear') { consoleOutput.innerHTML = ''; return }
      if (cmd === 'exit') { closeConsole(); return }
      if (cmd === 'theme') {
        themeToggle.click()
        printLine(dict['console.themeToggled'])
        return
      }
      var cmdKey = 'console.cmd.' + cmd
      if (dict[cmdKey] !== undefined) {
        printLine(dict[cmdKey])
        return
      }
      printLine(dict['console.notFoundPrefix'] + cmd + dict['console.notFoundSuffix'], 'err')
    }

    var openConsole = function () {
      consolePanel.hidden = false
      if (!consoleOutput.childElementCount) {
        printLine(TRANSLATIONS[getCurrentLang()]['console.intro'])
      }
      consoleInput.focus()
    }

    var closeConsole = function () {
      consolePanel.hidden = true
    }

    if (consoleTrigger) consoleTrigger.addEventListener('click', openConsole)
    if (consoleClose) consoleClose.addEventListener('click', closeConsole)

    consolePanel.addEventListener('click', function (e) {
      if (e.target === consolePanel) closeConsole()
    })

    document.addEventListener('keydown', function (e) {
      var tag = e.target && e.target.tagName
      var typing = tag === 'INPUT' || tag === 'TEXTAREA' || (e.target && e.target.isContentEditable)
      if (e.key === '`' && !typing) {
        e.preventDefault()
        if (consolePanel.hidden) openConsole()
        else closeConsole()
      }
      if (e.key === 'Escape' && !consolePanel.hidden) closeConsole()
    })

    consoleInput.addEventListener('keydown', function (e) {
      if (e.key === 'Enter') {
        var value = consoleInput.value
        consoleInput.value = ''
        runCommand(value)
      }
    })
  }
}
