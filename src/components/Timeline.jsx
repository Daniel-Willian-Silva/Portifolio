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

        <article className="timeline-item" data-reveal>
          <span className="timeline-point" />
          <div className="timeline-date mono">
            UPINFOR<span>{t.journey.experienceTag}</span>
          </div>
          <div className="timeline-company">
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
          <div className="tech-tags">
            <span>Microsoft Office</span>
            <span>Didática</span>
            <span>Comunicação</span>
            <span>Inclusão Digital</span>
          </div>
        </article>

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
