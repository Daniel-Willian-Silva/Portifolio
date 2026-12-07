import { Braces, Code2, Cpu, Database, Globe2, Sparkles } from 'lucide-react';
import { SectionLabel } from './UI';

const GROUP_ICONS = [Braces, Database, Cpu];

export default function Skills({ t }) {
  return (
    <section id="stack" className="skills section-shell" aria-labelledby="skills-title">
      <div className="section-heading" data-reveal>
        <div>
          <SectionLabel number="04">{t.skills.sectionLabel}</SectionLabel>
          <h2 id="skills-title">
            {t.skills.headingTop}
            <br />
            <span className="text-muted">{t.skills.headingMuted}</span>
          </h2>
        </div>
        <p>{t.skills.copy}</p>
      </div>

      {/* Grupos de conhecimentos técnicos (itens editáveis em src/i18n.js -> skills.groups) */}
      <div className="skill-groups">
        {t.skills.groups.map((group, idx) => {
          const Icon = GROUP_ICONS[idx] || Braces;
          return (
            <div className="skill-group" key={group.number} data-reveal>
              <div className="skill-group-heading">
                <Icon size={23} />
                <span className="mono">/{group.number}</span>
              </div>
              <h3>{group.name}</h3>
              <span className="mono skill-subtitle">{group.subtitle}</span>
              <div className="skill-list">
                {group.items.map((item) => (
                  <div className="skill-item" key={item}>
                    <span className="tech-icon">✳</span>
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>

      {/* Faixa de ferramentas de análise e produtividade Office (editável em src/i18n.js -> skills.officeItems) */}
      <div className="foundation-line" data-reveal>
        <Code2 size={18} />
        <span>{t.skills.officeTitle}</span>
        <div>
          {t.skills.officeItems.map((item) => (
            <span key={item}>{item}</span>
          ))}
        </div>
      </div>

      {/* Cartões de competências profissionais (soft skills) e idiomas falados (src/i18n.js -> skills) */}
      <div className="achievement-grid" data-reveal>
        <div className="achievement">
          <div className="achievement-icon">
            <Sparkles size={24} />
          </div>
          <div>
            {/* Rótulo superior do bloco de competências */}
            <span className="mono">SOFT SKILLS</span>
            <h3>{t.skills.competenciesTitle}</h3>
            <div className="tech-tags competency-tags">
              {t.skills.competencies.map((comp) => (
                <span key={comp}>{comp}</span>
              ))}
            </div>
          </div>
        </div>

        <div className="achievement credentials">
          <div className="achievement-icon">
            <Globe2 size={24} />
          </div>
          <div>
            {/* Rótulo superior do bloco de idiomas */}
            <span className="mono">COMUNICAÇÃO</span>
            <h3>{t.skills.languagesTitle}</h3>
            <div className="spoken-languages-list">
              {t.skills.spokenLanguages.map((lang) => (
                <div className="spoken-language-row" key={lang.name}>
                  <strong>{lang.name}</strong>
                  <span className="mono">{lang.level}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
