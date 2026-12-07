import { useEffect, useRef } from 'react';

export default function Cursor({ disabled }) {
  const cursor = useRef(null);
  useEffect(() => {
    if (disabled || !window.matchMedia('(pointer: fine)').matches) return;
    const el = cursor.current;
    let targetX = -100,
      targetY = -100,
      currentX = -100,
      currentY = -100,
      frame = null;
    const tick = () => {
      const dx = targetX - currentX;
      const dy = targetY - currentY;
      if (Math.abs(dx) < 0.15 && Math.abs(dy) < 0.15) {
        currentX = targetX;
        currentY = targetY;
        el.style.transform = `translate3d(${currentX}px, ${currentY}px, 0) translate(-50%, -50%)`;
        frame = null;
        return;
      }
      currentX += dx * 0.18;
      currentY += dy * 0.18;
      el.style.transform = `translate3d(${currentX}px, ${currentY}px, 0) translate(-50%, -50%)`;
      frame = requestAnimationFrame(tick);
    };
    const startTick = () => {
      if (frame === null) frame = requestAnimationFrame(tick);
    };
    const move = (event) => {
      targetX = event.clientX;
      targetY = event.clientY;
      el.style.opacity = '1';
      startTick();
    };
    const over = (event) => {
      const project = event.target.closest('[data-cursor]');
      el.classList.toggle('cursor-project', !!project);
      el.classList.toggle('cursor-link', !!event.target.closest('a, button'));
      el.textContent = project ? project.dataset.cursor : '';
    };
    const leave = () => {
      el.style.opacity = '0';
    };
    window.addEventListener('pointermove', move, { passive: true });
    window.addEventListener('pointerover', over, { passive: true });
    document.addEventListener('mouseleave', leave);
    return () => {
      if (frame !== null) cancelAnimationFrame(frame);
      window.removeEventListener('pointermove', move);
      window.removeEventListener('pointerover', over);
      document.removeEventListener('mouseleave', leave);
    };
  }, [disabled]);
  return disabled ? null : <div className="custom-cursor" ref={cursor} aria-hidden="true" />;
}
