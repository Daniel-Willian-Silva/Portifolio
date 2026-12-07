import { Component, lazy, Suspense, useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { ArrowRight, ChevronLeft, Pause, Play, X } from 'lucide-react';
import { profile, projects } from '../data';
import '../story.css';

const StoryScene = lazy(() => import('./StoryScene'));

class SceneBoundary extends Component {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  render() {
    return this.state.failed ? (
      <div className="story-fallback" aria-hidden="true">
        ◇
      </div>
    ) : (
      this.props.children
    );
  }
}

export default function StoryMode({ accent, reducedMotion, onClose, t }) {
  const dialog = useRef(null);
  const [route, setRoute] = useState(null);
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [hidden, setHidden] = useState(document.hidden);
  const [elapsed, setElapsed] = useState(0);

  // Capítulos da apresentação interativa (Modo História).
  // Nomes dos projetos vêm de src/data.js e os textos vêm de src/i18n.js -> story e projects.items.
  const chapters = {
    origin: {
      label: '01 / OLINDA · PE', // Localização de abertura
      title: t.story.originTitle,
      copy: t.story.originCopy,
      duration: 12,
    },
    choice: {
      label: '02 / CAMINHOS',
      title: t.story.choiceTitle,
      copy: t.story.choiceCopy,
    },
    humanizy: {
      label: '01 / HUMANIZY MED',
      title: projects[0].name,
      copy: t.projects.items.humanizy.description,
      duration: 14,
      project: 0,
    },
    notecore: {
      label: '02 / NOTE CORE',
      title: projects[1].name,
      copy: t.projects.items.notecore.description,
      duration: 14,
      project: 1,
    },
    alfabetiza: {
      label: '03 / ALFABETIZA IA',
      title: projects[2].name,
      copy: t.projects.items.alfabetiza.description,
      duration: 14,
      project: 2,
    },
    whatsapp: {
      label: '04 / CHATBOT WHATSAPP',
      title: projects[3].name,
      copy: t.projects.items['whatsapp-bot'].description,
      duration: 14,
      project: 3,
    },
    finale: {
      label: 'DANIEL WILLIAM', // Nome exibido no encerramento
      title: t.story.finaleTitle,
      copy: t.story.finaleCopy,
      duration: 10,
    },
  };

  const sequence =
    route === 'automation'
      ? ['origin', 'choice', 'whatsapp', 'humanizy', 'notecore', 'finale']
      : ['origin', 'choice', 'humanizy', 'notecore', 'alfabetiza', 'finale'];
  const scene = sequence[index];
  const chapter = chapters[scene];
  const active = !paused && !hidden && !reducedMotion && scene !== 'choice' && scene !== 'finale';

  useEffect(() => {
    const element = dialog.current;
    const previous = document.activeElement;
    element.showModal();
    document.documentElement.classList.add('modal-open');
    window.dispatchEvent(new CustomEvent('portfolio:modal', { detail: true }));
    const visibility = () => setHidden(document.hidden);
    document.addEventListener('visibilitychange', visibility);
    return () => {
      element.close();
      document.removeEventListener('visibilitychange', visibility);
      document.documentElement.classList.remove('modal-open');
      window.dispatchEvent(new CustomEvent('portfolio:modal', { detail: false }));
      previous?.focus({ preventScroll: true });
    };
  }, []);

  useEffect(() => {
    setElapsed(0);
  }, [index, route]);

  useEffect(() => {
    if (!active) return;
    let last = performance.now();
    const timer = setInterval(() => {
      const now = performance.now();
      const delta = Math.min((now - last) / 1000, 0.3);
      last = now;
      setElapsed((value) => value + delta);
    }, 100);
    return () => clearInterval(timer);
  }, [active, index]);

  useEffect(() => {
    if (active && elapsed >= chapter.duration) {
      setElapsed(0);
      setIndex((value) => Math.min(value + 1, 5));
    }
  }, [active, elapsed, chapter.duration]);

  function contact() {
    onClose();
    requestAnimationFrame(() => {
      document.getElementById('contact')?.scrollIntoView({ behavior: 'instant' });
      document.querySelector('#contact a[href^="mailto:"]')?.focus({ preventScroll: true });
    });
  }

  return createPortal(
    <dialog
      className="story-dialog"
      ref={dialog}
      aria-labelledby="story-title"
      data-lenis-prevent
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
    >
      <div className="story-film" data-scene={scene}>
        <div className="story-cut" key={`cut-${scene}`} aria-hidden="true" />
        <div className="story-visual" aria-hidden="true">
          <SceneBoundary>
            <Suspense fallback={<div className="story-fallback">◇</div>}>
              <StoryScene
                scene={scene}
                accent={accent}
                reducedMotion={reducedMotion}
                playing={!paused && !hidden && !reducedMotion}
              />
            </Suspense>
          </SceneBoundary>
        </div>
        <div className="story-vignette" aria-hidden="true" />
        <header className="story-header">
          <span>
            {t.story.header}
            <small>{t.story.sub}</small>
          </span>
          <button onClick={onClose} aria-label="Close Story Mode" autoFocus>
            <X size={22} />
          </button>
        </header>
        <div className="story-copy" key={scene} aria-live="polite" aria-atomic="true">
          <p className="story-kicker">{chapter.label}</p>
          <h2 id="story-title">{chapter.title}</h2>
          <p className="story-description">{chapter.copy}</p>
          {scene === 'choice' && (
            <div className="story-paths">
              <button
                onClick={() => {
                  setRoute('web');
                  setIndex(2);
                }}
              >
                <span>{t.story.path1Label}</span>
                <strong>
                  {t.story.path1Title} <ArrowRight size={20} />
                </strong>
                <small>{t.story.path1Sub}</small>
              </button>
              <button
                onClick={() => {
                  setRoute('automation');
                  setIndex(2);
                }}
              >
                <span>{t.story.path2Label}</span>
                <strong>
                  {t.story.path2Title} <ArrowRight size={20} />
                </strong>
                <small>{t.story.path2Sub}</small>
              </button>
            </div>
          )}
          {/* Link para o GitHub do projeto destacado no capítulo atual (src/data.js -> projects) */}
          {chapter.project !== undefined && (
            <a
              className="story-project"
              href={projects[chapter.project].github}
              target="_blank"
              rel="noopener noreferrer"
            >
              {projects[chapter.project].name} <ArrowRight size={16} />
            </a>
          )}
          {scene === 'finale' && (
            <div className="story-final-actions">
              <button onClick={contact}>
                {t.story.contactBtn} <ArrowRight size={18} />
              </button>
              {/* Link principal do perfil no GitHub (src/data.js -> profile.github) */}
              <a href={profile.github} target="_blank" rel="noopener noreferrer">
                {t.story.githubBtn}
              </a>
              <button
                onClick={() => {
                  setIndex(0);
                  setRoute(null);
                  setPaused(false);
                }}
              >
                {t.story.replayBtn}
              </button>
            </div>
          )}
        </div>
        <footer className="story-controls">
          <div className="story-progress" role="group" aria-label={`Chapter ${index + 1} of 6`}>
            {sequence.map((key, i) => (
              <span key={key} className={i < index ? 'complete' : ''}>
                <i
                  style={{
                    transform: `scaleX(${i < index ? 1 : i === index ? Math.max(0.04, Math.min(1, elapsed / (chapter.duration || 1))) : 0})`,
                  }}
                />
              </span>
            ))}
          </div>
          <div className="story-control-row">
            {/* Etiqueta fixa no rodapé do Modo História */}
            <span className="story-route">DW · PORTFOLIO STORY</span>
            <div>
              <button
                onClick={() => setIndex((value) => Math.max(0, value - 1))}
                disabled={index === 0}
                aria-label="Previous chapter"
              >
                <ChevronLeft size={19} />
              </button>
              {!reducedMotion && (
                <button
                  onClick={() => setPaused((value) => !value)}
                  aria-label={paused ? 'Play' : 'Pause'}
                  aria-pressed={paused}
                >
                  {paused ? <Play size={18} /> : <Pause size={18} />}
                </button>
              )}
              {scene !== 'choice' && scene !== 'finale' && (
                <button onClick={() => setIndex((value) => value + 1)} aria-label="Next chapter">
                  <ArrowRight size={20} />
                </button>
              )}
            </div>
          </div>
        </footer>
      </div>
    </dialog>,
    document.body,
  );
}
