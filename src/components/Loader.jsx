import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { profile } from '../data';

// Pré-carrega e decodifica imagens essenciais para evitar engasgos ou atrasos quando o site aparecer
function preloadImage(src) {
  return new Promise((resolve) => {
    const img = new Image();
    img.onload = () => {
      if (typeof img.decode === 'function') {
        img.decode().catch(() => {}).finally(resolve);
      } else {
        resolve();
      }
    };
    img.onerror = resolve;
    img.src = src;
  });
}

// Tela inicial de carregamento ("dw." no fundo preto):
// só desaparece depois que fontes, imagens, módulos e a cena 3D principal estiverem carregados.
export default function Loader({
  onComplete,
  reducedMotion,
  sceneReady,
  text = 'ORGANIZANDO IDEIAS E SOLUÇÕES',
}) {
  const ref = useRef(null);
  const [assetsDone, setAssetsDone] = useState(false);
  const [timedOut, setTimedOut] = useState(false);
  const [progress, setProgress] = useState(12);
  const finishedRef = useRef(false);

  // Etapa 1: carrega fontes, evento load do documento, imagens principais e chunks das modais/3D
  useEffect(() => {
    let cancelled = false;

    const waitDocumentLoad =
      document.readyState === 'complete'
        ? Promise.resolve()
        : new Promise((resolve) => window.addEventListener('load', resolve, { once: true }));

    // Tempo máximo de segurança (4.5s) para nunca prender o visitante caso a rede ou WebGL falhem
    const safetyTimer = setTimeout(() => {
      if (!cancelled) setTimedOut(true);
    }, 4500);

    async function loadAllAssets() {
      await Promise.race([
        document.fonts.ready,
        new Promise((resolve) => setTimeout(resolve, 1500)),
      ]);
      if (cancelled) return;
      setProgress((prev) => Math.max(prev, 38));

      await Promise.all([
        waitDocumentLoad,
        preloadImage('/sculpture.webp'),
        preloadImage(profile.photo),
      ]);
      if (cancelled) return;
      setProgress((prev) => Math.max(prev, 68));

      // Pré-carrega os módulos das janelas e cenas 3D em segundo plano durante o splash
      await Promise.allSettled([
        import('./Scene'),
        import('./ProjectDetail'),
        import('./StoryMode'),
      ]);
      if (cancelled) return;
      setProgress((prev) => Math.max(prev, 86));
      setAssetsDone(true);
    }

    loadAllAssets();

    return () => {
      cancelled = true;
      clearTimeout(safetyTimer);
    };
  }, []);

  // Etapa 2: quando tudo (inclusive a cena 3D ou o timeout de segurança) estiver pronto, finaliza para 100%
  useEffect(() => {
    if (finishedRef.current) return;
    if ((!assetsDone || !sceneReady) && !timedOut) return;

    finishedRef.current = true;
    setProgress(100);

    const tween = gsap.to(ref.current, {
      opacity: 0,
      duration: reducedMotion ? 0 : 0.4,
      delay: reducedMotion ? 0 : 0.12,
      ease: 'power2.out',
      onComplete,
    });

    return () => {
      tween.kill();
    };
  }, [assetsDone, sceneReady, timedOut, onComplete, reducedMotion]);

  return (
    <div className="loader" ref={ref} aria-hidden="true">
      {/* Iniciais exibidas na tela preta de carregamento (edite aqui se alterar suas iniciais) */}
      <span className="loader-logo">
        dw<span>.</span>
      </span>
      <div className="loader-bottom">
        <span className="mono">{text}</span>
        <span className="mono">{progress.toString().padStart(3, '0')}%</span>
      </div>
      <div className="loader-line">
        <span style={{ width: `${progress}%` }} />
      </div>
    </div>
  );
}
