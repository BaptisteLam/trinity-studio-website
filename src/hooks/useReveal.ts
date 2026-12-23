import { useEffect } from 'react';

/**
 * Adds the `ts-in` class to any element with the `ts-reveal` class as it
 * scrolls into view. Run once per page mount; safe to call from layout.
 */
export const useReveal = () => {
  useEffect(() => {
    const els = document.querySelectorAll<HTMLElement>('.ts-reveal:not(.ts-in)');
    if (!els.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('ts-in');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -50px 0px' },
    );

    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  });
};
