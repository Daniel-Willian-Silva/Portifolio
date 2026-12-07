import { useState } from 'react';
import {
  ArrowDownToLine,
  ArrowUp,
  ArrowUpRight,
  Check,
  Copy,
  FileText,
  MapPin,
  MessageCircle,
} from 'lucide-react';
import { profile } from '../data';
import { useLocalTime } from '../hooks';
import { ExternalLink, Magnetic, SectionLabel } from './UI';

export default function Contact({ t, onOpenResume }) {
  const time = useLocalTime();
  const [copyState, setCopyState] = useState('');

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopyState(t.contact.copied);
    } catch {
      setCopyState(t.contact.copyFallback + profile.email);
    }
  }

  return (
    <footer id="contact" className="contact section-shell" aria-labelledby="contact-title">
      <div className="contact-top" data-reveal>
        <SectionLabel number="06">{t.contact.sectionLabel}</SectionLabel>
        <span className="availability">
          <i /> {t.contact.availability}
        </span>
      </div>

      <div className="contact-heading" data-reveal>
        <h2 id="contact-title">
          {t.contact.headingTop}
          <br />
          <span className="serif-accent">{t.contact.headingAccent}</span>
        </h2>
        <Magnetic
          className="contact-orb"
          href={`mailto:${profile.email}`}
          aria-label={profile.email}
        >
          <ArrowUpRight strokeWidth={1} />
        </Magnetic>
      </div>

      <div className="contact-middle" data-reveal>
        <div className="email-block">
          <span className="mono">{t.contact.emailPrompt}</span>
          <div>
            {/* E-mail principal de contato (editável em src/data.js -> profile.email) */}
            <a href={`mailto:${profile.email}`}>{profile.email}</a>
            <button
              className="copy-email"
              onClick={copyEmail}
              aria-label={t.contact.copyEmail}
              title={t.contact.copyEmail}
            >
              {copyState === t.contact.copied ? <Check size={18} /> : <Copy size={18} />}
            </button>
          </div>
          <p className="copy-status" role="status">
            {copyState}
          </p>
        </div>

        {/* Lista de canais de contato (links e telefone configurados em src/data.js -> profile) */}
        <div className="contact-socials">
          {[
            ['GitHub', profile.github],
            ['LinkedIn', profile.linkedin],
            ['WhatsApp', profile.whatsapp],
            [profile.phoneDisplay, `tel:${profile.phone}`],
          ].map(([name, url]) => (
            <ExternalLink key={name} href={url}>
              {name}
              <ArrowUpRight size={16} />
            </ExternalLink>
          ))}
        </div>
      </div>

      {/* Cartão com foto, nome e botões de visualizar/baixar o currículo em PDF */}
      <div className="contact-profile-card" data-reveal>
        <div className="contact-profile-id">
          <img
            src={profile.photo}
            alt={t.about.photoAlt}
            width="931"
            height="1512"
            loading="lazy"
          />
          <div>
            <span className="mono">{t.contact.resumeCardTitle}</span>
            <h3>{profile.name}</h3>
            <p>{t.contact.resumeCardSub}</p>
          </div>
        </div>
        <div className="contact-profile-actions">
          <button type="button" className="button button-primary" onClick={onOpenResume}>
            <FileText size={16} aria-hidden="true" />
            {t.contact.viewResume}
          </button>
          <a
            className="button button-outline"
            href={profile.resume}
            download={profile.resumeFilename}
          >
            <ArrowDownToLine size={16} aria-hidden="true" />
            {t.contact.downloadResume}
          </a>
        </div>
      </div>

      <div className="footer-personal">
        <div className="footer-location">
          <MapPin size={16} />
          <div>
            {/* Localização e fuso horário (texto em src/i18n.js -> contact; hora calculada em src/hooks.js) */}
            <span>{t.contact.locationLine}</span>
            <span>
              {time} · {t.contact.timezoneNote}
            </span>
          </div>
        </div>
        {/* Atalho direto para iniciar conversa no WhatsApp (link em src/data.js -> profile.whatsapp) */}
        <ExternalLink className="chess-link whatsapp-link" href={profile.whatsapp}>
          <div className="whatsapp-badge" aria-hidden="true">
            <MessageCircle size={20} />
          </div>
          <span>
            {t.contact.whatsappTag}
            <br />
            <b>{t.contact.whatsappTitle}</b>
          </span>
          <ArrowUpRight size={15} />
        </ExternalLink>
      </div>

      <div className="footer-bottom">
        {/* Assinatura do rodapé (edite se quiser mudar o texto estilizado) */}
        <a className="footer-signature" href="#home">
          daniel<span>.</span>
        </a>
        {/* Nome e ano no aviso de direitos autorais do rodapé */}
        <span className="mono">© {new Date().getFullYear()} DANIEL WILLIAM</span>
        <span className="footer-crafted mono">{t.contact.footerNote}</span>
        <a className="back-top" href="#home" aria-label={t.contact.backToTop}>
          <ArrowUp size={17} />
        </a>
      </div>
    </footer>
  );
}
