import { useLayoutEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function usePageMotion() {
  useLayoutEffect(() => {
    const media = gsap.matchMedia();
    media.add('(prefers-reduced-motion: no-preference)', () => {
      // Keep the complete heading visible and readable throughout the motion.
      gsap.fromTo('.hero-copy h1', { y: 8 }, {
        y: 0, duration: 0.6, ease: 'power2.out', clearProps: 'transform',
      });
      gsap.utils.toArray('.motion-section').forEach((section) => {
        gsap.fromTo(section, { y: 12, opacity: 0.7 }, {
          y: 0, opacity: 1, duration: 0.5, ease: 'power2.out',
          scrollTrigger: { trigger: section, start: 'top 96%', once: true },
        });
      });
    });
    return () => media.revert();
  }, []);
}
