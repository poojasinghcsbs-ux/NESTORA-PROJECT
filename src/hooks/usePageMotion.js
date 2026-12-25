import { useLayoutEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function usePageMotion() {
  useLayoutEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const context = gsap.context(() => {
      gsap.fromTo('.hero-copy', { y: 6 }, { y: 0, duration: 0.45, ease: 'power2.out' });
      gsap.utils.toArray('.motion-section').forEach((section) => {
        gsap.fromTo(section, { y: 12, opacity: 0.7 }, {
          y: 0, opacity: 1, duration: 0.5, ease: 'power2.out',
          scrollTrigger: { trigger: section, start: 'top 96%', once: true },
        });
      });
    });
    return () => context.revert();
  }, []);
}
