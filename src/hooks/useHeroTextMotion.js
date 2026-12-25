import { useLayoutEffect, useRef } from 'react';
import { animate, stagger } from 'animejs';
import { splitText } from 'animejs/text';

export function useHeroTextMotion() {
  const headingRef = useRef(null);

  useLayoutEffect(() => {
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    let split;

    const update = () => {
      split?.revert();
      split = undefined;
      if (preference.matches || !headingRef.current || !('ResizeObserver' in window)) return;

      split = splitText(headingRef.current, { words: true, accessible: true });
      split.addEffect(({ words }) => animate(words, {
        y: [6, 0],
        duration: 450,
        delay: stagger(35),
        ease: 'out(3)',
      }));
    };

    update();
    preference.addEventListener('change', update);
    return () => {
      preference.removeEventListener('change', update);
      split?.revert();
    };
  }, []);

  return headingRef;
}
