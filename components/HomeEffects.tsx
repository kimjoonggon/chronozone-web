'use client';
import { useEffect } from 'react';

/** 홈 전용: 스크롤하면 우측 연락 버튼을 보여주고, 히어로 배경을 살짝 늦게 움직여요 */
export default function HomeEffects() {
  useEffect(() => {
    const body = document.body;
    const hero = document.querySelector<HTMLElement>('.top.home');
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let raf = 0;
    const update = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const y = window.scrollY;
        const h = hero?.offsetHeight ?? 500;
        body.classList.toggle('past-hero', y > h * 0.7);
        if (hero && !reduce && y < h * 1.3) hero.style.setProperty('--py', `${Math.round(y * 0.25)}px`);
      });
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    return () => { window.removeEventListener('scroll', update); body.classList.remove('past-hero'); cancelAnimationFrame(raf); };
  }, []);
  return null;
}
