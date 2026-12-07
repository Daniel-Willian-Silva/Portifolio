import { ArrowUpRight, MapPin } from 'lucide-react';
import { profile } from '../data';
import { SectionLabel } from './UI';
import Monogram from './Monogram';

export default function About({ t }) {
  return (
    <section id="about" className="about section-shell" aria-labelledby="about-title">
      <div className="about-intro" data-reveal>
        <div className="about-identity">
          <SectionLabel number="01">{t.about.sectionLabel}</SectionLabel>
          {/* Cartão da fotografia de perfil (imagem e nome configurados em src/data.js -> profile) */}
          <div className="profile-portrait-card">
            <div className="profile-portrait-frame">
              <img
                src={profile.photo}
                alt={t.about.photoAlt}
                width="931"
                height="1512"
                loading="eager"
              />
              <span className="profile-monogram-badge" aria-hidden="true">
                <Monogram />
              </span>
            </div>
            <div className="profile-portrait-meta">
              <div>
                <strong>{profile.name}</strong>
                <span>{t.about.photoBadge}</span>
              </div>
              <span className="profile-location mono">
                <MapPin size={12} aria-hidden="true" />
                {t.about.photoCaption}
              </span>
            </div>
          </div>
        </div>

        {/* Textos "Sobre mim" e estatísticas abaixo são editados em src/i18n.js -> about */}
        <div className="about-copy">
          <h2 id="about-title">
            {t.about.headingTop}
            <br />
            <span className="text-muted">{t.about.headingMuted}</span>
          </h2>
          <div className="about-paragraphs about-paragraphs-four">
            {t.about.paragraphs.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>
          {/* Âncora que leva à seção Trajetória (#journey) */}
          <a className="inline-link" href="#journey">
            {t.about.journeyLink} <ArrowUpRight size={16} />
          </a>
        </div>
      </div>

      <div className="stats-row" data-reveal>
        {t.about.stats.map((item) => (
          <div className="stat-cell" key={item.tag}>
            <div className="stat-top">
              <span className="mono">{item.tag}</span>
              <span className="stat-mini-star" aria-hidden="true">
                ✳
              </span>
            </div>
            <strong>
              {item.value}
              <span className="stat-symbol">{item.symbol}</span>
            </strong>
            <span>{item.label}</span>
          </div>
        ))}
      </div>

      <div className="ticker" role="img" aria-label={t.about.ticker.join(', ')}>
        <div aria-hidden="true">
          {[0, 1].map((i) => (
            <div className="ticker-group" key={i}>
              {t.about.ticker.map((label) => (
                <span key={label}>
                  {label} <b>✳</b>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
