import { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { ArrowDownToLine, ArrowUpRight, FileText, X } from 'lucide-react';
import { profile } from '../data';

export default function ResumeModal({ open, onClose, t }) {
  const dialog = useRef(null);

  useEffect(() => {
    if (!open) return;
    const element = dialog.current;
    const previousFocus = document.activeElement;
    element.showModal();
    document.documentElement.classList.add('modal-open');
    window.dispatchEvent(new CustomEvent('portfolio:modal', { detail: true }));
    return () => {
      if (element.open) element.close();
      document.documentElement.classList.remove('modal-open');
      window.dispatchEvent(new CustomEvent('portfolio:modal', { detail: false }));
      previousFocus?.focus({ preventScroll: true });
    };
  }, [open]);

  if (!open) return null;

  return createPortal(
    <dialog
      ref={dialog}
      className="project-dialog resume-dialog"
      aria-labelledby="resume-modal-title"
      onCancel={onClose}
      onClick={(event) => {
        if (event.target === dialog.current) onClose();
      }}
      data-lenis-prevent
    >
      <div className="dialog-content resume-dialog-content">
        <div className="dialog-top">
          <span className="mono">{t.resumeModal.kicker}</span>
          <button
            className="dialog-close"
            aria-label={t.resumeModal.close}
            onClick={onClose}
            autoFocus
          >
            <X size={21} />
          </button>
        </div>

        {/* Cabeçalho com a foto e título do currículo (foto e textos em src/data.js e src/i18n.js -> resumeModal) */}
        <div className="resume-identity-bar">
          <img
            className="resume-avatar"
            src={profile.photo}
            alt={t.about.photoAlt}
            width="64"
            height="64"
          />
          <div>
            <h2 id="resume-modal-title">{t.resumeModal.title}</h2>
            <p>{t.resumeModal.subtitle}</p>
          </div>
        </div>

        {/* Botões de download e abertura do PDF em nova aba (caminhos configurados em src/data.js) */}
        <div className="resume-actions-bar">
          <a
            className="button button-primary"
            href={profile.resume}
            download={profile.resumeFilename}
          >
            <ArrowDownToLine size={17} aria-hidden="true" />
            {t.resumeModal.download}
          </a>
          <a
            className="button button-outline"
            href={profile.resume}
            target="_blank"
            rel="noopener noreferrer"
          >
            <FileText size={16} aria-hidden="true" />
            {t.resumeModal.openNewTab}
            <ArrowUpRight size={15} aria-hidden="true" />
          </a>
        </div>

        {/* Visualizador embutido do currículo em PDF (sem barra de impressão) */}
        <div className="resume-pdf-frame">
          <iframe
            src={`${profile.resume}#toolbar=0&navpanes=0&scrollbar=1`}
            title={t.resumeModal.title}
          />
        </div>

        <p className="dialog-note">{t.resumeModal.noPrintNote}</p>
      </div>
    </dialog>,
    document.body,
  );
}
