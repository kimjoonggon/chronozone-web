'use client';
import { useEffect } from 'react';

/** 홈 전용: 스크롤하면 우측 연락 버튼을 보여주고, 히어로 배경을 살짝 늦게 움직여요 */
export default function HomeEffects() {
  useEffect(() => {
    const fc = document.querySelector<HTMLElement>('.fixed-contact');
    const hero = document.querySelector<HTMLElement>('.top.home');
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const heroH = hero?.offsetHeight ?? 500;
    let raf = 0;
    let shown = false;
    const update = () => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        const y = window.scrollY;
        const show = y > heroH * 0.7;
        if (show !== shown) { shown = show; fc?.classList.toggle('show', show); }
        if (hero && !reduce && y < heroH * 1.3) hero.style.setProperty('--py', `${Math.round(y * 0.25)}px`);
      });
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    return () => { window.removeEventListener('scroll', update); if (raf) cancelAnimationFrame(raf); };
  }, []);
  return null;
}
