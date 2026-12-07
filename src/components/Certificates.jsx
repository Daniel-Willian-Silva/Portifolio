import { useEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import {
  ArrowUpRight,
  Award,
  Calendar,
  Clock,
  Expand,
  FileText,
  GraduationCap,
  X,
} from 'lucide-react';
import { certificates } from '../data';
import { SectionLabel } from './UI';

// Ordem dos botões de filtro por área (os nomes exibidos ficam em src/i18n.js -> certificates.categories).
// Os dados de cada certificado ficam em src/data.js -> certificates.
const CATEGORY_ORDER = [
  'all',
  'events',
  'programming',
  'ai',
  'data',
  'tech',
  'languages',
];

function CertificateModal({ cert, onClose, t }) {
  const dialog = useRef(null);

  useEffect(() => {
    if (!cert) return;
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
  }, [cert]);

  if (!cert) return null;

  return createPortal(
    <dialog
      ref={dialog}
      className="project-dialog certificate-dialog"
      aria-labelledby="certificate-modal-title"
      onCancel={onClose}
      onClick={(event) => {
        if (event.target === dialog.current) onClose();
      }}
      data-lenis-prevent
    >
      <div className="dialog-content">
        <div className="dialog-top">
          <span className="mono">{t.certificates.categories[cert.category]}</span>
          <button
            className="dialog-close"
            aria-label={t.certificates.closeModal}
            onClick={onClose}
            autoFocus
          >
            <X size={21} />
          </button>
        </div>

        <div className="dialog-heading">
          <span className="mono">
            {cert.institution} · {t.certificates.dates[cert.dateKey]}
            {cert.hours ? ` · ${cert.hours}` : ''}
          </span>
          <h2 id="certificate-modal-title">{cert.title}</h2>
        </div>

        {cert.file && cert.fileType === 'image' && (
          <div className="certificate-full-preview">
            <img src={cert.file} alt={`${cert.title} — ${cert.institution}`} />
          </div>
        )}

        {cert.file && cert.fileType === 'pdf' && (
          <div className="resume-pdf-frame certificate-pdf-frame">
            <iframe src={cert.file} title={`${cert.title} — ${cert.institution}`} />
          </div>
        )}

        {cert.file && (
          <div className="dialog-actions">
            <a
              className="button button-primary"
              href={cert.file}
              target="_blank"
              rel="noopener noreferrer"
            >
              {t.certificates.openFull}
              <ArrowUpRight size={17} aria-hidden="true" />
            </a>
          </div>
        )}
      </div>
    </dialog>,
    document.body,
  );
}

export default function Certificates({ t }) {
  const [category, setCategory] = useState('all');
  const [selectedCert, setSelectedCert] = useState(null);

  // Ordena automaticamente os certificados do mais recente para o mais antigo (campo sortKey em src/data.js)
  const sorted = useMemo(
    () =>
      [...certificates]
        .sort((a, b) => b.sortKey.localeCompare(a.sortKey))
        .filter((item) => category === 'all' || item.category === category),
    [category],
  );

  return (
    <section
      id="certificates"
      className="certificates section-shell"
      aria-labelledby="certificates-title"
    >
      <div className="section-heading" data-reveal>
        <div>
          <SectionLabel number="05">{t.certificates.sectionLabel}</SectionLabel>
          <h2 id="certificates-title">
            {t.certificates.headingTop}
            <span className="serif-accent">{t.certificates.headingAccent}</span>
          </h2>
        </div>
        <p>{t.certificates.copy}</p>
      </div>

      <div
        className="certificate-filters"
        role="group"
        aria-label={t.certificates.sectionLabel}
        data-reveal
      >
        {CATEGORY_ORDER.map((key) => {
          const count =
            key === 'all'
              ? certificates.length
              : certificates.filter((c) => c.category === key).length;
          return (
            <button
              key={key}
              type="button"
              className={`certificate-filter-btn ${category === key ? 'is-active' : ''}`}
              aria-pressed={category === key}
              onClick={() => setCategory(key)}
            >
              <span>{t.certificates.categories[key]}</span>
              <span className="mono">{count}</span>
            </button>
          );
        })}
      </div>

      <div className="certificate-grid" data-reveal>
        {sorted.map((cert) => (
          <article className="certificate-card" key={cert.id}>
            <div className="certificate-card-top">
              <span className="certificate-cat mono">
                {t.certificates.categories[cert.category]}
              </span>
              <span className="certificate-icon" aria-hidden="true">
                {cert.association === 'upinfor' ? <GraduationCap size={18} /> : <Award size={18} />}
              </span>
            </div>

            {/* Pré-visualização automática caso você tenha adicionado o arquivo (PDF ou imagem) em src/data.js */}
            {cert.file && (
              <div className="certificate-thumb">
                {cert.fileType === 'image' ? (
                  <img
                    src={cert.file}
                    alt={`${cert.title} — ${cert.institution}`}
                    loading="lazy"
                  />
                ) : (
                  <div className="certificate-pdf-thumb">
                    <FileText size={26} aria-hidden="true" />
                    <span className="mono">PDF</span>
                  </div>
                )}
              </div>
            )}

            <div className="certificate-body">
              <h3>{cert.title}</h3>
              <p className="certificate-institution">{cert.institution}</p>

              <div className="certificate-meta mono">
                <span>
                  <Calendar size={12} aria-hidden="true" />
                  {t.certificates.completedAt}: {t.certificates.dates[cert.dateKey]}
                </span>
                {cert.hours && (
                  <span>
                    <Clock size={12} aria-hidden="true" />
                    {t.certificates.workload}: {cert.hours}
                  </span>
                )}
              </div>

              {/* Exibe observação extra para cursos vinculados à formação na UPinfor */}
              {cert.association === 'upinfor' && (
                <p className="certificate-association">{t.certificates.linkedUpinfor}</p>
              )}
            </div>

            <div className="certificate-footer">
              {cert.file ? (
                <>
                  <button
                    type="button"
                    className="inline-link"
                    onClick={() => setSelectedCert(cert)}
                  >
                    <Expand size={14} aria-hidden="true" />
                    {t.certificates.openPreview}
                  </button>
                  <a
                    className="inline-link"
                    href={cert.file}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {t.certificates.openFull}
                    <ArrowUpRight size={14} aria-hidden="true" />
                  </a>
                </>
              ) : (
                <span className="certificate-pending mono">{t.certificates.pendingFile}</span>
              )}
            </div>
          </article>
        ))}
      </div>

      <CertificateModal
        cert={selectedCert}
        onClose={() => setSelectedCert(null)}
        t={t}
      />
    </section>
  );
}
