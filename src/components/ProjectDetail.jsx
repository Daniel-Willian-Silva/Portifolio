import { useEffect, useRef } from 'react';
import { X } from 'lucide-react';
import { Github } from './BrandIcons';
import ProjectArt from './ProjectArt';
import { ExternalLink } from './UI';

export default function ProjectDetail({ project, onClose, t }) {
  const dialog = useRef(null);
  const copy = t.projects.items[project.id];

  useEffect(() => {
    const element = dialog.current;
    const previousFocus = document.activeElement;
    element.showModal();
    document.documentElement.classList.add('modal-open');
    window.dispatchEvent(new CustomEvent('portfolio:modal', { detail: true }));
    return () => {
      element.close();
      document.documentElement.classList.remove('modal-open');
      window.dispatchEvent(new CustomEvent('portfolio:modal', { detail: false }));
      previousFocus?.focus({ preventScroll: true });
    };
  }, []);

  return (
    <dialog
      ref={dialog}
      className="project-dialog"
      aria-labelledby="detail-title"
      onCancel={onClose}
      onClick={(event) => {
        if (event.target === dialog.current) onClose();
      }}
      data-lenis-prevent
    >
      <div className="dialog-content">
        <div className="dialog-top">
          <span className="mono">PROJECT {project.number}</span>
          <button
            className="dialog-close"
            aria-label="Close"
            onClick={onClose}
            autoFocus
          >
            <X size={21} />
          </button>
        </div>
        <div className="dialog-heading">
          <span className="mono">{copy.category}</span>
          <h2 id="detail-title">
            {project.name}
            <span>.</span>
          </h2>
          <p>{copy.fullName}</p>
        </div>
        <ProjectArt id={project.id} />
        <div className="dialog-metrics">
          {copy.metrics.map((metric) => (
            <div key={metric.label}>
              <strong>{metric.value}</strong>
              <span>{metric.label}</span>
            </div>
          ))}
        </div>
        <div className="case-study-text">
          {[
            ['01', copy.challenge],
            ['02', copy.approach],
            ['03', copy.outcome],
          ].map(([num, text], i) => (
            <div key={num}>
              <span className="mono">{num}</span>
              <div>
                {/* Títulos das 3 etapas exibidas na janela de detalhes do projeto */}
                <h3>{['Desafio / Objetivo', 'Abordagem', 'Resultado'][i]}</h3>
                <p>{text}</p>
              </div>
            </div>
          ))}
        </div>
        <div className="tech-tags">
          {project.stack.map((tech) => (
            <span key={tech}>{tech}</span>
          ))}
        </div>
        <div className="dialog-actions">
          {/* Link para o repositório deste projeto no GitHub (configurado em src/data.js) */}
          <ExternalLink className="button button-primary" href={project.github}>
            <Github size={17} />
            {t.projects.githubLabel}
          </ExternalLink>
        </div>
      </div>
    </dialog>
  );
}
