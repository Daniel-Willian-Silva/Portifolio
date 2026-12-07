// ============================================================================
// ARQUIVO CENTRAL DE DADOS PESSOAIS, PROJETOS E CERTIFICADOS
// Sempre que mudar nome, telefone, e-mail, links, foto, currículo ou projetos,
// basta editar os valores aqui (os textos por idioma ficam em src/i18n.js).
// ============================================================================

export const profile = {
  // Nome completo exibido em títulos, cartões e acessibilidade
  name: 'Daniel William',
  // Primeira linha gigante da capa (Hero) — letras animadas individualmente
  firstName: 'DANIEL',
  // Segunda linha gigante da capa (Hero) — letras animadas individualmente
  lastName: 'WILLIAM',
  // Localização exibida nos dados principais
  location: 'Olinda, Pernambuco, Brasil',
  // Telefone formatado para leitura na tela
  phoneDisplay: '+55 (81) 99400-4936',
  // Telefone apenas com dígitos e + para links "tel:"
  phone: '+5581994004936',
  // E-mail principal usado nos botões de contato e cópia rápida
  email: 'danielwilliandasilva@gmail.com',
  // Links das redes sociais e contato direto
  linkedin: 'https://www.linkedin.com/in/daniel-william-dev/',
  github: 'https://github.com/Daniel-Willian-Silva',
  whatsapp: 'https://wa.me/5581994004936',
  // Caminho da sua foto (arquivo salvo dentro da pasta /public/images/profile/)
  photo: '/images/profile/daniel-william.jpg',
  // Caminho do currículo em PDF (arquivo salvo dentro da pasta /public/documents/)
  resume: '/documents/Curriculo_Daniel_William.pdf',
  // Nome sugerido ao usuário quando clicar para baixar o PDF
  resumeFilename: 'Curriculo_Daniel_William.pdf',
};

// Lista de projetos exibidos na grade e nas abas interativas.
// Para trocar o link do GitHub de um projeto específico, substitua o campo "github" pelo link direto do repositório.
// Os textos (descrição, desafio, abordagem, resultado) ficam em src/i18n.js -> projects.items[id].
export const projects = [
  {
    id: 'humanizy', // Identificador único (deve existir igual em src/i18n.js e src/components/ProjectArt.jsx)
    number: '01',
    name: 'Humanizy Med', // Nome do projeto exibido nos cartões e no espaço interativo
    stack: ['Google Maps API', 'JavaScript', 'HTML', 'CSS'], // Tecnologias exibidas nas etiquetas
    github: 'https://github.com/Daniel-Willian-Silva', // Troque pelo link direto do repositório quando quiser
    featured: true, // Define o primeiro cartão como destaque em largura maior
  },
  {
    id: 'notecore',
    number: '02',
    name: 'Note Core',
    stack: ['HTML', 'CSS', 'JavaScript', 'Node.js', 'SQL'],
    github: 'https://github.com/Daniel-Willian-Silva', // Link do repositório no GitHub
  },
  {
    id: 'alfabetiza',
    number: '03',
    name: 'Alfabetiza IA',
    stack: ['Inteligência Artificial', 'JavaScript', 'HTML', 'CSS'],
    github: 'https://github.com/Daniel-Willian-Silva', // Link do repositório no GitHub
  },
  {
    id: 'whatsapp-bot',
    number: '04',
    name: 'Chatbot para WhatsApp',
    stack: ['n8n', 'Docker', 'WhatsApp', 'Automação'],
    github: 'https://github.com/Daniel-Willian-Silva', // Link do repositório no GitHub
  },
  {
    id: 'air-quality',
    number: '05',
    name: 'Análise da qualidade do ar',
    stack: ['Python', 'Análise de Dados'],
    github: 'https://github.com/Daniel-Willian-Silva', // Link do repositório no GitHub
  },
  {
    id: 'price-analysis',
    number: '06',
    name: 'Análise de preços',
    stack: ['Python', 'Cálculos', 'Organização de Dados'],
    github: 'https://github.com/Daniel-Willian-Silva', // Link do repositório no GitHub
  },
];

// Certificados exibidos em ordem automática do mais recente para o mais antigo (usando o campo sortKey: 'AAAA-MM-DD').
// COMO ADICIONAR O ARQUIVO DE UM CERTIFICADO:
// 1. Coloque a imagem (.jpg/.png/.webp) ou PDF (.pdf) na pasta /public/certificates/
// 2. Preencha "file" com o caminho, ex: '/certificates/meu-certificado.pdf'
// 3. Preencha "fileType" com 'pdf' ou 'image' (a prévia e a janela de ampliação aparecerão automaticamente).
export const certificates = [
  {
    id: 'recnplay-2026',
    sortKey: '2026-11-02', // Data para ordenação (mais recente no topo)
    category: 'events', // Categorias disponíveis: 'events', 'programming', 'ai', 'data', 'tech', 'languages'
    title: 'REC’n’Play 2026', // Nome do curso ou evento
    institution: 'REC’n’Play — Certificado de participação', // Instituição emissora
    dateKey: 'nov2026', // Chave da data traduzida em src/i18n.js -> certificates.dates
    hours: '4h', // Carga horária (use null se não tiver)
    association: null, // Use 'upinfor' se o certificado for ligado à experiência na UPinfor
    file: null, // Ex.: '/certificates/recnplay-2026.pdf'
    fileType: null, // 'pdf' ou 'image'
  },
  {
    id: 'profissional-futuro',
    sortKey: '2026-11-01',
    category: 'events',
    title: 'Profissional do Futuro',
    institution: 'Sebrae',
    dateKey: 'nov2026',
    hours: '2h',
    association: null,
    file: null,
    fileType: null,
  },
  {
    id: 'jornada-python',
    sortKey: '2026-05-01',
    category: 'programming',
    title: 'Jornada Python',
    institution: 'Hashtag Treinamentos',
    dateKey: 'may2026',
    hours: '8h',
    association: null,
    file: null,
    fileType: null,
  },
  {
    id: 'imersao-ia',
    sortKey: '2025-05-01',
    category: 'ai',
    title: 'Imersão Inteligência Artificial na Prática',
    institution: 'Daxus',
    dateKey: 'may2025',
    hours: '8h',
    association: null,
    file: null,
    fileType: null,
  },
  {
    id: 'power-bi',
    sortKey: '2025-04-01',
    category: 'data',
    title: 'Acelerador de Carreira com Power BI',
    institution: 'Empowerdata',
    dateKey: 'apr2025',
    hours: '8h',
    association: null,
    file: null,
    fileType: null,
  },
  {
    id: 'informatica-profissional',
    sortKey: '2023-06-02',
    category: 'tech',
    title: 'Informática Profissional',
    institution: 'UPinfor',
    dateKey: 'jun2023',
    hours: null,
    association: 'upinfor', // Exibe o selo de formação associada à UPinfor
    file: null,
    fileType: null,
  },
  {
    id: 'ingles-upinfor',
    sortKey: '2023-06-01',
    category: 'languages',
    title: 'Inglês',
    institution: 'UPinfor',
    dateKey: 'jun2023',
    hours: null,
    association: 'upinfor',
    file: null,
    fileType: null,
  },
];
