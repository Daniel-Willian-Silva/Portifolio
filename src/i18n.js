// ============================================================================
// ARQUIVO DE TEXTOS E IDIOMAS DO PORTFÓLIO (7 IDIOMAS)
// Sempre que alterar algum texto, nome de faculdade, empresa, projeto ou
// resposta do chatbot, atualize primeiro em "ptBR" e depois nos demais idiomas.
// ============================================================================

// Idiomas disponíveis no seletor do menu superior e menu mobile
export const LANGUAGES = [
  { code: 'pt-BR', short: 'PT-BR', label: 'Português (Brasil)' },
  { code: 'pt-PT', short: 'PT-PT', label: 'Português (Portugal)' },
  { code: 'en', short: 'EN', label: 'English' },
  { code: 'es', short: 'ES', label: 'Español' },
  { code: 'it', short: 'IT', label: 'Italiano' },
  { code: 'de', short: 'DE', label: 'Deutsch' },
  { code: 'ru', short: 'RU', label: 'Русский' },
];

// Idioma principal: Português do Brasil (pt-BR)
const ptBR = {
  // Título exibido na aba do navegador quando o idioma está em PT-BR
  metaTitle: 'Daniel William — Desenvolvedor Full Stack',
  skipToContent: 'Ir para o conteúdo',
  // Nomes dos links no menu superior e botões de currículo/tema
  nav: {
    work: 'Projetos',
    about: 'Sobre',
    journey: 'Trajetória',
    certificates: 'Certificados',
    contact: 'Contato',
    resume: 'Currículo',
    viewResume: 'Visualizar currículo',
    downloadResume: 'Baixar currículo',
    themeLabel: 'Tema',
    themeOrange: 'Laranja',
    themeSilver: 'Prata',
    languageLabel: 'Idioma do portfólio',
  },
  loader: 'ORGANIZANDO IDEIAS E SOLUÇÕES',
  // Textos da capa principal (Hero), disponibilidade e título do experimento 3D
  hero: {
    topline: 'TECNOLOGIA, IA E AUTOMAÇÃO COM PROPÓSITO.',
    availability: 'ABERTO A ESTÁGIO E VAGAS JÚNIOR',
    role: 'DESENVOLVEDOR FULL STACK JÚNIOR',
    descriptionTop: 'Transformando ideias em soluções práticas',
    descriptionBottom: 'que geram impacto real.',
    enterWorkspace: 'Explorar espaço interativo',
    entering: 'Entrando…',
    letsTalk: 'Fale comigo',
    storyTrigger: 'Modo História',
    selectedPortfolio: 'PORTFÓLIO SELECIONADO',
    labHeader: 'DANIEL WILLIAM / EXPERIMENTO 001',
    labSubtitle: 'Curiosidade, código e evolução contínua.',
    labInteract: 'Interagir em 3D',
    labModes: { solid: 'Cromo', wire: 'Aramado', field: 'Partículas' },
    labExplode: 'Desmontar',
    labReassemble: 'Reconstruir',
    labHint: 'ARRASTE PARA GIRAR · SEGURE PARA DESMONTAR',
  },
  // Seção "Sobre mim": legenda da foto, parágrafos e cartões de resumo (objetivo, faculdade, projetos)
  about: {
    sectionLabel: 'SOBRE MIM',
    photoCaption: 'OLINDA, PERNAMBUCO · BRASIL',
    photoBadge: 'DEV FULL STACK JÚNIOR',
    photoAlt: 'Fotografia real de Daniel William em Olinda, Pernambuco',
    headingTop: 'Curiosidade para aprender.',
    headingMuted: 'Dedicação para construir.',
    paragraphs: [
      'Sou um profissional apaixonado por tecnologia, inovação e desenvolvimento de soluções digitais. Tenho interesse em desenvolvimento de software, inteligência artificial e automação.',
      'Gosto de transformar ideias em soluções práticas, resolver problemas e desenvolver projetos que possam gerar impacto positivo na vida das pessoas e nas empresas.',
      'Sou curioso, criativo, dedicado e tenho facilidade para aprender novas tecnologias. Gosto de desafios, de explorar novas possibilidades e de evoluir constantemente, tanto profissionalmente quanto pessoalmente.',
      'Minha trajetória é marcada pela busca contínua por conhecimento, desenvolvimento de projetos próprios e aprimoramento das minhas habilidades técnicas.',
    ],
    journeyLink: 'Conhecer formação e experiência',
    // Cartões de destaque logo abaixo de "Sobre mim" (altere ano, faculdade ou quantidade de projetos aqui)
    stats: [
      {
        tag: 'OBJETIVO PROFISSIONAL',
        value: 'Full Stack',
        symbol: 'Jr.',
        label: 'Estágio em Desenvolvimento de Software e vagas Júnior',
      },
      {
        tag: 'FORMAÇÃO EM ANDAMENTO',
        value: '2028',
        symbol: '·',
        label: 'Sistemas de Informação — UNINASSAU (Dez/2028)',
      },
      {
        tag: 'PORTFÓLIO PRÁTICO',
        value: '6',
        symbol: '+',
        label: 'Projetos em Web, Python, IA e Automação',
      },
    ],
    ticker: [
      'DESENVOLVIMENTO FULL STACK',
      'INTELIGÊNCIA ARTIFICIAL',
      'AUTOMAÇÃO COM N8N & DOCKER',
      'PYTHON & ANÁLISE DE DADOS',
    ],
  },
  // Seção da escultura 3D animada durante a rolagem da página
  experiment: {
    topline: 'PENSAMENTO EM MOVIMENTO',
    scrollCue: 'ROLE PARA TRANSFORMAR ↓',
    nextLink: 'Ver projetos desenvolvidos',
    chapters: [
      {
        label: '01 / CURIOSIDADE',
        title: 'Entender o',
        accent: 'problema.',
        copy: 'Cada solução começa com escuta ativa, análise clara e vontade de aprender.',
      },
      {
        label: '02 / PRÁTICA',
        title: 'Construir com',
        accent: 'clareza.',
        copy: 'Código bem estruturado, automação inteligente e foco em usabilidade real.',
      },
      {
        label: '03 / IMPACTO',
        title: 'Gerar valor',
        accent: 'real.',
        copy: 'Tecnologia aplicada para facilitar rotinas, apoiar a educação e impulsionar negócios.',
      },
    ],
    steps: ['CURIOSIDADE', 'PRÁTICA', 'IMPACTO'],
  },
  // Seção de Projetos, abas interativas e textos/perguntas do Chatbot WhatsApp
  projects: {
    sectionLabel: 'PROJETOS DESENVOLVIDOS',
    heading: 'Ideias que viram ',
    headingAccent: 'soluções.',
    subheading: 'Projetos práticos que unem desenvolvimento web, Python, IA e automação.',
    caseStudy: 'Detalhes',
    githubLabel: 'Ver no GitHub',
    allRepos: 'Explorar repositórios no GitHub',
    moreLabel: 'FORMAÇÃO E PRÁTICA CONTÍNUA',
    worldsTop: 'ESPAÇO INTERATIVO',
    worldsSub: 'EXPERIÊNCIA INTERATIVA DOS PROJETOS',
    worldsBottom: 'EXPLORANDO',
    worldsViewDetails: 'Ver detalhes do projeto',
    // Textos, perguntas rápidas e respostas do Chatbot WhatsApp (os links reais dos botões vêm de src/data.js -> profile)
    whatsappBot: {
      panelTitleTop: 'Atendimento',
      panelTitleAccent: 'direto.',
      panelDesc:
        'Converse com o assistente no WhatsApp para conhecer os diferenciais de Daniel William, receber o currículo em PDF ou acessar os canais de contato.',
      quickLabel: 'PERGUNTAS RÁPIDAS',
      headerTitle: 'Daniel William · Assistente',
      statusOnline: 'online agora',
      welcome:
        'Olá! Sou o assistente de Daniel William. Escolha uma das perguntas abaixo ou envie uma mensagem para saber mais.',
      placeholder: 'Digite sua mensagem...',
      sendLabel: 'Enviar mensagem',
      resetLabel: 'Limpar conversa',
      viewResumeBtn: 'Visualizar currículo (PDF)',
      downloadResumeBtn: 'Baixar Curriculo_Daniel_William.pdf', // Atualize se mudar o nome do arquivo PDF
      prompts: [
        {
          id: 'why',
          question: 'Por que escolher Daniel William?',
          answer:
            'Daniel William une curiosidade técnica, dedicação e aprendizado rápido. Ele possui base sólida em Desenvolvimento Full Stack (HTML, CSS, JavaScript, Angular, Node.js, Python, Java, Kotlin, SQL e MySQL), além de ferramentas modernas como Docker, n8n, Power BI e API do Google Maps. Na UPinfor, desenvolveu comunicação clara, empatia e didática ensinando pessoas de diferentes idades — qualidades que leva para resolver problemas reais com código limpo e foco em impacto.',
        },
        {
          id: 'resume',
          question: 'Quero que me envie o currículo do dono do portfólio.',
          answer:
            'Com certeza! Aqui está o currículo oficial de Daniel William em PDF. Você pode visualizá-lo agora mesmo ou fazer o download direto pelos botões abaixo:',
          type: 'resume',
        },
        {
          id: 'contact',
          question: 'Por onde eu posso conversar com o dono do portfólio?',
          // Se mudar seu telefone ou e-mail em src/data.js, atualize também o texto abaixo
          answer:
            'Você pode falar diretamente com Daniel William pelo WhatsApp (+55 81 99400-4936), enviar um e-mail para danielwilliandasilva@gmail.com ou conectar-se pelo LinkedIn e GitHub através dos links abaixo:',
          type: 'contact',
        },
      ],
      fallbackAnswer:
        'Posso ajudar com os diferenciais profissionais de Daniel William, enviar o currículo oficial em PDF ou compartilhar os canais diretos de contato. Selecione uma das opções ao lado para receber a resposta imediata.',
    },
    // Descrições e detalhes individuais dos 6 projetos (as chaves devem bater com os "id" de src/data.js -> projects)
    items: {
      humanizy: {
        category: 'GEOLOCALIZAÇÃO · WEB',
        title: 'Facilitando o acesso à saúde.',
        fullName: 'Humanizy Med — Localizador de Estabelecimentos de Saúde',
        description:
          'Solução desenvolvida para facilitar a localização de estabelecimentos de saúde próximos, permitindo encontrar farmácias e hospitais por meio da API do Google Maps.',
        challenge:
          'Tornar rápida e intuitiva a busca por farmácias e hospitais próximos em momentos em que o usuário precisa de atendimento ágil.',
        approach:
          'Integração com a API do Google Maps para mapeamento, filtragem de estabelecimentos de saúde e exibição clara de rotas e pontos de atendimento.',
        outcome:
          'Aplicação prática focada em utilidade pública e experiência direta para localizar serviços essenciais de saúde.',
        metrics: [
          { value: 'Maps API', label: 'tecnologia principal' },
          { value: 'Saúde', label: 'farmácias e hospitais' },
          { value: 'Web', label: 'acesso rápido' },
        ],
      },
      notecore: {
        category: 'PLATAFORMA WEB · ORGANIZAÇÃO',
        title: 'Documentos organizados em blocos.',
        fullName: 'Note Core — Gerenciamento Empresarial em Blocos',
        description:
          'Plataforma web voltada à organização e ao gerenciamento de documentos e arquivos empresariais por meio de blocos organizados.',
        challenge:
          'Reduzir a desorganização de arquivos e documentos corporativos dispersos em múltiplas pastas e ferramentas.',
        approach:
          'Estruturação de uma plataforma web baseada em blocos modulares para categorizar, armazenar e consultar documentos empresariais.',
        outcome:
          'Maior clareza no armazenamento e agilidade na localização de informações operacionais e administrativas.',
        metrics: [
          { value: 'Blocos', label: 'arquitetura visual' },
          { value: 'Web', label: 'plataforma centralizada' },
          { value: 'Gestão', label: 'documentos e arquivos' },
        ],
      },
      alfabetiza: {
        category: 'EDUCAÇÃO · INTELIGÊNCIA ARTIFICIAL',
        title: 'Tecnologia que apoia a aprendizagem.',
        fullName: 'Alfabetiza IA — Apoio Educacional Hospitalar',
        description:
          'Plataforma educacional desenvolvida com a proposta de apoiar a aprendizagem e a alfabetização de crianças que se encontram em situações de hospitalização.',
        challenge:
          'Oferecer continuidade educacional acolhedora e adaptada para crianças em período de internação hospitalar.',
        approach:
          'Combinação de interface acessível e recursos de apoio com inteligência artificial voltados à alfabetização e ao estímulo cognitivo.',
        outcome:
          'Projeto de alto impacto social que une tecnologia, didática e empatia para apoiar o processo de aprendizagem.',
        metrics: [
          { value: 'Educação', label: 'alfabetização infantil' },
          { value: 'IA', label: 'apoio pedagógico' },
          { value: 'Social', label: 'impacto humano' },
        ],
      },
      'whatsapp-bot': {
        category: 'AUTOMAÇÃO · N8N & DOCKER',
        title: 'Atendimento automatizado no WhatsApp.',
        fullName: 'Chatbot para WhatsApp — Automação Conversacional',
        description:
          'Projeto de automação conversacional integrado ao WhatsApp, utilizando n8n e Docker para automatizar interações e facilitar a comunicação.',
        challenge:
          'Responder solicitações recorrentes com agilidade e manter fluxos de comunicação organizados sem depender apenas de atendimento manual.',
        approach:
          'Orquestração de fluxos automatizados no n8n executando em containers Docker, conectados à mensageria do WhatsApp.',
        outcome:
          'Automação escalável e replicável capaz de agilizar respostas, triagens e comunicações do dia a dia.',
        metrics: [
          { value: 'n8n', label: 'fluxos de automação' },
          { value: 'Docker', label: 'ambiente em container' },
          { value: 'WhatsApp', label: 'canal integrado' },
        ],
      },
      'air-quality': {
        category: 'PYTHON · DADOS AMBIENTAIS',
        title: 'Dados ambientais compreensíveis.',
        fullName: 'Análise da Qualidade do Ar',
        description:
          'Sistema desenvolvido em Python para trabalhar com indicadores de qualidade do ar, permitindo analisar informações e compreender dados ambientais.',
        challenge:
          'Transformar leituras e indicadores ambientais brutos em informações claras e interpretáveis.',
        approach:
          'Processamento e organização de indicadores de qualidade do ar em Python para facilitar a leitura e análise dos dados.',
        outcome:
          'Base estruturada para acompanhar métricas ambientais e apoiar conclusões sobre a qualidade do ar.',
        metrics: [
          { value: 'Python', label: 'tecnologia principal' },
          { value: 'Dados', label: 'indicadores ambientais' },
          { value: 'Análise', label: 'leitura estruturada' },
        ],
      },
      'price-analysis': {
        category: 'PYTHON · ANÁLISE DE PREÇOS',
        title: 'Precisão em cálculos e valores.',
        fullName: 'Sistema de Análise de Preços',
        description:
          'Sistema desenvolvido em Python para realizar cálculos, organizar informações e auxiliar na análise de preços.',
        challenge:
          'Agilizar comparações, cálculos e organização de tabelas de preços com menos margem para erro manual.',
        approach:
          'Lógica automatizada em Python para entrada de valores, cálculos estruturados e organização de informações de preços.',
        outcome:
          'Ferramenta prática que apoia decisões e traz mais velocidade e clareza na análise de custos e valores.',
        metrics: [
          { value: 'Python', label: 'tecnologia principal' },
          { value: 'Cálculos', label: 'processamento ágil' },
          { value: 'Clareza', label: 'organização de preços' },
        ],
      },
    },
  },
  // Seção "Formação & Experiência": altere empresa (UPinfor), atividades e faculdade (UNINASSAU) aqui
  journey: {
    sectionLabel: 'FORMAÇÃO & EXPERIÊNCIA',
    headingTop: 'Sempre aprendendo.',
    headingMuted: 'Sempre evoluindo.',
    copy: 'Formação acadêmica em Sistemas de Informação e experiência prática unindo tecnologia e didática.',
    viewResume: 'Visualizar currículo em PDF',
    downloadResume: 'Baixar currículo (PDF)',
    experienceTag: 'EXPERIÊNCIA PROFISSIONAL',
    experienceTitle: 'Auxiliar de Informática',
    experienceOrg: 'UPinfor',
    experiencePoints: [
      'Ensino de informática para pessoas de diferentes idades, incluindo idosos.',
      'Acompanhamento e auxílio aos alunos durante as atividades.',
      'Ensino e utilização de ferramentas Microsoft Office.',
      'Desenvolvimento de habilidades de comunicação e didática.',
      'Apoio aos alunos na aprendizagem e utilização de recursos tecnológicos.',
    ],
    educationTag: 'FORMAÇÃO ACADÊMICA',
    educationDate: 'CURSANDO · PREVISÃO DEZ/2028',
    educationTitle: 'Sistemas de Informação',
    educationOrg: 'UNINASSAU — Centro Universitário',
    educationDesc:
      'Formação universitária voltada à engenharia de software, banco de dados, lógica de programação, arquitetura de sistemas e soluções digitais.',
  },
  // Seção "Conhecimentos & Competências": stacks técnicas, Pacote Office, soft skills e idiomas falados
  skills: {
    sectionLabel: 'CONHECIMENTOS & COMPETÊNCIAS',
    headingTop: 'Base técnica sólida.',
    headingMuted: 'Visão multidisciplinar.',
    copy: 'Tecnologias web, linguagens de programação, dados, automação, idiomas e competências humanas.',
    groups: [
      {
        number: '01',
        name: 'Desenvolvimento Web',
        subtitle: 'INTERFACES E BACK-END',
        items: ['HTML', 'CSS', 'JavaScript', 'Angular', 'Node.js'],
      },
      {
        number: '02',
        name: 'Linguagens & Dados',
        subtitle: 'PROGRAMAÇÃO E BANCO DE DADOS',
        items: ['Python', 'Java', 'Kotlin', 'SQL', 'MySQL'],
      },
      {
        number: '03',
        name: 'Ferramentas & Análise',
        subtitle: 'AUTOMAÇÃO, INFRA E PRODUTIVIDADE',
        items: ['Git & GitHub', 'Linux', 'Docker', 'n8n', 'Google Maps API', 'Power BI', 'Pacote Office'],
      },
    ],
    competenciesTitle: 'Competências profissionais',
    competencies: [
      'Criatividade',
      'Curiosidade',
      'Facilidade de aprendizagem',
      'Resolução de problemas',
      'Comunicação',
      'Didática',
      'Responsabilidade',
      'Proatividade',
      'Organização',
      'Empatia',
      'Comprometimento',
    ],
    languagesTitle: 'Idiomas',
    spokenLanguages: [
      { name: 'Português', level: 'Nativo' },
      { name: 'Inglês', level: 'Básico' },
      { name: 'Espanhol', level: 'Básico' },
    ],
    officeTitle: 'Produtividade Microsoft Office',
    officeItems: ['Power BI', 'Microsoft Excel', 'Microsoft Word', 'Microsoft PowerPoint'],
  },
  // Rótulos e datas traduzidas da seção de Certificados (os certificados ficam em src/data.js -> certificates)
  certificates: {
    sectionLabel: 'CURSOS E CERTIFICADOS',
    headingTop: 'Qualificações ',
    headingAccent: 'registradas.',
    copy: 'Ordenados do mais recente para o mais antigo, agrupados por área de conhecimento.',
    categories: {
      all: 'Todos',
      events: 'Eventos e outras formações',
      programming: 'Programação e desenvolvimento',
      ai: 'Inteligência artificial',
      data: 'Análise de dados e Power BI',
      tech: 'Tecnologia e informática',
      languages: 'Idiomas',
    },
    // Sempre que adicionar uma nova data (dateKey) em src/data.js, cadastre o texto correspondente aqui
    dates: {
      nov2026: 'Novembro de 2026',
      may2026: 'Maio de 2026',
      may2025: 'Maio de 2025',
      apr2025: 'Abril de 2025',
      jun2023: 'Junho de 2023',
    },
    workload: 'Carga horária',
    completedAt: 'Conclusão',
    linkedUpinfor: 'Associado à formação e atuação na UPinfor',
    openPreview: 'Ampliar certificado',
    openFull: 'Abrir documento completo',
    pendingFile: 'Documento original aguardando envio (dados verificados no currículo)',
    closeModal: 'Fechar visualização',
  },
  // Seção final de Contato, localização, fuso horário e card de currículo no rodapé
  contact: {
    sectionLabel: 'CONTATO & REDES',
    availability: 'DISPONÍVEL PARA ESTÁGIO E OPORTUNIDADES JÚNIOR',
    headingTop: 'Vamos construir',
    headingAccent: 'juntos?',
    emailPrompt: 'ENVIE UM E-MAIL OU CHAME NAS REDES.',
    copyEmail: 'Copiar endereço de e-mail',
    copied: 'E-mail copiado para a área de transferência.',
    copyFallback: 'Copie o endereço: ',
    locationLine: 'OLINDA, PERNAMBUCO, BRASIL',
    timezoneNote: 'HORÁRIO DE RECIFE (BRT)',
    whatsappTag: 'CONVERSA DIRETA',
    whatsappTitle: 'Chamar no WhatsApp',
    backToTop: 'Voltar ao topo',
    footerNote: 'DESENVOLVIDO COM DEDICAÇÃO · DADOS E DOCUMENTOS AUTÊNTICOS.',
    resumeCardTitle: 'Currículo profissional',
    resumeCardSub: 'Curriculo_Daniel_William.pdf · Visualização e download',
    viewResume: 'Visualizar PDF',
    downloadResume: 'Baixar PDF',
  },
  // Textos da janela modal de visualização do currículo em PDF
  resumeModal: {
    kicker: 'DOCUMENTO PROFISSIONAL',
    title: 'Currículo de Daniel William',
    subtitle: 'Desenvolvedor Full Stack Júnior · Olinda, PE, Brasil',
    download: 'Baixar Curriculo_Daniel_William.pdf',
    openNewTab: 'Abrir PDF em nova guia',
    noPrintNote: 'Disponível exclusivamente para visualização e download.',
    close: 'Fechar currículo',
  },
  // Textos da apresentação interativa (Modo História)
  story: {
    header: 'DW / TRAJETÓRIA DE DANIEL WILLIAM',
    sub: 'APRESENTAÇÃO INTERATIVA',
    originTitle: 'Curiosidade em ação.',
    originCopy:
      'De Olinda, Pernambuco, para o desenvolvimento de software, inteligência artificial e automação.',
    choiceTitle: 'Escolha seu caminho.',
    choiceCopy: 'Explore os projetos de tecnologia aplicada ou a jornada de automação e dados.',
    path1Label: '01 / IMPACTO & WEB',
    path1Title: 'Soluções Web & IA',
    path1Sub: 'Humanizy Med → Note Core → Alfabetiza IA',
    path2Label: '02 / AUTOMAÇÃO & PYTHON',
    path2Title: 'Automação & Dados',
    path2Sub: 'Chatbot WhatsApp → Qualidade do Ar → Preços',
    finaleTitle: 'Vamos conversar?',
    finaleCopy: 'Aberto a oportunidades de Estágio e Desenvolvedor Full Stack Júnior.',
    contactBtn: 'Ir para contato',
    githubBtn: 'Explorar GitHub',
    replayBtn: 'Reiniciar',
  },
};

// Tradução: Português de Portugal (pt-PT) — herda os textos de ptBR e adapta termos específicos
const ptPT = {
  ...ptBR,
  metaTitle: 'Daniel William — Programador Full Stack',
  nav: {
    ...ptBR.nav,
    contact: 'Contacto',
    languageLabel: 'Idioma do portefólio',
  },
  hero: {
    ...ptBR.hero,
    availability: 'DISPONÍVEL PARA ESTÁGIO E VAGAS JÚNIOR',
    role: 'PROGRAMADOR FULL STACK JÚNIOR',
    selectedPortfolio: 'PORTEFÓLIO SELECIONADO',
    storyTrigger: 'Modo História',
  },
  about: {
    ...ptBR.about,
    photoAlt: 'Fotografia real de Daniel William em Olinda, Pernambuco',
    stats: [
      {
        tag: 'OBJETIVO PROFISSIONAL',
        value: 'Full Stack',
        symbol: 'Jr.',
        label: 'Estágio em Desenvolvimento de Software e oportunidades Júnior',
      },
      {
        tag: 'FORMAÇÃO EM CURSO',
        value: '2028',
        symbol: '·',
        label: 'Sistemas de Informação — UNINASSAU (Dez/2028)',
      },
      {
        tag: 'PORTEFÓLIO PRÁTICO',
        value: '6',
        symbol: '+',
        label: 'Projetos em Web, Python, IA e Automação',
      },
    ],
  },
  projects: {
    ...ptBR.projects,
    worldsViewDetails: 'Ver detalhes do projeto',
  },
  contact: {
    ...ptBR.contact,
    sectionLabel: 'CONTACTO & REDES',
    copyEmail: 'Copiar endereço de e-mail',
    copied: 'E-mail copiado para a área de transferência.',
    footerNote: 'DESENVOLVIDO COM DEDICAÇÃO · DADOS E DOCUMENTOS AUTÊNTICOS.',
  },
  story: {
    ...ptBR.story,
    contactBtn: 'Ir para contacto',
  },
};

// Tradução: Inglês (en) — usada também como base padrão para outros idiomas internacionais
const en = {
  metaTitle: 'Daniel William — Full Stack Developer',
  skipToContent: 'Skip to content',
  nav: {
    work: 'Projects',
    about: 'About',
    journey: 'Journey',
    certificates: 'Certificates',
    contact: 'Contact',
    resume: 'Résumé',
    viewResume: 'View résumé',
    downloadResume: 'Download résumé',
    themeLabel: 'Theme',
    themeOrange: 'Orange',
    themeSilver: 'Silver',
    languageLabel: 'Portfolio language',
  },
  loader: 'ASSEMBLING IDEAS & SOLUTIONS',
  hero: {
    topline: 'TECHNOLOGY, AI & PURPOSEFUL AUTOMATION.',
    availability: 'OPEN TO INTERNSHIP & JUNIOR ROLES',
    role: 'JUNIOR FULL STACK DEVELOPER',
    descriptionTop: 'Turning ideas into practical solutions',
    descriptionBottom: 'that create meaningful impact.',
    enterWorkspace: 'Enter interactive workspace',
    entering: 'Entering…',
    letsTalk: 'Let’s talk',
    storyTrigger: 'Story Mode',
    selectedPortfolio: 'SELECTED PORTFOLIO',
    labHeader: 'DANIEL WILLIAM / EXPERIMENT 001',
    labSubtitle: 'Curiosity, code, and continuous growth.',
    labInteract: 'Interact in 3D',
    labModes: { solid: 'Chrome', wire: 'Wireframe', field: 'Particles' },
    labExplode: 'Disassemble',
    labReassemble: 'Reassemble',
    labHint: 'DRAG TO ROTATE · HOLD TO DISASSEMBLE',
  },
  about: {
    sectionLabel: 'ABOUT ME',
    photoCaption: 'OLINDA, PERNAMBUCO · BRAZIL',
    photoBadge: 'JUNIOR FULL STACK DEV',
    photoAlt: 'Real photograph of Daniel William in Olinda, Pernambuco',
    headingTop: 'Curiosity to learn.',
    headingMuted: 'Dedication to build.',
    paragraphs: [
      'I am a professional passionate about technology, innovation, and building digital solutions. My main interests are software development, artificial intelligence, and automation.',
      'I enjoy turning ideas into practical solutions, solving problems, and building projects that generate positive impact in people’s lives and in businesses.',
      'I am curious, creative, dedicated, and quick to learn new technologies. I thrive on challenges, exploring new possibilities, and evolving continuously both professionally and personally.',
      'My journey is defined by a continuous search for knowledge, building independent projects, and sharpening my technical skills.',
    ],
    journeyLink: 'Explore education & experience',
    stats: [
      {
        tag: 'CAREER GOAL',
        value: 'Full Stack',
        symbol: 'Jr.',
        label: 'Software Development Internship & Junior Full Stack roles',
      },
      {
        tag: 'ACADEMIC DEGREE',
        value: '2028',
        symbol: '·',
        label: 'Information Systems — UNINASSAU (Expected Dec 2028)',
      },
      {
        tag: 'HANDS-ON PORTFOLIO',
        value: '6',
        symbol: '+',
        label: 'Projects in Web, Python, AI & Automation',
      },
    ],
    ticker: [
      'FULL STACK DEVELOPMENT',
      'ARTIFICIAL INTELLIGENCE',
      'N8N & DOCKER AUTOMATION',
      'PYTHON & DATA ANALYSIS',
    ],
  },
  experiment: {
    topline: 'THOUGHTS IN MOTION',
    scrollCue: 'SCROLL TO TRANSFORM ↓',
    nextLink: 'See developed projects',
    chapters: [
      {
        label: '01 / CURIOSITY',
        title: 'Understand the',
        accent: 'problem.',
        copy: 'Every solution begins with careful listening, clear analysis, and eagerness to learn.',
      },
      {
        label: '02 / PRACTICE',
        title: 'Build with',
        accent: 'clarity.',
        copy: 'Well-structured code, thoughtful automation, and real-world usability.',
      },
      {
        label: '03 / IMPACT',
        title: 'Deliver real',
        accent: 'value.',
        copy: 'Applied technology to simplify routines, support education, and empower businesses.',
      },
    ],
    steps: ['CURIOSITY', 'PRACTICE', 'IMPACT'],
  },
  projects: {
    sectionLabel: 'DEVELOPED PROJECTS',
    heading: 'Ideas into ',
    headingAccent: 'solutions.',
    subheading: 'Practical projects across web development, Python, AI, and automation.',
    caseStudy: 'Details',
    githubLabel: 'View on GitHub',
    allRepos: 'Explore repositories on GitHub',
    moreLabel: 'CONTINUOUS PRACTICE & LEARNING',
    worldsTop: 'INTERACTIVE WORKSPACE',
    worldsSub: 'INTERACTIVE PROJECT EXPERIENCE',
    worldsBottom: 'EXPLORING',
    worldsViewDetails: 'View project details',
    whatsappBot: {
      panelTitleTop: 'Direct',
      panelTitleAccent: 'conversation.',
      panelDesc:
        'Ask the WhatsApp assistant why Daniel William stands out, request his PDF résumé, or get direct contact channels.',
      quickLabel: 'QUICK QUESTIONS',
      headerTitle: 'Daniel William · Assistant',
      statusOnline: 'online now',
      welcome:
        'Hi! I am Daniel William’s assistant. Pick one of the quick questions below or type a message to learn more.',
      placeholder: 'Type your message...',
      sendLabel: 'Send message',
      resetLabel: 'Clear chat',
      viewResumeBtn: 'View résumé (PDF)',
      downloadResumeBtn: 'Download Curriculo_Daniel_William.pdf',
      prompts: [
        {
          id: 'why',
          question: 'Why choose Daniel William?',
          answer:
            'Daniel William combines technical curiosity, strong work ethic, and fast learning. He works across the Full Stack (HTML, CSS, JavaScript, Angular, Node.js, Python, Java, Kotlin, SQL, MySQL) along with Docker, n8n, Power BI, and Google Maps API. At UPinfor, teaching technology to learners of all ages sharpened his communication, empathy, and clarity—strengths he brings to every software project.',
        },
        {
          id: 'resume',
          question: 'Please send me the portfolio owner’s résumé.',
          answer:
            'Of course! Here is Daniel William’s official PDF résumé. You can view it right here or download a copy using the buttons below:',
          type: 'resume',
        },
        {
          id: 'contact',
          question: 'Where can I talk to the portfolio owner?',
          answer:
            'You can reach Daniel William directly on WhatsApp (+55 81 99400-4936), email him at danielwilliandasilva@gmail.com, or connect via LinkedIn and GitHub below:',
          type: 'contact',
        },
      ],
      fallbackAnswer:
        'I can share why Daniel William is a great fit, send his official PDF résumé, or share his direct contact channels. Pick any of the quick questions to get an instant answer.',
    },
    items: {
      humanizy: {
        category: 'GEOLOCATION · WEB',
        title: 'Making healthcare easier to find.',
        fullName: 'Humanizy Med — Nearby Healthcare Locator',
        description:
          'Solution built to help users locate nearby healthcare facilities, making it easy to find pharmacies and hospitals via the Google Maps API.',
        challenge:
          'Provide fast, intuitive lookup for nearby pharmacies and hospitals when people need prompt assistance.',
        approach:
          'Integration with Google Maps API for mapping, healthcare facility filtering, and clear display of nearby locations.',
        outcome:
          'Practical public-utility web application focused on direct usability to locate essential health services.',
        metrics: [
          { value: 'Maps API', label: 'core technology' },
          { value: 'Health', label: 'pharmacies & hospitals' },
          { value: 'Web', label: 'fast access' },
        ],
      },
      notecore: {
        category: 'WEB PLATFORM · ORGANIZATION',
        title: 'Documents organized in blocks.',
        fullName: 'Note Core — Block-Based Business Document Management',
        description:
          'Web platform designed to organize and manage corporate documents and files through structured blocks.',
        challenge:
          'Reduce clutter from business files and documents scattered across folders and disconnected tools.',
        approach:
          'Modular block-based web interface to categorize, store, and retrieve corporate information efficiently.',
        outcome:
          'Clearer information architecture and faster day-to-day document management for teams.',
        metrics: [
          { value: 'Blocks', label: 'modular structure' },
          { value: 'Web', label: 'centralized platform' },
          { value: 'Workflow', label: 'files & documents' },
        ],
      },
      alfabetiza: {
        category: 'EDUCATION · ARTIFICIAL INTELLIGENCE',
        title: 'Technology supporting literacy.',
        fullName: 'Alfabetiza IA — Educational Support for Hospitalized Children',
        description:
          'Educational platform created to support learning and literacy for children undergoing hospitalization.',
        challenge:
          'Provide gentle, accessible educational continuity tailored for children during hospital stays.',
        approach:
          'Combining an accessible interface with AI-supported educational tools focused on literacy and learning.',
        outcome:
          'Social-impact project uniting technology, teaching clarity, and empathy to support children’s education.',
        metrics: [
          { value: 'Education', label: 'children’s literacy' },
          { value: 'AI', label: 'learning support' },
          { value: 'Impact', label: 'hospital care' },
        ],
      },
      'whatsapp-bot': {
        category: 'AUTOMATION · N8N & DOCKER',
        title: 'Automated messaging on WhatsApp.',
        fullName: 'WhatsApp Chatbot — Conversational Automation',
        description:
          'Conversational automation project integrated with WhatsApp using n8n and Docker to automate interactions and streamline communication.',
        challenge:
          'Respond promptly to recurring requests and keep communication workflows structured without relying solely on manual replies.',
        approach:
          'Workflow orchestration in n8n running inside Docker containers connected to WhatsApp messaging.',
        outcome:
          'Scalable, reproducible automation setup that accelerates daily communication and triage.',
        metrics: [
          { value: 'n8n', label: 'workflow orchestration' },
          { value: 'Docker', label: 'containerized stack' },
          { value: 'WhatsApp', label: 'integrated channel' },
        ],
      },
      'air-quality': {
        category: 'PYTHON · ENVIRONMENTAL DATA',
        title: 'Making environmental data clear.',
        fullName: 'Air Quality Analysis',
        description:
          'Python system designed to process air quality indicators, enabling analysis and clearer understanding of environmental data.',
        challenge:
          'Turn raw environmental readings and indicators into structured, readable insights.',
        approach:
          'Processing and organizing air quality metrics in Python for straightforward inspection and analysis.',
        outcome:
          'Structured foundation for monitoring environmental indicators and interpreting air quality data.',
        metrics: [
          { value: 'Python', label: 'core language' },
          { value: 'Metrics', label: 'environmental data' },
          { value: 'Analysis', label: 'structured output' },
        ],
      },
      'price-analysis': {
        category: 'PYTHON · PRICE ANALYSIS',
        title: 'Accuracy in calculations and pricing.',
        fullName: 'Price Analysis System',
        description:
          'Python system developed to perform calculations, organize information, and support price analysis.',
        challenge:
          'Speed up pricing calculations, comparisons, and data organization while reducing manual errors.',
        approach:
          'Automated Python logic for structured calculations, sorting, and clear organization of pricing data.',
        outcome:
          'Practical tool delivering speed and clarity for cost evaluation and price comparisons.',
        metrics: [
          { value: 'Python', label: 'core language' },
          { value: 'Calc', label: 'automated math' },
          { value: 'Clarity', label: 'price organization' },
        ],
      },
    },
  },
  journey: {
    sectionLabel: 'EDUCATION & EXPERIENCE',
    headingTop: 'Always learning.',
    headingMuted: 'Always growing.',
    copy: 'Academic training in Information Systems paired with practical teaching and technical support experience.',
    viewResume: 'View PDF résumé',
    downloadResume: 'Download résumé (PDF)',
    experienceTag: 'WORK EXPERIENCE',
    experienceTitle: 'IT Teaching Assistant',
    experienceOrg: 'UPinfor',
    experiencePoints: [
      'Teaching computer skills to students of different ages, including senior citizens.',
      'Guiding and assisting students throughout practical classroom activities.',
      'Teaching and applying Microsoft Office productivity tools.',
      'Developing strong communication and instructional skills.',
      'Supporting learners in adopting and using everyday technology.',
    ],
    educationTag: 'ACADEMIC EDUCATION',
    educationDate: 'IN PROGRESS · EXPECTED DEC 2028',
    educationTitle: 'Information Systems',
    educationOrg: 'UNINASSAU — Centro Universitário',
    educationDesc:
      'Undergraduate degree focused on software engineering, databases, programming logic, system architecture, and digital solutions.',
  },
  skills: {
    sectionLabel: 'TECHNICAL SKILLS & COMPETENCIES',
    headingTop: 'Solid foundation.',
    headingMuted: 'Broad perspective.',
    copy: 'Web development, programming languages, databases, automation, spoken languages, and soft skills.',
    groups: [
      {
        number: '01',
        name: 'Web Development',
        subtitle: 'INTERFACES & BACK-END',
        items: ['HTML', 'CSS', 'JavaScript', 'Angular', 'Node.js'],
      },
      {
        number: '02',
        name: 'Languages & Databases',
        subtitle: 'PROGRAMMING & DATA',
        items: ['Python', 'Java', 'Kotlin', 'SQL', 'MySQL'],
      },
      {
        number: '03',
        name: 'Tools & Analytics',
        subtitle: 'AUTOMATION, INFRA & PRODUCTIVITY',
        items: ['Git & GitHub', 'Linux', 'Docker', 'n8n', 'Google Maps API', 'Power BI', 'MS Office'],
      },
    ],
    competenciesTitle: 'Professional competencies',
    competencies: [
      'Creativity',
      'Curiosity',
      'Fast learner',
      'Problem solving',
      'Communication',
      'Teaching & didactics',
      'Responsibility',
      'Proactivity',
      'Organization',
      'Empathy',
      'Commitment',
    ],
    languagesTitle: 'Languages',
    spokenLanguages: [
      { name: 'Portuguese', level: 'Native' },
      { name: 'English', level: 'Basic' },
      { name: 'Spanish', level: 'Basic' },
    ],
    officeTitle: 'Data & Productivity Suite',
    officeItems: ['Power BI', 'Microsoft Excel', 'Microsoft Word', 'Microsoft PowerPoint'],
  },
  certificates: {
    sectionLabel: 'COURSES & CERTIFICATES',
    headingTop: 'Verified ',
    headingAccent: 'credentials.',
    copy: 'Sorted from newest to oldest and organized by subject area.',
    categories: {
      all: 'All',
      events: 'Events & other training',
      programming: 'Programming & development',
      ai: 'Artificial intelligence',
      data: 'Data analysis & Power BI',
      tech: 'Technology & computing',
      languages: 'Languages',
    },
    dates: {
      nov2026: 'November 2026',
      may2026: 'May 2026',
      may2025: 'May 2025',
      apr2025: 'April 2025',
      jun2023: 'June 2023',
    },
    workload: 'Workload',
    completedAt: 'Completed',
    linkedUpinfor: 'Associated with UPinfor training & role',
    openPreview: 'Enlarge certificate',
    openFull: 'Open full document',
    pendingFile: 'Original certificate file awaiting upload (verified from résumé)',
    closeModal: 'Close preview',
  },
  contact: {
    sectionLabel: 'CONTACT & NETWORKS',
    availability: 'OPEN TO INTERNSHIP & JUNIOR DEVELOPER ROLES',
    headingTop: 'Let’s build',
    headingAccent: 'together?',
    emailPrompt: 'SEND AN EMAIL OR REACH OUT ON SOCIALS.',
    copyEmail: 'Copy email address',
    copied: 'Email copied to clipboard.',
    copyFallback: 'Copy address: ',
    locationLine: 'OLINDA, PERNAMBUCO, BRAZIL',
    timezoneNote: 'RECIFE TIME (BRT)',
    whatsappTag: 'DIRECT MESSAGE',
    whatsappTitle: 'Message on WhatsApp',
    backToTop: 'Back to top',
    footerNote: 'BUILT WITH DEDICATION · AUTHENTIC DATA & DOCUMENTS.',
    resumeCardTitle: 'Professional Résumé',
    resumeCardSub: 'Curriculo_Daniel_William.pdf · View & download',
    viewResume: 'View PDF',
    downloadResume: 'Download PDF',
  },
  resumeModal: {
    kicker: 'PROFESSIONAL DOCUMENT',
    title: 'Daniel William — Résumé',
    subtitle: 'Junior Full Stack Developer · Olinda, PE, Brazil',
    download: 'Download Curriculo_Daniel_William.pdf',
    openNewTab: 'Open PDF in new tab',
    noPrintNote: 'Available for viewing and download only.',
    close: 'Close résumé',
  },
  story: {
    header: 'DW / DANIEL WILLIAM’S JOURNEY',
    sub: 'INTERACTIVE PRESENTATION',
    originTitle: 'Curiosity in motion.',
    originCopy:
      'From Olinda, Pernambuco, Brazil into software development, artificial intelligence, and automation.',
    choiceTitle: 'Choose your path.',
    choiceCopy: 'Explore applied web & AI solutions or automation and Python data workflows.',
    path1Label: '01 / WEB & AI IMPACT',
    path1Title: 'Web & AI Solutions',
    path1Sub: 'Humanizy Med → Note Core → Alfabetiza IA',
    path2Label: '02 / AUTOMATION & PYTHON',
    path2Title: 'Automation & Data',
    path2Sub: 'WhatsApp Bot → Air Quality → Price Analysis',
    finaleTitle: 'Let’s connect?',
    finaleCopy: 'Open to Software Development Internships and Junior Full Stack roles.',
    contactBtn: 'Go to contact',
    githubBtn: 'Explore GitHub',
    replayBtn: 'Replay',
  },
};

// Tradução: Espanhol (es)
const es = {
  ...en,
  metaTitle: 'Daniel William — Desarrollador Full Stack',
  skipToContent: 'Ir al contenido',
  nav: {
    work: 'Proyectos',
    about: 'Sobre mí',
    journey: 'Trayectoria',
    certificates: 'Certificados',
    contact: 'Contacto',
    resume: 'Currículum',
    viewResume: 'Ver currículum',
    downloadResume: 'Descargar currículum',
    themeLabel: 'Tema',
    themeOrange: 'Naranja',
    themeSilver: 'Plata',
    languageLabel: 'Idioma del portafolio',
  },
  loader: 'ORGANIZANDO IDEAS Y SOLUCIONES',
  hero: {
    ...en.hero,
    topline: 'TECNOLOGÍA, IA Y AUTOMATIZACIÓN CON PROPÓSITO.',
    availability: 'DISPONIBLE PARA PRÁCTICAS Y PUESTOS JUNIOR',
    role: 'DESARROLLADOR FULL STACK JUNIOR',
    descriptionTop: 'Transformando ideas en soluciones prácticas',
    descriptionBottom: 'que generan impacto real.',
    enterWorkspace: 'Explorar espacio interactivo',
    entering: 'Entrando…',
    letsTalk: 'Hablemos',
    storyTrigger: 'Modo Historia',
    selectedPortfolio: 'PORTAFOLIO SELECCIONADO',
    labHeader: 'DANIEL WILLIAM / EXPERIMENTO 001',
    labSubtitle: 'Curiosidad, código y evolución continua.',
    labInteract: 'Interactuar en 3D',
    labModes: { solid: 'Cromo', wire: 'Malla', field: 'Partículas' },
    labExplode: 'Desmontar',
    labReassemble: 'Reconstruir',
    labHint: 'ARRASTRA PARA GIRAR · MANTÉN PARA DESMONTAR',
  },
  about: {
    ...en.about,
    sectionLabel: 'SOBRE MÍ',
    photoCaption: 'OLINDA, PERNAMBUCO · BRASIL',
    photoBadge: 'DEV FULL STACK JUNIOR',
    photoAlt: 'Fotografía real de Daniel William en Olinda, Pernambuco',
    headingTop: 'Curiosidad para aprender.',
    headingMuted: 'Dedicación para construir.',
    paragraphs: [
      'Soy un profesional apasionado por la tecnología, la innovación y el desarrollo de soluciones digitales. Tengo interés en desarrollo de software, inteligencia artificial y automatización.',
      'Me gusta transformar ideas en soluciones prácticas, resolver problemas y desarrollar proyectos que generen un impacto positivo en la vida de las personas y en las empresas.',
      'Soy curioso, creativo, dedicado y tengo facilidad para aprender nuevas tecnologías. Disfruto los desafíos, explorar nuevas posibilidades y evolucionar constantemente.',
      'Mi trayectoria se caracteriza por la búsqueda continua de conocimiento, el desarrollo de proyectos propios y el perfeccionamiento de mis habilidades técnicas.',
    ],
    journeyLink: 'Ver formación y experiencia',
    stats: [
      {
        tag: 'OBJETIVO PROFESIONAL',
        value: 'Full Stack',
        symbol: 'Jr.',
        label: 'Prácticas en Desarrollo de Software y puestos Junior',
      },
      {
        tag: 'FORMACIÓN EN CURSO',
        value: '2028',
        symbol: '·',
        label: 'Sistemas de Información — UNINASSAU (Dic/2028)',
      },
      {
        tag: 'PORTAFOLIO PRÁCTICO',
        value: '6',
        symbol: '+',
        label: 'Proyectos en Web, Python, IA y Automatización',
      },
    ],
  },
  projects: {
    ...en.projects,
    sectionLabel: 'PROYECTOS DESARROLLADOS',
    heading: 'Ideas convertidas en ',
    headingAccent: 'soluciones.',
    subheading: 'Proyectos prácticos en desarrollo web, Python, IA y automatización.',
    caseStudy: 'Detalles',
    githubLabel: 'Ver en GitHub',
    allRepos: 'Explorar repositorios en GitHub',
    worldsTop: 'ESPACIO INTERACTIVO',
    worldsSub: 'EXPERIENCIA INTERACTIVA DE PROYECTOS',
    worldsBottom: 'EXPLORANDO',
    worldsViewDetails: 'Ver detalles del proyecto',
    whatsappBot: {
      panelTitleTop: 'Atención',
      panelTitleAccent: 'directa.',
      panelDesc:
        'Conversa con el asistente por WhatsApp para conocer el perfil de Daniel William, recibir su currículum en PDF o ver sus canales de contacto.',
      quickLabel: 'PREGUNTAS RÁPIDAS',
      headerTitle: 'Daniel William · Asistente',
      statusOnline: 'en línea ahora',
      welcome:
        '¡Hola! Soy el asistente de Daniel William. Elige una de las preguntas rápidas o escribe un mensaje.',
      placeholder: 'Escribe tu mensaje...',
      sendLabel: 'Enviar mensaje',
      resetLabel: 'Limpiar conversación',
      viewResumeBtn: 'Ver currículum (PDF)',
      downloadResumeBtn: 'Descargar Curriculo_Daniel_William.pdf',
      prompts: [
        {
          id: 'why',
          question: '¿Por qué elegir a Daniel William?',
          answer:
            'Daniel William combina curiosidad técnica, dedicación y rápido aprendizaje. Domina desarrollo Full Stack (HTML, CSS, JavaScript, Angular, Node.js, Python, Java, Kotlin, SQL y MySQL) junto con Docker, n8n, Power BI y API de Google Maps. En UPinfor desarrolló comunicación clara y didáctica enseñando tecnología a personas de todas las edades.',
        },
        {
          id: 'resume',
          question: 'Quiero que me envíes el currículum del dueño del portafolio.',
          answer:
            '¡Por supuesto! Aquí tienes el currículum oficial de Daniel William en PDF. Puedes abrirlo ahora o descargarlo directamente abajo:',
          type: 'resume',
        },
        {
          id: 'contact',
          question: '¿Por dónde puedo conversar con el dueño del portafolio?',
          answer:
            'Puedes hablar directamente con Daniel William por WhatsApp (+55 81 99400-4936), escribir a danielwilliandasilva@gmail.com o conectar por LinkedIn y GitHub abajo:',
          type: 'contact',
        },
      ],
      fallbackAnswer:
        'Puedo explicarte por qué elegir a Daniel William, enviarte su currículum en PDF o compartir sus canales de contacto directo. Elige una opción rápida para ver la respuesta.',
    },
  },
  journey: {
    ...en.journey,
    sectionLabel: 'FORMACIÓN Y EXPERIENCIA',
    headingTop: 'Siempre aprendiendo.',
    headingMuted: 'Siempre creciendo.',
    copy: 'Formación académica en Sistemas de Información combinada con experiencia en enseñanza e informática.',
    viewResume: 'Ver currículum en PDF',
    downloadResume: 'Descargar currículum (PDF)',
    experienceTag: 'EXPERIENCIA PROFESIONAL',
    experienceTitle: 'Auxiliar de Informática',
    experiencePoints: [
      'Enseñanza de informática a personas de diferentes edades, incluyendo adultos mayores.',
      'Seguimiento y apoyo a los alumnos durante las actividades.',
      'Enseñanza y uso de herramientas de Microsoft Office.',
      'Desarrollo de habilidades de comunicación y didáctica.',
      'Apoyo a los estudiantes en el aprendizaje y uso de recursos tecnológicos.',
    ],
    educationTag: 'FORMACIÓN ACADÉMICA',
    educationDate: 'EN CURSO · PREVISTO DIC/2028',
    educationTitle: 'Sistemas de Información',
    educationDesc:
      'Carrera universitaria orientada a ingeniería de software, bases de datos, lógica de programación y soluciones digitales.',
  },
  skills: {
    ...en.skills,
    sectionLabel: 'CONOCIMIENTOS Y COMPETENCIAS',
    headingTop: 'Base técnica sólida.',
    headingMuted: 'Visión multidisciplinaria.',
    competenciesTitle: 'Competencias profesionales',
    languagesTitle: 'Idiomas',
    spokenLanguages: [
      { name: 'Portugués', level: 'Nativo' },
      { name: 'Inglés', level: 'Básico' },
      { name: 'Español', level: 'Básico' },
    ],
  },
  certificates: {
    ...en.certificates,
    sectionLabel: 'CURSOS Y CERTIFICADOS',
    headingTop: 'Formación ',
    headingAccent: 'certificada.',
    copy: 'Ordenados del más reciente al más antiguo y organizados por categoría.',
    categories: {
      all: 'Todos',
      events: 'Eventos y otras formaciones',
      programming: 'Programación y desarrollo',
      ai: 'Inteligencia artificial',
      data: 'Análisis de datos y Power BI',
      tech: 'Tecnología e informática',
      languages: 'Idiomas',
    },
    dates: {
      nov2026: 'Noviembre de 2026',
      may2026: 'Mayo de 2026',
      may2025: 'Mayo de 2025',
      apr2025: 'Abril de 2025',
      jun2023: 'Junio de 2023',
    },
    workload: 'Carga horaria',
    completedAt: 'Finalización',
    linkedUpinfor: 'Asociado a la formación y labor en UPinfor',
    openPreview: 'Ampliar certificado',
    openFull: 'Abrir documento completo',
    pendingFile: 'Archivo original pendiente de envío (verificado en el currículum)',
    closeModal: 'Cerrar vista',
  },
  contact: {
    ...en.contact,
    sectionLabel: 'CONTACTO Y REDES',
    availability: 'DISPONIBLE PARA PRÁCTICAS Y PUESTOS JUNIOR',
    headingTop: '¿Construimos',
    headingAccent: 'juntos?',
    copyEmail: 'Copiar dirección de correo',
    copied: 'Correo copiado al portapapeles.',
    whatsappTitle: 'Escribir por WhatsApp',
    backToTop: 'Volver arriba',
    resumeCardTitle: 'Currículum profesional',
    resumeCardSub: 'Curriculo_Daniel_William.pdf · Ver y descargar',
    viewResume: 'Ver PDF',
    downloadResume: 'Descargar PDF',
  },
  resumeModal: {
    kicker: 'DOCUMENTO PROFESIONAL',
    title: 'Currículum de Daniel William',
    subtitle: 'Desarrollador Full Stack Junior · Olinda, PE, Brasil',
    download: 'Descargar Curriculo_Daniel_William.pdf',
    openNewTab: 'Abrir PDF en nueva pestaña',
    noPrintNote: 'Disponible únicamente para visualización y descarga.',
    close: 'Cerrar currículum',
  },
};

// Tradução: Italiano (it)
const it = {
  ...en,
  metaTitle: 'Daniel William — Sviluppatore Full Stack',
  skipToContent: 'Vai al contenuto',
  nav: {
    work: 'Progetti',
    about: 'Chi sono',
    journey: 'Percorso',
    certificates: 'Certificati',
    contact: 'Contatti',
    resume: 'Curriculum',
    viewResume: 'Visualizza CV',
    downloadResume: 'Scarica CV',
    themeLabel: 'Tema',
    themeOrange: 'Arancione',
    themeSilver: 'Argento',
    languageLabel: 'Lingua del portfolio',
  },
  loader: 'ORGANIZZAZIONE DI IDEE E SOLUZIONI',
  hero: {
    ...en.hero,
    topline: 'TECNOLOGIA, IA E AUTOMAZIONE CON SCOPO.',
    availability: 'APERTO A STAGE E RUOLI JUNIOR',
    role: 'SVILUPPATORE FULL STACK JUNIOR',
    descriptionTop: 'Trasformare le idee in soluzioni pratiche',
    descriptionBottom: 'che generano un impatto reale.',
    enterWorkspace: 'Esplora spazio interattivo',
    letsTalk: 'Parliamone',
    storyTrigger: 'Modalità Storia',
  },
  about: {
    ...en.about,
    sectionLabel: 'CHI SONO',
    photoBadge: 'FULL STACK DEV JUNIOR',
    photoAlt: 'Fotografia reale di Daniel William a Olinda, Pernambuco',
    headingTop: 'Curiosità per imparare.',
    headingMuted: 'Dedizione per costruire.',
    paragraphs: [
      'Sono un professionista appassionato di tecnologia, innovazione e sviluppo di soluzioni digitali, con interesse per sviluppo software, intelligenza artificiale e automazione.',
      'Amo trasformare le idee in soluzioni pratiche, risolvere problemi e realizzare progetti che generino un impatto positivo per persone e aziende.',
      'Sono curioso, creativo, determinato e imparo rapidamente nuove tecnologie. Affronto con entusiasmo nuove sfide per crescere professionalmente e personalmente.',
      'Il mio percorso è segnato dalla ricerca continua di conoscenza, sviluppo di progetti personali e perfezionamento tecnico.',
    ],
    journeyLink: 'Scopri formazione ed esperienza',
  },
  journey: {
    ...en.journey,
    sectionLabel: 'FORMAZIONE ED ESPERIENZA',
    headingTop: 'Sempre in apprendimento.',
    headingMuted: 'Sempre in crescita.',
    viewResume: 'Visualizza CV in PDF',
    downloadResume: 'Scarica CV (PDF)',
    experienceTag: 'ESPERIENZA PROFESSIONALE',
    experienceTitle: 'Assistente di Informatica',
    educationTag: 'FORMAZIONE ACCADEMICA',
    educationDate: 'IN CORSO · PREVISTO DIC 2028',
    educationTitle: 'Sistemi Informativi',
  },
  projects: {
    ...en.projects,
    worldsSub: 'ESPERIENZA INTERATTIVA DEI PROGETTI',
    whatsappBot: {
      ...en.projects.whatsappBot,
      panelTitleTop: 'Contatto',
      panelTitleAccent: 'diretto.',
      statusOnline: 'online ora',
      viewResumeBtn: 'Visualizza CV (PDF)',
      downloadResumeBtn: 'Scarica Curriculo_Daniel_William.pdf',
      prompts: [
        {
          id: 'why',
          question: 'Perché scegliere Daniel William?',
          answer:
            'Daniel William unisce curiosità tecnica, dedizione e rapido apprendimento nello sviluppo Full Stack (HTML, CSS, JS, Angular, Node.js, Python, Java, Kotlin, SQL, MySQL), oltre a Docker, n8n, Power BI e Google Maps API.',
        },
        {
          id: 'resume',
          question: 'Vorrei ricevere il curriculum del proprietario del portfolio.',
          answer:
            'Certamente! Ecco il curriculum ufficiale di Daniel William in PDF. Puoi visualizzarlo o scaricarlo qui sotto:',
          type: 'resume',
        },
        {
          id: 'contact',
          question: 'Dove posso parlare con il proprietario del portfolio?',
          answer:
            'Puoi contattare Daniel William su WhatsApp (+55 81 99400-4936), via email (danielwilliandasilva@gmail.com), LinkedIn o GitHub qui sotto:',
          type: 'contact',
        },
      ],
    },
  },
  certificates: {
    ...en.certificates,
    sectionLabel: 'CORSI E CERTIFICATI',
    headingTop: 'Certificazioni ',
    headingAccent: 'verificate.',
    copy: 'Ordinati dal più recente al meno recente e raggruppati per categoria.',
    categories: {
      all: 'Tutti',
      events: 'Eventi e altre formazioni',
      programming: 'Programmazione e sviluppo',
      ai: 'Intelligenza artificiale',
      data: 'Analisi dati e Power BI',
      tech: 'Tecnologia e informatica',
      languages: 'Lingue',
    },
    dates: {
      nov2026: 'Novembre 2026',
      may2026: 'Maggio 2026',
      may2025: 'Maggio 2025',
      apr2025: 'Aprile 2025',
      jun2023: 'Giugno 2023',
    },
    workload: 'Durata',
    completedAt: 'Completamento',
    linkedUpinfor: 'Associato alla formazione presso UPinfor',
    openPreview: 'Ingrandisci certificato',
    openFull: 'Apri documento completo',
    pendingFile: 'File originale in attesa di caricamento (verificato nel CV)',
    closeModal: 'Chiudi anteprima',
  },
  contact: {
    ...en.contact,
    sectionLabel: 'CONTATTI E RETI',
    headingTop: 'Costruiamo',
    headingAccent: 'insieme?',
    whatsappTitle: 'Scrivi su WhatsApp',
    backToTop: 'Torna su',
    resumeCardTitle: 'Curriculum Professionale',
    viewResume: 'Visualizza PDF',
    downloadResume: 'Scarica PDF',
  },
  resumeModal: {
    kicker: 'DOCUMENTO PROFESSIONALE',
    title: 'Curriculum di Daniel William',
    subtitle: 'Sviluppatore Full Stack Junior · Olinda, PE, Brasile',
    download: 'Scarica Curriculo_Daniel_William.pdf',
    openNewTab: 'Apri PDF in una nuova scheda',
    noPrintNote: 'Disponibile esclusivamente per la visualizzazione e il download.',
    close: 'Chiudi curriculum',
  },
};

// Tradução: Alemão (de)
const de = {
  ...en,
  metaTitle: 'Daniel William — Full-Stack-Entwickler',
  skipToContent: 'Zum Inhalt springen',
  nav: {
    work: 'Projekte',
    about: 'Über mich',
    journey: 'Werdegang',
    certificates: 'Zertifikate',
    contact: 'Kontakt',
    resume: 'Lebenslauf',
    viewResume: 'Lebenslauf ansehen',
    downloadResume: 'Lebenslauf herunterladen',
    themeLabel: 'Thema',
    themeOrange: 'Orange',
    themeSilver: 'Silber',
    languageLabel: 'Portfolio-Sprache',
  },
  loader: 'IDEEN & LÖSUNGEN WERDEN GEBÜNDELT',
  hero: {
    ...en.hero,
    topline: 'TECHNOLOGIE, KI & ZIELGERICHTETE AUTOMATISIERUNG.',
    availability: 'OFFEN FÜR PRAKTIKA & JUNIOR-POSITIONEN',
    role: 'JUNIOR FULL-STACK-ENTWICKLER',
    descriptionTop: 'Ideen in praktische Lösungen verwandeln,',
    descriptionBottom: 'die echte Wirkung erzielen.',
    enterWorkspace: 'Interaktiven Bereich öffnen',
    letsTalk: 'Kontakt aufnehmen',
    storyTrigger: 'Story-Modus',
  },
  about: {
    ...en.about,
    sectionLabel: 'ÜBER MICH',
    photoBadge: 'JUNIOR FULL-STACK-DEV',
    photoAlt: 'Echtes Foto von Daniel William aus Olinda, Pernambuco',
    headingTop: 'Neugier zu lernen.',
    headingMuted: 'Hingabe zu entwickeln.',
    paragraphs: [
      'Ich bin ein Entwickler mit Leidenschaft für Technologie, Innovation und digitale Lösungen — mit Fokus auf Softwareentwicklung, künstliche Intelligenz und Automatisierung.',
      'Ich setze Ideen gerne in praxisnahe Lösungen um, löse komplexe Probleme und entwickle Projekte mit positivem Nutzen für Menschen und Unternehmen.',
      'Ich bin neugierig, kreativ, engagiert und lerne neue Technologien schnell. Herausforderungen motivieren mich zur kontinuierlichen Weiterentwicklung.',
      'Mein Weg ist geprägt von stetigem Lernen, eigenen Projekten und dem Ausbau meiner technischen Fähigkeiten.',
    ],
    journeyLink: 'Ausbildung & Erfahrung ansehen',
  },
  journey: {
    ...en.journey,
    sectionLabel: 'AUSBILDUNG & ERFAHRUNG',
    headingTop: 'Immer lernend.',
    headingMuted: 'Immer wachsend.',
    viewResume: 'Lebenslauf (PDF) ansehen',
    downloadResume: 'Lebenslauf herunterladen (PDF)',
    experienceTag: 'BERUFSERFAHRUNG',
    experienceTitle: 'IT-Lehrassistent',
    educationTag: 'AKADEMISCHE AUSBILDUNG',
    educationDate: 'LAUFEND · VORAUSSICHTLICH DEZ 2028',
    educationTitle: 'Wirtschaftsinformatik / Informationssysteme',
  },
  projects: {
    ...en.projects,
    worldsSub: 'INTERAKTIVE PROJEKTANSICHT',
    whatsappBot: {
      ...en.projects.whatsappBot,
      panelTitleTop: 'Direkter',
      panelTitleAccent: 'Kontakt.',
      statusOnline: 'jetzt online',
      viewResumeBtn: 'Lebenslauf ansehen (PDF)',
      downloadResumeBtn: 'Curriculo_Daniel_William.pdf herunterladen',
      prompts: [
        {
          id: 'why',
          question: 'Warum Daniel William wählen?',
          answer:
            'Daniel William verbindet Lernfreude, Einsatzbereitschaft und Full-Stack-Kenntnisse (HTML, CSS, JavaScript, Angular, Node.js, Python, Java, Kotlin, SQL, MySQL) mit Docker, n8n, Power BI und Google Maps API.',
        },
        {
          id: 'resume',
          question: 'Bitte senden Sie mir den Lebenslauf des Portfolio-Inhabers.',
          answer:
            'Sehr gerne! Hier ist der offizielle PDF-Lebenslauf von Daniel William zum direkten Ansehen oder Herunterladen:',
          type: 'resume',
        },
        {
          id: 'contact',
          question: 'Wo kann ich mit dem Portfolio-Inhaber sprechen?',
          answer:
            'Sie erreichen Daniel William direkt über WhatsApp (+55 81 99400-4936), per E-Mail an danielwilliandasilva@gmail.com sowie über LinkedIn und GitHub:',
          type: 'contact',
        },
      ],
    },
  },
  certificates: {
    ...en.certificates,
    sectionLabel: 'KURSE & ZERTIFIKATE',
    headingTop: 'Dokumentierte ',
    headingAccent: 'Qualifikationen.',
    copy: 'Vom neuesten zum ältesten sortiert und nach Themenbereichen gegliedert.',
    categories: {
      all: 'Alle',
      events: 'Events & weitere Kurse',
      programming: 'Programmierung & Entwicklung',
      ai: 'Künstliche Intelligenz',
      data: 'Datenanalyse & Power BI',
      tech: 'Technologie & Informatik',
      languages: 'Sprachen',
    },
    dates: {
      nov2026: 'November 2026',
      may2026: 'Mai 2026',
      may2025: 'Mai 2025',
      apr2025: 'April 2025',
      jun2023: 'Juni 2023',
    },
    workload: 'Umfang',
    completedAt: 'Abschluss',
    linkedUpinfor: 'Verbunden mit UPinfor-Tätigkeit',
    openPreview: 'Zertifikat vergrößern',
    openFull: 'Dokument vollständig öffnen',
    pendingFile: 'Originaldatei noch nicht hochgeladen (im Lebenslauf bestätigt)',
    closeModal: 'Vorschau schließen',
  },
  contact: {
    ...en.contact,
    sectionLabel: 'KONTAKT & NETZWERKE',
    headingTop: 'Gemeinsam',
    headingAccent: 'entwickeln?',
    whatsappTitle: 'Auf WhatsApp schreiben',
    backToTop: 'Nach oben',
    resumeCardTitle: 'Professioneller Lebenslauf',
    viewResume: 'PDF ansehen',
    downloadResume: 'PDF herunterladen',
  },
  resumeModal: {
    kicker: 'BERUFLICHES DOKUMENT',
    title: 'Lebenslauf — Daniel William',
    subtitle: 'Junior Full-Stack-Entwickler · Olinda, PE, Brasilien',
    download: 'Curriculo_Daniel_William.pdf herunterladen',
    openNewTab: 'PDF in neuem Tab öffnen',
    noPrintNote: 'Nur zur Ansicht und zum Download verfügbar.',
    close: 'Lebenslauf schließen',
  },
};

// Tradução: Russo (ru)
const ru = {
  ...en,
  metaTitle: 'Даниэл Уильям — Full-Stack разработчик',
  skipToContent: 'Перейти к содержанию',
  nav: {
    work: 'Проекты',
    about: 'Обо мне',
    journey: 'Опыт',
    certificates: 'Сертификаты',
    contact: 'Контакты',
    resume: 'Резюме',
    viewResume: 'Открыть резюме',
    downloadResume: 'Скачать резюме',
    themeLabel: 'Тема',
    themeOrange: 'Оранжевая',
    themeSilver: 'Серебро',
    languageLabel: 'Язык портфолио',
  },
  loader: 'ПОДГОТОВКА ИДЕЙ И РЕШЕНИЙ',
  hero: {
    ...en.hero,
    topline: 'ТЕХНОЛОГИИ, ИИ И ЦЕЛЕНАПРАВЛЕННАЯ АВТОМАТИЗАЦИЯ.',
    availability: 'ОТКРЫТ К СТАЖИРОВКЕ И JUNIOR-ВАКАНСИЯМ',
    role: 'JUNIOR FULL-STACK РАЗРАБОТЧИК',
    descriptionTop: 'Превращаю идеи в практические решения,',
    descriptionBottom: 'создающие реальную ценность.',
    enterWorkspace: 'Интерактивное пространство',
    letsTalk: 'Связаться',
    storyTrigger: 'Режим истории',
  },
  about: {
    ...en.about,
    sectionLabel: 'ОБО МНЕ',
    photoCaption: 'ОЛИНДА, ПЕРНАМБУКУ · БРАЗИЛИЯ',
    photoBadge: 'JUNIOR FULL-STACK',
    photoAlt: 'Настоящая фотография Даниэла Уильяма, Олинда, Пернамбуку',
    headingTop: 'Любознательность в обучении.',
    headingMuted: 'Упорство в разработке.',
    paragraphs: [
      'Я разработчик, увлечённый технологиями, инновациями и созданием цифровых решений. Мои ключевые интересы — разработка ПО, искусственный интеллект и автоматизация.',
      'Мне нравится превращать идеи в практичные инструменты, решать сложные задачи и создавать проекты с реальной пользой для людей и бизнеса.',
      'Я любознателен, креативен, ответственен и быстро осваиваю новые технологии. Стремлюсь к постоянному профессиональному и личностному росту.',
      'Мой путь основан на непрерывном обучении, развитии собственных проектов и совершенствовании технических навыков.',
    ],
    journeyLink: 'Образование и опыт работы',
  },
  journey: {
    ...en.journey,
    sectionLabel: 'ОБРАЗОВАНИЕ И ОПЫТ',
    headingTop: 'Постоянное обучение.',
    headingMuted: 'Постоянное развитие.',
    viewResume: 'Открыть резюме (PDF)',
    downloadResume: 'Скачать резюме (PDF)',
    experienceTag: 'ПРОФЕССИОНАЛЬНЫЙ ОПЫТ',
    experienceTitle: 'Ассистент преподавателя информатики',
    educationTag: 'ВЫСШЕЕ ОБРАЗОВАНИЕ',
    educationDate: 'В ПРОЦЕССЕ · ОЖИД. ДЕК 2028',
    educationTitle: 'Информационные системы',
  },
  projects: {
    ...en.projects,
    worldsSub: 'ИНТЕРАКТИВНЫЕ ПРОЕКТЫ',
    whatsappBot: {
      ...en.projects.whatsappBot,
      panelTitleTop: 'Прямой',
      panelTitleAccent: 'диалог.',
      statusOnline: 'в сети',
      viewResumeBtn: 'Открыть резюме (PDF)',
      downloadResumeBtn: 'Скачать Curriculo_Daniel_William.pdf',
      prompts: [
        {
          id: 'why',
          question: 'Почему стоит выбрать Даниэла Уильяма?',
          answer:
            'Даниэл Уильям сочетает техническую любознательность, ответственность и быстрое освоение технологий: HTML, CSS, JavaScript, Angular, Node.js, Python, Java, Kotlin, SQL, MySQL, Docker, n8n, Power BI и Google Maps API.',
        },
        {
          id: 'resume',
          question: 'Отправьте, пожалуйста, резюме владельца портфолио.',
          answer:
            'Конечно! Вот официальное резюме Даниэла Уильяма в формате PDF — вы можете открыть его или скачать по кнопкам ниже:',
          type: 'resume',
        },
        {
          id: 'contact',
          question: 'Где можно связаться с владельцем портфолио?',
          answer:
            'Вы можете написать Даниэлу Уильяму в WhatsApp (+55 81 99400-4936), на почту danielwilliandasilva@gmail.com, а также через LinkedIn и GitHub ниже:',
          type: 'contact',
        },
      ],
    },
  },
  certificates: {
    ...en.certificates,
    sectionLabel: 'КУРСЫ И СЕРТИФИКАТЫ',
    headingTop: 'Подтверждённые ',
    headingAccent: 'квалификации.',
    copy: 'Отсортированы от самых новых к более ранним и сгруппированы по направлениям.',
    categories: {
      all: 'Все',
      events: 'События и прочее обучение',
      programming: 'Программирование и разработка',
      ai: 'Искусственный интеллект',
      data: 'Анализ данных и Power BI',
      tech: 'Технологии и информатика',
      languages: 'Языки',
    },
    dates: {
      nov2026: 'Ноябрь 2026',
      may2026: 'Май 2026',
      may2025: 'Май 2025',
      apr2025: 'Апрель 2025',
      jun2023: 'Июнь 2023',
    },
    workload: 'Объём',
    completedAt: 'Завершено',
    linkedUpinfor: 'Связано с обучением и работой в UPinfor',
    openPreview: 'Увеличить сертификат',
    openFull: 'Открыть документ полностью',
    pendingFile: 'Оригинал документа ожидает загрузки (подтверждено в резюме)',
    closeModal: 'Закрыть просмотр',
  },
  contact: {
    ...en.contact,
    sectionLabel: 'КОНТАКТЫ И СЕТИ',
    headingTop: 'Создадим',
    headingAccent: 'вместе?',
    whatsappTitle: 'Написать в WhatsApp',
    backToTop: 'Наверх',
    resumeCardTitle: 'Профессиональное резюме',
    viewResume: 'Открыть PDF',
    downloadResume: 'Скачать PDF',
  },
  resumeModal: {
    kicker: 'ПРОФЕССИОНАЛЬНЫЙ ДОКУМЕНТ',
    title: 'Резюме — Даниэл Уильям',
    subtitle: 'Junior Full-Stack разработчик · Олинда, PE, Бразилия',
    download: 'Скачать Curriculo_Daniel_William.pdf',
    openNewTab: 'Открыть PDF в новой вкладке',
    noPrintNote: 'Доступно только для просмотра и скачивания.',
    close: 'Закрыть резюме',
  },
};

// Mapeamento final de todos os idiomas disponíveis (adicione novos códigos aqui se expandir)
export const translations = {
  'pt-BR': ptBR,
  'pt-PT': ptPT,
  en,
  es,
  it,
  de,
  ru,
};

// Retorna o pacote de textos do idioma escolhido (ou pt-BR como padrão caso não exista)
export function getTranslation(lang) {
  return translations[lang] || ptBR;
}
