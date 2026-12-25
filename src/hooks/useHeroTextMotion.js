import { useLayoutEffect, useRef } from 'react';
import { animate, stagger } from 'animejs';
import { splitText } from 'animejs/text';

export function useHeroTextMotion() {
  const headingRef = useRef(null);

  useLayoutEffect(() => {
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    let split;
    let animation;

    const update = () => {
      split?.revert();
      split = undefined;
      animation = undefined;
      if (preference.matches || !headingRef.current || !('ResizeObserver' in window)) return;

      split = splitText(headingRef.current, { words: true, accessible: true });
      split.addEffect(({ words }) => {
        animation = animate(words, {
          y: [20, 0],
          rotateX: [-45, 0],
          duration: 750,
          delay: stagger(85),
          ease: 'out(3)',
        });
        return animation;
      });
    };

    const replayHomeHeading = (event) => {
      if (event.target instanceof Element && event.target.closest('a[href="#home"]')) {
        animation?.restart();
      }
    };

    update();
    preference.addEventListener('change', update);
    document.addEventListener('click', replayHomeHeading);
    return () => {
      preference.removeEventListener('change', update);
      document.removeEventListener('click', replayHomeHeading);
      split?.revert();
    };
  }, []);

  return headingRef;
}
