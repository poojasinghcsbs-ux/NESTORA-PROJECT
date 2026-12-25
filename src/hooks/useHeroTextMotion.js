import { useLayoutEffect, useRef } from 'react';
import { animate, stagger } from 'animejs';
import { splitText } from 'animejs/text';

export function useHeroTextMotion() {
  const headingRef = useRef(null);

  useLayoutEffect(() => {
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    let split;
    let animation;
    let observer;
    let visible = false;

    const update = () => {
      observer?.disconnect();
      split?.revert();
      observer = undefined;
      split = undefined;
      animation = undefined;
      visible = false;
      if (preference.matches || !headingRef.current || !('ResizeObserver' in window)) return;

      split = splitText(headingRef.current, { words: true, accessible: true });
      split.addEffect(({ words }) => {
        animation = animate(words, {
          y: [7, 0],
          color: ['#402b20', '#12627e', '#402b20'],
          duration: 850,
          delay: stagger(95),
          ease: 'inOut(3)',
          autoplay: false,
        });
        return animation;
      });

      if (!('IntersectionObserver' in window)) {
        animation?.restart();
        return;
      }
      observer = new IntersectionObserver(([entry]) => {
        const inView = entry.isIntersecting && entry.intersectionRatio >= 0.2;
        if (inView && !visible) animation?.restart();
        visible = inView;
      }, { threshold: 0.2 });
      observer.observe(headingRef.current);
    };

    update();
    preference.addEventListener('change', update);
    return () => {
      preference.removeEventListener('change', update);
      observer?.disconnect();
      split?.revert();
    };
  }, []);

  return headingRef;
}
