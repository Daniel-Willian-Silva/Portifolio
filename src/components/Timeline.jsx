import { ArrowDownToLine, ArrowUpRight, FileText, GraduationCap } from 'lucide-react';
import { profile } from '../data';
import { SectionLabel } from './UI';

export default function Timeline({ t, onOpenResume }) {
  return (
    <section id="journey" className="journey section-shell" aria-labelledby="journey-title">
      <div className="journey-left" data-reveal>
        <SectionLabel number="03">{t.journey.sectionLabel}</SectionLabel>
        <h2 id="journey-title">
          {t.journey.headingTop}
          <br />
          <span className="text-muted">{t.journey.headingMuted}</span>
        </h2>
        <p>{t.journey.copy}</p>
        {/* Botões para abrir ou baixar o currículo em PDF (caminho em src/data.js -> profile.resume) */}
        <div className="journey-resume-actions">
          <button type="button" className="inline-link" onClick={onOpenResume}>
            <FileText size={16} aria-hidden="true" />
            {t.journey.viewResume}
            <ArrowUpRight size={16} aria-hidden="true" />
          </button>
          <a
            href={profile.resume}
            download={profile.resumeFilename}
            className="inline-link"
          >
            <ArrowDownToLine size={16} aria-hidden="true" />
            {t.journey.downloadResume}
          </a>
        </div>
        <div className="journey-mark" aria-hidden="true">
          <span>+</span>
          <span>+</span>
          <div>↗</div>
          <span>+</span>
          <span>+</span>
        </div>
      </div>

      <div className="timeline">
        <div className="timeline-track">
          <span />
        </div>

        {/* Bloco da experiência profissional (empresa UPinfor — edite título e pontos em src/i18n.js -> journey) */}
        <article className="timeline-item" data-reveal>
          <span className="timeline-point" />
          <div className="timeline-date mono">
            UPINFOR<span>{t.journey.experienceTag}</span>
          </div>
          <div className="timeline-company">
            {/* Sigla exibida no emblema da empresa */}
            <span className="company-icon">
              UP<span>in</span>
            </span>
            <div>
              <h3>{t.journey.experienceTitle}</h3>
              <span>{t.journey.experienceOrg}</span>
            </div>
          </div>
          <ul className="timeline-bullets">
            {t.journey.experiencePoints.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>
          {/* Etiquetas de destaque da experiência profissional */}
          <div className="tech-tags">
            <span>Microsoft Office</span>
            <span>Didática</span>
            <span>Comunicação</span>
            <span>Inclusão Digital</span>
          </div>
        </article>

        {/* Bloco da formação acadêmica (UNINASSAU / Sistemas de Informação — textos em src/i18n.js -> journey) */}
        <article className="timeline-item" data-reveal>
          <span className="timeline-point" />
          <div className="timeline-date mono">
            {t.journey.educationDate}
            <span>{t.journey.educationTag}</span>
          </div>
          <div className="timeline-company">
            <span className="company-icon education-icon">
              <GraduationCap size={24} />
            </span>
            <div>
              <h3>{t.journey.educationTitle}</h3>
              <span>{t.journey.educationOrg}</span>
            </div>
          </div>
          <p>{t.journey.educationDesc}</p>
          <span className="education-grade mono">{t.journey.educationDate}</span>
        </article>
      </div>
    </section>
  );
}
