import { useEffect, useRef, useState } from 'react';
import {
  ArrowDownToLine,
  ArrowUpRight,
  Bot,
  Check,
  FileText,
  Hospital,
  Mail,
  MapPin,
  MessageCircle,
  Pill,
  RotateCcw,
  Send,
} from 'lucide-react';
import { profile, projects } from '../data';

// Locais exibidos no mapa interativo do projeto Humanizy Med (altere nomes, tipos ou bairros aqui se desejar)
const HEALTH_PLACES = [
  { id: 0, name: 'Hospital Tricentenário', type: 'hospital', area: 'Bairro Novo · Olinda' },
  { id: 1, name: 'Farmácia Central 24h', type: 'pharmacy', area: 'Casa Caiada · Olinda' },
  { id: 2, name: 'UPA Olinda', type: 'hospital', area: 'Jardim Atlântico · Olinda' },
  { id: 3, name: 'Drogaria Saúde Norte', type: 'pharmacy', area: 'Rio Doce · Olinda' },
  { id: 4, name: 'Pronto Atendimento PE', type: 'hospital', area: 'Peixinhos · Olinda' },
  { id: 5, name: 'Farmácia Popular Bem-Estar', type: 'pharmacy', area: 'Sítio Histórico · Olinda' },
];

function HumanizyWorld() {
  const [filter, setFilter] = useState('all');
  const [selected, setSelected] = useState(0);

  const visiblePlaces = HEALTH_PLACES.filter((p) => filter === 'all' || p.type === filter);
  const current = HEALTH_PLACES[selected] || visiblePlaces[0];

  return (
    <div className="world-layout">
      <div className="office-stage world-stage humanizy-stage">
        <div className="world-stage-label">
          <span>
            <i /> HUMANIZY MED / GOOGLE MAPS API
          </span>
          {/* Cidade exibida no cabeçalho do mapa interativo */}
          <span>OLINDA · PE</span>
        </div>
        <div className="humanizy-map-demo">
          {visiblePlaces.map((place) => (
            <button
              key={place.id}
              type="button"
              className={`humanizy-pin ${selected === place.id ? 'is-selected' : ''}`}
              onClick={() => setSelected(place.id)}
            >
              {place.type === 'hospital' ? <Hospital size={15} /> : <Pill size={15} />}
              <div>
                <strong>{place.name}</strong>
                <small>{place.area}</small>
              </div>
            </button>
          ))}
        </div>
        <div className="office-legend">
          <span>
            <i /> Farmácias &amp; Hospitais
          </span>
          <span>Localização via Google Maps API</span>
        </div>
      </div>

      <div className="world-control-panel">
        <span className="world-eyebrow">01 / HUMANIZY MED</span>
        <h3>
          Saúde mais
          <br />
          <em>acessível.</em>
        </h3>
        <p>Filtre entre hospitais e farmácias para encontrar unidades de atendimento próximas.</p>
        <div className="department-controls" role="group" aria-label="Filtrar estabelecimentos">
          {[
            ['all', 'Todos'],
            ['hospital', 'Hospitais'],
            ['pharmacy', 'Farmácias'],
          ].map(([key, label]) => (
            <button
              key={key}
              type="button"
              aria-pressed={filter === key}
              onClick={() => {
                setFilter(key);
                const first = HEALTH_PLACES.find((p) => key === 'all' || p.type === key);
                if (first) setSelected(first.id);
              }}
            >
              {label}
            </button>
          ))}
        </div>
        <div className="desk-inspector">
          <span>
            <MapPin size={16} /> SELECIONADO
          </span>
          <strong>{current.name}</strong>
          <small>{current.area}</small>
        </div>
      </div>
    </div>
  );
}

// Documentos e colunas iniciais do painel interativo Note Core (edite os nomes dos arquivos/etapas aqui)
const INITIAL_BLOCKS = [
  { id: 'b1', title: 'Contrato Social', tag: 'JURÍDICO', column: 0 },
  { id: 'b2', title: 'Planilha de Custos', tag: 'FINANCEIRO', column: 1 },
  { id: 'b3', title: 'Manual Operacional', tag: 'PROCESSOS', column: 2 },
];
const BLOCK_COLUMNS = ['Entrada', 'Organizando', 'Arquivado'];

function NoteCoreWorld() {
  const [blocks, setBlocks] = useState(INITIAL_BLOCKS);
  const [message, setMessage] = useState('Mova os blocos entre colunas para organizar os documentos.');

  function move(id, column) {
    const block = blocks.find((b) => b.id === id);
    if (!block || block.column === column) return;
    setBlocks((items) => items.map((item) => (item.id === id ? { ...item, column } : item)));
    setMessage(`${block.title} movido para ${BLOCK_COLUMNS[column]}.`);
  }

  return (
    <div className="task-world">
      <div className="task-world-heading">
        <div>
          <span className="world-eyebrow">02 / NOTE CORE</span>
          <h3>
            Documentos em <em>blocos.</em>
          </h3>
        </div>
        <p>Organização documental empresarial estruturada em blocos modulares.</p>
      </div>
      <div className="interactive-board">
        {BLOCK_COLUMNS.map((name, column) => (
          <section key={name} className="interactive-column" aria-label={name}>
            <h4>
              <i />
              {name}
              <span>{blocks.filter((b) => b.column === column).length}</span>
            </h4>
            <div className="task-drop-area">
              {blocks
                .filter((b) => b.column === column)
                .map((block) => (
                  <div key={block.id} className="interactive-task">
                    <span className="task-demo-tag">
                      {block.tag}
                      {column === 2 && <Check size={13} />}
                    </span>
                    <h5>{block.title}</h5>
                    <label>
                      Mover para
                      <select
                        aria-label={`Mover ${block.title}`}
                        value={column}
                        onChange={(e) => move(block.id, Number(e.target.value))}
                      >
                        {BLOCK_COLUMNS.map((label, i) => (
                          <option value={i} key={label}>
                            {label}
                          </option>
                        ))}
                      </select>
                    </label>
                  </div>
                ))}
            </div>
          </section>
        ))}
      </div>
      <div className="task-world-footer">
        <p role="status">{message}</p>
        <button
          type="button"
          className="world-reset"
          onClick={() => {
            setBlocks(INITIAL_BLOCKS);
            setMessage('Blocos restaurados.');
          }}
        >
          <RotateCcw size={12} /> Resetar blocos
        </button>
      </div>
    </div>
  );
}

// Identifica palavras-chave digitadas pelo visitante no chat e relaciona com as 3 perguntas principais (why, resume, contact)
function matchPromptByInput(text, prompts) {
  const normalized = text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');

  if (
    /curricul|resume|\bcv\b|\bpdf\b|lebenslauf|резюме|document|envi/.test(normalized)
  ) {
    return prompts.find((p) => p.id === 'resume') || prompts[1];
  }
  if (
    /convers|contat|contact|whats|email|e-mail|mail|linkedin|github|falar|talk|telefon|call|поговор|связ|kontak/.test(
      normalized,
    )
  ) {
    return prompts.find((p) => p.id === 'contact') || prompts[2];
  }
  if (
    /escolh|por que|porque|why|warum|perche|почему|diferenc|habilid|stack|skill|perfil|daniel/.test(
      normalized,
    )
  ) {
    return prompts.find((p) => p.id === 'why') || prompts[0];
  }
  return null;
}

// Espaço interativo do Chatbot WhatsApp — perguntas e respostas editáveis em src/i18n.js -> projects.whatsappBot
function ChatbotWorld({ t, onOpenResume }) {
  const botCopy = t.projects.whatsappBot;
  const prompts = botCopy.prompts;
  const threadRef = useRef(null);
  const [draft, setDraft] = useState('');
  const [activePromptId, setActivePromptId] = useState(null);
  const [messages, setMessages] = useState(() => [
    { id: 'welcome', sender: 'bot', text: botCopy.welcome, type: 'welcome' },
  ]);

  useEffect(() => {
    setMessages([{ id: 'welcome', sender: 'bot', text: botCopy.welcome, type: 'welcome' }]);
    setActivePromptId(null);
  }, [botCopy.welcome]);

  useEffect(() => {
    const el = threadRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [messages]);

  function askPrompt(prompt) {
    const stamp = Date.now();
    setActivePromptId(prompt.id);
    setMessages((prev) => [
      ...prev,
      { id: `u-${stamp}`, sender: 'user', text: prompt.question },
      {
        id: `b-${stamp}`,
        sender: 'bot',
        text: prompt.answer,
        type: prompt.type || 'text',
      },
    ]);
  }

  function handleSubmit(event) {
    event.preventDefault();
    const trimmed = draft.trim();
    if (!trimmed) return;
    setDraft('');

    const matched = matchPromptByInput(trimmed, prompts);
    const stamp = Date.now();
    if (matched) {
      setActivePromptId(matched.id);
      setMessages((prev) => [
        ...prev,
        { id: `u-${stamp}`, sender: 'user', text: trimmed },
        {
          id: `b-${stamp}`,
          sender: 'bot',
          text: matched.answer,
          type: matched.type || 'text',
        },
      ]);
      return;
    }

    setActivePromptId(null);
    setMessages((prev) => [
      ...prev,
      { id: `u-${stamp}`, sender: 'user', text: trimmed },
      {
        id: `b-${stamp}`,
        sender: 'bot',
        text: botCopy.fallbackAnswer,
        type: 'fallback',
      },
    ]);
  }

  function resetConversation() {
    setActivePromptId(null);
    setMessages([{ id: 'welcome', sender: 'bot', text: botCopy.welcome, type: 'welcome' }]);
  }

  return (
    <div className="world-layout">
      <div className="world-stage bot-stage">
        <div className="bot-header-bar">
          <div className="bot-header-identity">
            <span className="bot-avatar" aria-hidden="true">
              <MessageCircle size={16} />
            </span>
            <div>
              <strong>{botCopy.headerTitle}</strong>
              <span>
                <i /> {botCopy.statusOnline}
              </span>
            </div>
          </div>
          <button
            type="button"
            className="bot-clear-btn"
            onClick={resetConversation}
            title={botCopy.resetLabel}
            aria-label={botCopy.resetLabel}
          >
            <RotateCcw size={13} />
          </button>
        </div>

        <div className="bot-messages" ref={threadRef} aria-live="polite">
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`bot-msg ${msg.sender === 'user' ? 'bot-msg-user' : 'bot-msg-reply'}`}
            >
              {msg.sender === 'bot' && <Bot size={15} className="bot-msg-icon" aria-hidden="true" />}
              <div className="bot-msg-content">
                <p>{msg.text}</p>

                {/* Quando a pergunta for sobre currículo, exibe botões para visualizar e baixar o PDF (src/data.js -> profile.resume) */}
                {msg.type === 'resume' && (
                  <div className="bot-msg-actions">
                    <button
                      type="button"
                      className="bot-action-btn is-primary"
                      onClick={onOpenResume}
                    >
                      <FileText size={14} aria-hidden="true" />
                      {botCopy.viewResumeBtn}
                    </button>
                    <a
                      className="bot-action-btn"
                      href={profile.resume}
                      download={profile.resumeFilename}
                    >
                      <ArrowDownToLine size={14} aria-hidden="true" />
                      {botCopy.downloadResumeBtn}
                    </a>
                  </div>
                )}

                {/* Quando a pergunta for sobre contato, exibe os links reais configurados em src/data.js -> profile */}
                {msg.type === 'contact' && (
                  <div className="bot-msg-actions">
                    <a
                      className="bot-action-btn is-primary"
                      href={profile.whatsapp}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <MessageCircle size={14} aria-hidden="true" />
                      WhatsApp
                    </a>
                    <a className="bot-action-btn" href={`mailto:${profile.email}`}>
                      <Mail size={14} aria-hidden="true" />
                      E-mail
                    </a>
                    <a
                      className="bot-action-btn"
                      href={profile.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      LinkedIn
                      <ArrowUpRight size={13} aria-hidden="true" />
                    </a>
                    <a
                      className="bot-action-btn"
                      href={profile.github}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      GitHub
                      <ArrowUpRight size={13} aria-hidden="true" />
                    </a>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>

        <form className="bot-composer" onSubmit={handleSubmit}>
          <input
            type="text"
            value={draft}
            onChange={(event) => setDraft(event.target.value)}
            placeholder={botCopy.placeholder}
            aria-label={botCopy.placeholder}
          />
          <button type="submit" aria-label={botCopy.sendLabel}>
            <Send size={14} aria-hidden="true" />
          </button>
        </form>
      </div>

      <div className="world-control-panel">
        <span className="world-eyebrow">03 / CHATBOT WHATSAPP</span>
        <h3>
          {botCopy.panelTitleTop}
          <br />
          <em>{botCopy.panelTitleAccent}</em>
        </h3>
        <p>{botCopy.panelDesc}</p>
        <span className="world-eyebrow bot-quick-label">{botCopy.quickLabel}</span>
        <div className="bot-prompt-list">
          {prompts.map((item) => (
            <button
              key={item.id}
              type="button"
              className={`world-secondary ${activePromptId === item.id ? 'is-active' : ''}`}
              aria-pressed={activePromptId === item.id}
              onClick={() => askPrompt(item)}
            >
              <Send size={13} aria-hidden="true" />
              <span>{item.question}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function ProjectWorlds({ t, onSelectProject, onOpenResume }) {
  const [world, setWorld] = useState(0);
  const tabs = useRef([]);
  const worldProjects = [projects[0], projects[1], projects[3]];

  function keyboard(event, index) {
    let next;
    if (event.key === 'ArrowRight') next = (index + 1) % 3;
    else if (event.key === 'ArrowLeft') next = (index + 2) % 3;
    else if (event.key === 'Home') next = 0;
    else if (event.key === 'End') next = 2;
    else return;
    event.preventDefault();
    setWorld(next);
    tabs.current[next]?.focus();
  }

  return (
    <div className="project-worlds" id="workspace">
      <div className="worlds-top">
        <span className="world-eyebrow">{t.projects.worldsTop}</span>
        <span>{t.projects.worldsSub}</span>
      </div>
      {/* Projetos conectados às 3 abas interativas (índices do array projects em src/data.js) */}
      <div className="world-tabs" role="tablist" aria-label={t.projects.worldsTop}>
        {/* Nomes exibidos nas abas do espaço interativo */}
        {['Humanizy Med', 'Note Core', 'Chatbot WhatsApp'].map((name, i) => (
          <button
            key={name}
            ref={(node) => (tabs.current[i] = node)}
            id={`world-tab-${i}`}
            role="tab"
            aria-selected={world === i}
            aria-controls="world-panel"
            tabIndex={world === i ? 0 : -1}
            onKeyDown={(event) => keyboard(event, i)}
            onClick={() => setWorld(i)}
          >
            <span>0{i + 1}</span>
            {name}
            <ArrowUpRight size={15} />
          </button>
        ))}
      </div>
      <div
        id="world-panel"
        role="tabpanel"
        aria-labelledby={`world-tab-${world}`}
        tabIndex={0}
        key={world}
      >
        {world === 0 ? (
          <HumanizyWorld />
        ) : world === 1 ? (
          <NoteCoreWorld />
        ) : (
          <ChatbotWorld t={t} onOpenResume={onOpenResume} />
        )}
      </div>
      <div className="worlds-bottom">
        <span>
          {t.projects.worldsBottom} <strong>{worldProjects[world].name}</strong>
        </span>
        <button
          type="button"
          className="inline-link"
          onClick={() => onSelectProject(worldProjects[world])}
        >
          {t.projects.worldsViewDetails} <ArrowUpRight size={15} />
        </button>
      </div>
    </div>
  );
}
