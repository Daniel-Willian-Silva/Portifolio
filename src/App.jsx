import { useCallback, useEffect, useRef, useState } from 'react';
import { domAnimation, LazyMotion, MotionConfig } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Experiment from './components/Experiment';
import Projects from './components/Projects';
import Timeline from './components/Timeline';
import Skills from './components/Skills';
import Certificates from './components/Certificates';
import Contact from './components/Contact';
import Cursor from './components/Cursor';
import Loader from './components/Loader';
import ResumeModal from './components/ResumeModal';
import { useMediaQuery } from './hooks';
import { getTranslation, LANGUAGES } from './i18n';

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const root = useRef(null);
  const [loaded, setLoaded] = useState(false);
  const [sceneReady, setSceneReady] = useState(false);
  const [resumeOpen, setResumeOpen] = useState(false);
  const reducedMotion = useMediaQuery('(prefers-reduced-motion: reduce)');
  const onSceneReady = useCallback(() => setSceneReady(true), []);
  // Tema padrão salvo no navegador ('silver' = prata, 'orange' = laranja). Se mudar a chave, atualize também em index.html.
  const [accent, setAccent] = useState(() => {
    try {
      return localStorage.getItem('daniel-theme') === 'orange' ? 'orange' : 'silver';
    } catch {
      return 'silver';
    }
  });
  // Idioma inicial do site ('pt-BR' por padrão; opções listadas em LANGUAGES no arquivo src/i18n.js)
  const [lang, setLang] = useState(() => {
    try {
      const saved = localStorage.getItem('daniel-lang');
      return LANGUAGES.some((l) => l.code === saved) ? saved : 'pt-BR';
    } catch {
      return 'pt-BR';
    }
  });

  const t = getTranslation(lang);
  const finishLoading = useCallback(() => setLoaded(true), []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) entry.target.dataset.inView = String(entry.isIntersecting);
      },
      { rootMargin: '200px' },
    );
    root.current
      .querySelectorAll('section, footer')
      .forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    document.documentElement.dataset.accent = accent;
    document.documentElement.dataset.theme = accent;
    try {
      // Salva o tema escolhido no navegador do visitante
      localStorage.setItem('daniel-theme', accent);
    } catch {
      /* Storage pode estar desativado em abas anônimas/privadas. */
    }
  }, [accent]);

  useEffect(() => {
    document.documentElement.lang = lang;
    // Atualiza o título da aba do navegador conforme o idioma selecionado (configurado em src/i18n.js -> metaTitle)
    document.title = t.metaTitle;
    try {
      // Salva o idioma escolhido no navegador do visitante
      localStorage.setItem('daniel-lang', lang);
    } catch {
      /* Storage pode estar desativado em abas anônimas/privadas. */
    }
  }, [lang, t.metaTitle]);

  // Mantém a rolagem bloqueada enquanto a tela preta inicial ("dw.") termina de carregar todo o site
  useEffect(() => {
    document.documentElement.classList.toggle('site-loading', !loaded);
    return () => document.documentElement.classList.remove('site-loading');
  }, [loaded]);

  useEffect(() => {
    if (reducedMotion || !loaded) return;
    const lenis = new Lenis({
      duration: 0.95,
      smoothWheel: true,
      syncTouch: false,
      anchors: true,
    });
    gsap.ticker.lagSmoothing(500, 33);
    lenis.on('scroll', ScrollTrigger.update);
    const tick = (time) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    const onModal = (event) => (event.detail ? lenis.stop() : lenis.start());
    window.addEventListener('portfolio:modal', onModal);
    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
      window.removeEventListener('portfolio:modal', onModal);
    };
  }, [reducedMotion, loaded]);

  useEffect(() => {
    if (!loaded) return;
    let revealObserver;
    const context = gsap.context(() => {
      if (reducedMotion) return;
      const intro = gsap.timeline({ defaults: { ease: 'power3.out' } });
      intro
        .from(
          '.hero-letter',
          {
            yPercent: 115,
            rotateX: -85,
            rotateZ: 5,
            transformOrigin: '50% 100%',
            duration: 1.15,
            stagger: 0.045,
          },
          0,
        )
        .from('.hero-reveal', { y: 22, opacity: 0, duration: 0.9, stagger: 0.08 }, 0.3)
        .from('.scene-stage', { opacity: 0, scale: 0.85, duration: 1.8 }, 0.15);

      root.current.classList.add('motion-ready');
      revealObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach(({ target, isIntersecting }) => {
            if (!isIntersecting) return;
            target.classList.add('is-revealed');
            context.add(() => {
              gsap.fromTo(
                target,
                { y: 30, opacity: 0 },
                { y: 0, opacity: 1, duration: 0.85, ease: 'power3.out' },
              );
            });
            revealObserver.unobserve(target);
          });
        },
        { rootMargin: '0px 0px -5% 0px' },
      );
      root.current
        .querySelectorAll('[data-reveal]')
        .forEach((element) => revealObserver.observe(element));
      gsap.to('.timeline-track > span', {
        scaleY: 1,
        ease: 'none',
        scrollTrigger: { trigger: '.timeline', start: 'top 70%', end: 'bottom 70%', scrub: 0.5 },
      });
      gsap.to('.reading-progress', {
        scaleX: 1,
        ease: 'none',
        scrollTrigger: { trigger: document.documentElement, start: 0, end: 'max', scrub: 0.2 },
      });
      ScrollTrigger.refresh();
    }, root);
    return () => {
      revealObserver?.disconnect();
      root.current?.classList.remove('motion-ready');
      context.revert();
    };
  }, [loaded, reducedMotion]);

  return (
    <LazyMotion features={domAnimation} strict>
      <MotionConfig reducedMotion="user">
        {/* Mantém o conteúdo oculto visualmente até o fim da tela de carregamento inicial */}
        <div
          ref={root}
          className={`portfolio ${loaded ? 'is-site-ready' : 'is-site-loading'}`}
          aria-hidden={!loaded || undefined}
        >
          <a className="skip-link" href="#main">
            {t.skipToContent}
          </a>
          <Navbar
            accent={accent}
            onAccentChange={() => setAccent((value) => (value === 'silver' ? 'orange' : 'silver'))}
            lang={lang}
            onLangChange={setLang}
            onOpenResume={() => setResumeOpen(true)}
            t={t}
          />
          <main id="main">
            <Hero
              accent={accent}
              reducedMotion={reducedMotion}
              onSceneReady={onSceneReady}
              t={t}
            />
            <About t={t} />
            <Experiment accent={accent} reducedMotion={reducedMotion} t={t} />
            <Projects t={t} onOpenResume={() => setResumeOpen(true)} />
            <Timeline t={t} onOpenResume={() => setResumeOpen(true)} />
            <Skills t={t} />
            <Certificates t={t} />
          </main>
          <Contact t={t} onOpenResume={() => setResumeOpen(true)} />
          <Cursor disabled={reducedMotion} />
          <ResumeModal open={resumeOpen} onClose={() => setResumeOpen(false)} t={t} />
          {!loaded && (
            <Loader
              onComplete={finishLoading}
              reducedMotion={reducedMotion}
              sceneReady={sceneReady}
              text={t.loader}
            />
          )}
        </div>
      </MotionConfig>
    </LazyMotion>
  );
}
