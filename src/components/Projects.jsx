import { lazy, Suspense, useState } from 'react';
import { ArrowUpRight, Plus } from 'lucide-react';
import { Github } from './BrandIcons';
import { profile, projects } from '../data';
import { ExternalLink, SectionLabel, TextLink } from './UI';
import ProjectArt from './ProjectArt';
import TiltButton from './TiltButton';
import ProjectWorlds from './ProjectWorlds';

const ProjectDetail = lazy(() => import('./ProjectDetail'));

export default function Projects({ t, onOpenResume }) {
  const [selected, setSelected] = useState(null);

  return (
    <section id="work" className="work section-shell" aria-labelledby="work-title">
      <div className="section-heading" data-reveal>
        <div>
          <SectionLabel number="02">{t.projects.sectionLabel}</SectionLabel>
          <h2 id="work-title">
            {t.projects.heading}
            <span className="serif-accent">{t.projects.headingAccent}</span>
          </h2>
        </div>
        <p>{t.projects.subheading}</p>
      </div>

      <ProjectWorlds t={t} onSelectProject={setSelected} onOpenResume={onOpenResume} />

      {/* Grade dos projetos listados em src/data.js -> projects (textos detalhados em src/i18n.js -> projects.items) */}
      <div className="project-grid">
        {projects.map((project, index) => {
          const copy = t.projects.items[project.id];
          return (
            <article
              className={`project-card ${index === 0 ? 'featured-project' : ''}`}
              key={project.id}
              data-reveal
            >
              <TiltButton
                className="project-art-button"
                onClick={() => setSelected(project)}
                aria-label={`${project.name} — ${t.projects.caseStudy}`}
                data-cursor="VIEW"
              >
                <ProjectArt id={project.id} />
                <span className="project-open">
                  <ArrowUpRight size={24} />
                </span>
              </TiltButton>
              <div className="project-info">
                <div>
                  <div className="project-category mono">
                    <span>{project.number} /</span> {copy.category}
                  </div>
                  <button className="project-title" onClick={() => setSelected(project)}>
                    {project.name}
                    <ArrowUpRight size={24} />
                  </button>
                  <p>{copy.description}</p>
                </div>
                <div className="project-info-right">
                  <div className="tech-tags">
                    {project.stack.map((tech) => (
                      <span key={tech}>{tech}</span>
                    ))}
                  </div>
                  <div className="project-actions">
                    <button className="inline-link" onClick={() => setSelected(project)}>
                      {t.projects.caseStudy} <Plus size={15} />
                    </button>
                    {/* Link do repositório no GitHub deste projeto (altere "github" do item em src/data.js) */}
                    <ExternalLink
                      href={project.github}
                      className="inline-link"
                      aria-label={`${project.name} — ${t.projects.githubLabel}`}
                    >
                      {t.projects.githubLabel} <Github size={16} />
                    </ExternalLink>
                  </div>
                </div>
              </div>
            </article>
          );
        })}
      </div>

      {/* Link geral para todos os repositórios no GitHub (configurado em src/data.js -> profile.github) */}
      <div className="more-work" data-reveal>
        <span className="mono">{t.projects.moreLabel}</span>
        <TextLink href={profile.github}>
          {t.projects.allRepos} <Github size={15} />
        </TextLink>
      </div>

      {selected && (
        <Suspense
          fallback={
            <div className="detail-loading" role="status">
              {t.loader}
            </div>
          }
        >
          <ProjectDetail project={selected} onClose={() => setSelected(null)} t={t} />
        </Suspense>
      )}
    </section>
  );
}
