import { useEffect, useRef, useState } from 'react';
import { ArrowDownToLine, ArrowUpRight, FileText, Globe, Menu, X } from 'lucide-react';
import { profile } from '../data';
import { LANGUAGES } from '../i18n';
import { Magnetic } from './UI';
import Monogram from './Monogram';

export default function Navbar({ accent, onAccentChange, lang, onLangChange, onOpenResume, t }) {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('');
  const menuButton = useRef(null);

  // Links de navegação das seções da página (altere os textos em src/i18n.js -> nav; os IDs devem bater com cada <section id="...">)
  const links = [
    { href: '#work', label: t.nav.work },
    { href: '#about', label: t.nav.about },
    { href: '#journey', label: t.nav.journey },
    { href: '#certificates', label: t.nav.certificates },
    { href: '#contact', label: t.nav.contact },
  ];

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(`#${entry.target.id}`);
        });
      },
      { rootMargin: '-20% 0px -55% 0px' },
    );
    document.querySelectorAll('section[id], footer[id]').forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!open) return;
    const close = (event) => {
      if (event.key === 'Escape') {
        setOpen(false);
        menuButton.current?.focus();
      }
    };
    window.addEventListener('keydown', close);
    return () => window.removeEventListener('keydown', close);
  }, [open]);

  return (
    <header className="site-header">
      <a
        className="wordmark"
        href="#home"
        aria-label={`${profile.name}, ${t.contact.backToTop}`}
        onClick={() => setOpen(false)}
      >
        <span className="brand-emblem">
          <Monogram />
        </span>
        {/* Nome e subtítulo exibidos no canto superior esquerdo da barra de navegação */}
        <span className="wordmark-name">
          DANIEL WILLIAM<span>FULL STACK DEVELOPER</span>
        </span>
      </a>

      <nav className="desktop-nav" aria-label="Main navigation">
        {links.map((link) => (
          <a
            key={link.href}
            href={link.href}
            className={active === link.href ? 'active' : ''}
            aria-current={active === link.href ? 'location' : undefined}
          >
            {link.label}
            <span className="nav-dot" />
          </a>
        ))}
      </nav>

      <div className="nav-actions">
        <label className="lang-picker" aria-label={t.nav.languageLabel}>
          <Globe size={13} aria-hidden="true" />
          <select
            value={lang}
            onChange={(event) => onLangChange(event.target.value)}
            aria-label={t.nav.languageLabel}
          >
            {LANGUAGES.map((item) => (
              <option key={item.code} value={item.code}>
                {item.short}
              </option>
            ))}
          </select>
        </label>

        <button
          className="theme-switch"
          onClick={onAccentChange}
          role="switch"
          aria-checked={accent === 'orange'}
          aria-label={t.nav.themeLabel}
          title={accent === 'orange' ? t.nav.themeSilver : t.nav.themeOrange}
        >
          <span className="theme-switch-label" aria-hidden="true">
            {accent === 'orange' ? t.nav.themeOrange : t.nav.themeSilver}
          </span>
          <span className="theme-switch-track" aria-hidden="true">
            <span className="theme-switch-thumb" />
          </span>
        </button>

        <Magnetic as="button" type="button" className="resume-link" onClick={onOpenResume}>
          {t.nav.resume} <FileText size={14} aria-hidden="true" />
        </Magnetic>

        <button
          ref={menuButton}
          className="menu-toggle"
          aria-label={open ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen(!open)}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {open && (
        <nav className="mobile-nav" id="mobile-menu" aria-label="Mobile navigation">
          {links.map((link, i) => (
            <a key={link.href} href={link.href} onClick={() => setOpen(false)}>
              <span className="mono">0{i + 1}</span>
              {link.label}
              <ArrowUpRight />
            </a>
          ))}
          <div className="mobile-lang-row">
            <span className="mono">{t.nav.languageLabel}</span>
            <div className="mobile-lang-buttons">
              {LANGUAGES.map((item) => (
                <button
                  key={item.code}
                  type="button"
                  className={lang === item.code ? 'is-active' : ''}
                  onClick={() => onLangChange(item.code)}
                >
                  {item.short}
                </button>
              ))}
            </div>
          </div>
          {/* Botão para abrir o modal de visualização do currículo em PDF */}
          <button
            type="button"
            className="mobile-resume"
            onClick={() => {
              setOpen(false);
              onOpenResume();
            }}
          >
            {t.nav.viewResume} <FileText size={18} />
          </button>
          {/* Link direto para baixar o currículo em PDF (caminho e nome definidos em src/data.js) */}
          <a
            className="mobile-resume"
            href={profile.resume}
            download={profile.resumeFilename}
            onClick={() => setOpen(false)}
          >
            {t.nav.downloadResume} <ArrowDownToLine size={18} />
          </a>
        </nav>
      )}
      <div className="reading-progress" />
    </header>
  );
}
