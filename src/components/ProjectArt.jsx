import {
  ArrowUpRight,
  BarChart3,
  BookOpen,
  Bot,
  Calculator,
  Check,
  FileText,
  FolderKanban,
  Hospital,
  Layers3,
  MapPin,
  MessageSquare,
  Pill,
  Sparkles,
  Wind,
} from 'lucide-react';

function BrowserBar({ title }) {
  return (
    <div className="browser-bar">
      <div className="browser-dots">
        <i />
        <i />
        <i />
      </div>
      <span>{title}</span>
      <ArrowUpRight size={11} />
    </div>
  );
}

// Arte visual do projeto 01: Humanizy Med (edite aqui os textos/nomes exibidos dentro da miniatura da interface)
export function HumanizyArt() {
  return (
    <div className="project-art ethara-art" aria-hidden="true">
      <div className="art-grid" />
      <div className="art-brand">
        <span className="ethara-symbol">h</span>
        <span className="seat-brand-name">Humanizy Med</span>
        <span className="art-brand-sub">GOOGLE MAPS API · SAÚDE PRÓXIMA</span>
      </div>
      <div className="ethara-orbit" />
      <div className="browser-mock ethara-mock">
        <BrowserBar title="humanizy med / mapa de atendimento" />
        <div className="dashboard-shell">
          <aside className="mock-sidebar">
            <div className="mock-logo">
              <span className="ethara-symbol">h</span>
              <span className="seat-logo-name">
                Humanizy
                <br />
                Med
              </span>
            </div>
            {/* Cidade exibida no painel lateral da miniatura */}
            <div className="mock-workspace">Olinda · PE</div>
            <small>FILTROS</small>
            <div className="selected">
              <MapPin size={12} /> Todos próximos
            </div>
            <div>
              <Hospital size={12} /> Hospitais
            </div>
            <div>
              <Pill size={12} /> Farmácias
            </div>
            {/* Nome e iniciais do autor na barra lateral da miniatura */}
            <div className="mock-user">
              <span>DW</span>
              <div>
                Daniel William<small>Google Maps API</small>
              </div>
            </div>
          </aside>
          <div className="mock-dashboard">
            <div className="mock-topbar">
              <span>
                Humanizy Med / <b>Localização em tempo real</b>
              </span>
              <div>
                <span className="mock-avatar">DW</span>
              </div>
            </div>
            <div className="mock-heading">
              <div>
                <h4>Farmácias e hospitais próximos.</h4>
                <p>Busca rápida com rotas e pontos de atendimento via Google Maps API.</p>
              </div>
              <span>+ Localizar</span>
            </div>
            <div className="mock-stats">
              {[
                ['Hospitais', '24h', 'Atendimento médico'],
                ['Farmácias', 'Raio 3km', 'Unidades próximas'],
                ['Google Maps', 'API', 'Rotas integradas'],
              ].map(([label, value, note]) => (
                <div key={label}>
                  <small>{label}</small>
                  <strong>
                    {value}
                    <span>↗</span>
                  </strong>
                  <p>{note}</p>
                </div>
              ))}
            </div>
            <div className="mock-widgets">
              <div className="seat-panel">
                <div className="mock-panel-title">
                  Grade de cobertura <span>Maps API</span>
                </div>
                <div className="seat-grid">
                  {Array.from({ length: 48 }, (_, i) => (
                    <i
                      key={i}
                      className={i % 9 === 0 ? 'reserved-seat' : i % 5 === 0 ? 'empty-seat' : ''}
                    />
                  ))}
                </div>
              </div>
              <div className="utilization-panel">
                <div className="mock-panel-title">Categorias</div>
                {[
                  ['Hospitais', 82],
                  ['Farmácias 24h', 74],
                  ['Pronto-socorro', 68],
                ].map(([label, size]) => (
                  <div className="department-bar" key={label}>
                    <span>
                      {label}
                      <b>{size}%</b>
                    </span>
                    <div>
                      <i style={{ width: `${size}%` }} />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
      <span className="preview-label">INTERFACE STUDY / 01</span>
    </div>
  );
}

// Arte visual do projeto 02: Note Core (edite aqui os blocos e título visual da miniatura)
export function NoteCoreArt() {
  const columns = [
    {
      title: 'Contratos',
      count: 4,
      tasks: [
        { tag: 'BLOCO 01', title: 'Documentação fiscal', description: 'Arquivos organizados por setor.', color: 'blue' },
        { tag: 'BLOCO 02', title: 'Políticas internas', description: 'Versões centralizadas.', color: 'purple' },
      ],
    },
    {
      title: 'Operacional',
      count: 3,
      tasks: [
        { tag: 'BLOCO 03', title: 'Manuais e fluxos', description: 'Consulta rápida pela equipe.', color: 'green' },
        { tag: 'BLOCO 04', title: 'Relatórios mensais', description: 'Estrutura modular.', color: 'orange' },
      ],
    },
    {
      title: 'Arquivados',
      count: 6,
      tasks: [
        { tag: 'SEGURO', title: 'Base histórica', description: 'Armazenamento estruturado.', color: 'blue' },
      ],
    },
  ];
  return (
    <div className="project-art taskflow-art" aria-hidden="true">
      <div className="taskflow-art-title">
        <Layers3 size={25} />
        <span>note core</span>
        <span className="taskflow-motto">DOCUMENTOS EM BLOCOS ORGANIZADOS.</span>
      </div>
      <div className="browser-mock taskflow-mock">
        <BrowserBar title="note core / workspace empresarial" />
        <div className="taskflow-nav">
          <span>
            <FolderKanban size={14} /> Blocos Corporativos
          </span>
          <div>
            {/* Iniciais do autor no avatar da miniatura */}
            <span className="mock-avatar">DW</span>
          </div>
        </div>
        <div className="kanban-board">
          {columns.map((col, i) => (
            <div className="kanban-column" key={col.title}>
              <div className="kanban-title">
                {i === 2 ? <Check size={11} /> : <FileText size={10} />} {col.title}
                <span>{col.count}</span>
              </div>
              {col.tasks.map((task) => (
                <div className="kanban-task" key={task.title}>
                  <span className={`task-tag ${task.color}`}>{task.tag}</span>
                  <h5>{task.title}</h5>
                  <p>{task.description}</p>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
      <span className="preview-label">INTERFACE STUDY / 02</span>
    </div>
  );
}

// Arte visual do projeto 03: Alfabetiza IA (títulos e selos exibidos no cartão)
export function AlfabetizaArt() {
  return (
    <div className="project-art vision-art dw-study-art" aria-hidden="true">
      <div className="vision-topline">
        <span>
          <span className="record-dot" /> ALFABETIZA IA
        </span>
        <span>EDUCAÇÃO & INTELIGÊNCIA ARTIFICIAL</span>
      </div>
      <div className="dw-art-center">
        <div className="dw-art-badge">
          <BookOpen size={22} />
          <Sparkles size={16} />
        </div>
        <div className="dw-art-cards">
          <div>
            <small className="mono">LEITURA GUIADA</small>
            <strong>Apoio escolar durante a internação</strong>
          </div>
          <div>
            <small className="mono">ESTÍMULO ADAPTADO</small>
            <strong>Atividades lúdicas e acessíveis com IA</strong>
          </div>
        </div>
      </div>
      <div className="vision-hud">
        <span>
          <b>IA</b>APOIO EDUCACIONAL
        </span>
        <span>
          <b>100%</b>FOCO HUMANIZADO
        </span>
      </div>
      <span className="preview-label">EDUCATION STUDY / 03</span>
    </div>
  );
}

// Arte visual do projeto 04: Chatbot para WhatsApp (fluxo n8n + Docker)
export function WhatsappBotArt() {
  return (
    <div className="project-art vision-art dw-study-art" aria-hidden="true">
      <div className="vision-topline">
        <span>
          <span className="record-dot" /> CHATBOT WHATSAPP
        </span>
        <span>N8N · DOCKER · AUTOMAÇÃO</span>
      </div>
      <div className="dw-art-center">
        <div className="dw-art-flow">
          <span>
            <MessageSquare size={15} /> Mensagem WhatsApp
          </span>
          <i>→</i>
          <span>
            <Bot size={15} /> Fluxo n8n (Docker)
          </span>
          <i>→</i>
          <span>
            <Check size={15} /> Resposta automática
          </span>
        </div>
      </div>
      <div className="vision-hud">
        <span>
          <b>n8n</b>ORQUESTRAÇÃO
        </span>
        <span>
          <b>Docker</b>CONTAINERIZADO
        </span>
      </div>
      <span className="preview-label">AUTOMATION STUDY / 04</span>
    </div>
  );
}

// Arte visual do projeto 05: Análise da qualidade do ar (Python)
export function AirQualityArt() {
  return (
    <div className="project-art vision-art dw-study-art" aria-hidden="true">
      <div className="vision-topline">
        <span>
          <span className="record-dot" /> QUALIDADE DO AR
        </span>
        <span>PYTHON · INDICADORES AMBIENTAIS</span>
      </div>
      <div className="dw-art-center">
        <div className="dw-art-badge">
          <Wind size={22} />
          <BarChart3 size={16} />
        </div>
        <div className="dw-art-bars">
          {[42, 68, 54, 84, 61].map((h, i) => (
            <span key={i} style={{ height: `${h}%` }} />
          ))}
        </div>
      </div>
      <div className="vision-hud">
        <span>
          <b>Python</b>ANÁLISE AMBIENTAL
        </span>
        <span>
          <b>Dados</b>INDICADORES DO AR
        </span>
      </div>
      <span className="preview-label">PYTHON STUDY / 05</span>
    </div>
  );
}

// Arte visual do projeto 06: Análise de preços (Python)
export function PriceAnalysisArt() {
  return (
    <div className="project-art vision-art dw-study-art" aria-hidden="true">
      <div className="vision-topline">
        <span>
          <span className="record-dot" /> ANÁLISE DE PREÇOS
        </span>
        <span>PYTHON · CÁLCULOS E ORGANIZAÇÃO</span>
      </div>
      <div className="dw-art-center">
        <div className="dw-art-badge">
          <Calculator size={22} />
          <BarChart3 size={16} />
        </div>
        <div className="dw-art-cards">
          <div>
            <small className="mono">PROCESSAMENTO</small>
            <strong>Cálculos e comparação estruturada</strong>
          </div>
          <div>
            <small className="mono">ORGANIZAÇÃO</small>
            <strong>Apoio claro na leitura de valores</strong>
          </div>
        </div>
      </div>
      <div className="vision-hud">
        <span>
          <b>Python</b>CÁLCULOS ÁGEIS
        </span>
        <span>
          <b>Dados</b>PRECIFICAÇÃO
        </span>
      </div>
      <span className="preview-label">PYTHON STUDY / 06</span>
    </div>
  );
}

export default function ProjectArt({ id }) {
  switch (id) {
    case 'humanizy':
      return <HumanizyArt />;
    case 'notecore':
      return <NoteCoreArt />;
    case 'alfabetiza':
      return <AlfabetizaArt />;
    case 'whatsapp-bot':
      return <WhatsappBotArt />;
    case 'air-quality':
      return <AirQualityArt />;
    default:
      return <PriceAnalysisArt />;
  }
}
