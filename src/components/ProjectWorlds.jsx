import { useRef, useState } from 'react';
import {
  ArrowUpRight,
  Bot,
  Check,
  Hospital,
  MapPin,
  MessageSquare,
  Pill,
  RotateCcw,
  Send,
} from 'lucide-react';
import { projects } from '../data';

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
      <div className="office-stage world-stage">
        <div className="world-stage-label">
          <span>
            <i /> HUMANIZY MED / MAPS API DEMO
          </span>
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
            <i /> Farmácias & Hospitais
          </span>
          <span>Integração ilustrativa com Google Maps API</span>
        </div>
      </div>

      <div className="world-control-panel">
        <span className="world-eyebrow">01 / HUMANIZY MED</span>
        <h3>
          Saúde mais
          <br />
          <em>acessível.</em>
        </h3>
        <p>Filtre entre hospitais e farmácias para simular a busca rápida por unidades próximas.</p>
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

const INITIAL_BLOCKS = [
  { id: 'b1', title: 'Contrato Social', tag: 'JURÍDICO', column: 0 },
  { id: 'b2', title: 'Planilha de Custos', tag: 'FINANCEIRO', column: 1 },
  { id: 'b3', title: 'Manual Operacional', tag: 'PROCESSOS', column: 2 },
];
const BLOCK_COLUMNS = ['Entrada', 'Organizando', 'Arquivado'];

function NoteCoreWorld() {
  const [blocks, setBlocks] = useState(INITIAL_BLOCKS);
  const [message, setMessage] = useState('Mova os blocos entre colunas para testar o fluxo.');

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
        <p>Demonstração interativa de organização documental empresarial por blocos modulares.</p>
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

const BOT_PROMPTS = [
  {
    q: 'Quais horários de atendimento?',
    a: 'Fluxo n8n acionado via Docker: atendimento automatizado disponível 24h com triagem inteligente.',
  },
  {
    q: 'Como enviar um documento?',
    a: 'Fluxo n8n: recebi sua solicitação e encaminhei as instruções automáticas para anexo.',
  },
  {
    q: 'Falar com suporte técnico',
    a: 'Fluxo n8n: ticket registrado e conversa direcionada com contexto completo.',
  },
];

function ChatbotWorld() {
  const [step, setStep] = useState(0);
  const current = BOT_PROMPTS[step];

  return (
    <div className="world-layout">
      <div className="world-stage bot-stage">
        <div className="world-stage-label">
          <span>
            <i /> WHATSAPP BOT / N8N + DOCKER
          </span>
          <span>FLUXO ATIVO</span>
        </div>
        <div className="bot-chat-preview">
          <div className="bot-msg bot-msg-user">
            <MessageSquare size={14} />
            <span>{current.q}</span>
          </div>
          <div className="bot-msg bot-msg-reply">
            <Bot size={15} />
            <span>{current.a}</span>
          </div>
        </div>
      </div>

      <div className="world-control-panel">
        <span className="world-eyebrow">03 / CHATBOT PARA WHATSAPP</span>
        <h3>
          Automação
          <br />
          <em>conversacional.</em>
        </h3>
        <p>Selecione uma mensagem de exemplo para simular o fluxo orquestrado via n8n e Docker.</p>
        <div className="bot-prompt-list">
          {BOT_PROMPTS.map((item, i) => (
            <button
              key={item.q}
              type="button"
              className="world-secondary"
              aria-pressed={step === i}
              onClick={() => setStep(i)}
            >
              <Send size={13} /> {item.q}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function ProjectWorlds({ t, onSelectProject }) {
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
      <div className="world-tabs" role="tablist" aria-label={t.projects.worldsTop}>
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
        {world === 0 ? <HumanizyWorld /> : world === 1 ? <NoteCoreWorld /> : <ChatbotWorld />}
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
