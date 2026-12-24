import { useLayoutEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function usePageMotion() {
  useLayoutEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;

    const context = gsap.context(() => {
      gsap.utils.toArray('.reveal').forEach((element, index) => {
        gsap.fromTo(element, { y: 20, autoAlpha: 0 }, {
          y: 0,
          autoAlpha: 1,
          duration: 0.65,
          delay: Math.min(index * 0.04, 0.24),
          ease: 'power2.out',
          scrollTrigger: { trigger: element, start: 'top 91%', once: true },
        });
      });
      gsap.fromTo('.hero-copy', { y: 16, autoAlpha: 0 }, {
        y: 0, autoAlpha: 1, duration: 0.72, ease: 'power3.out',
      });
      gsap.fromTo('.hero-visual', { x: 18, autoAlpha: 0 }, {
        x: 0, autoAlpha: 1, duration: 0.82, delay: 0.12, ease: 'power3.out',
      });
    });
    return () => context.revert();
  }, []);
}
