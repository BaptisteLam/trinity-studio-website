import { useEffect, useRef } from 'react';

const HOVER_SELECTOR = 'a, button, [data-cursor-hover]';

const CursorFollower = () => {
  const ref = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    if (window.matchMedia('(hover: none)').matches) return;

    const el = ref.current;
    if (!el) return;

    const move = (e: MouseEvent) => {
      el.style.left = `${e.clientX}px`;
      el.style.top = `${e.clientY}px`;
    };
    const enter = () => el.classList.add('ts-cursor-hover');
    const leave = () => el.classList.remove('ts-cursor-hover');

    const bind = () => {
      document.querySelectorAll(HOVER_SELECTOR).forEach((node) => {
        node.addEventListener('mouseenter', enter);
        node.addEventListener('mouseleave', leave);
      });
    };
    const unbind = () => {
      document.querySelectorAll(HOVER_SELECTOR).forEach((node) => {
        node.removeEventListener('mouseenter', enter);
        node.removeEventListener('mouseleave', leave);
      });
    };

    window.addEventListener('mousemove', move);
    bind();

    // Re-bind when the DOM changes (route transitions, lazy sections, etc.)
    const observer = new MutationObserver(() => {
      unbind();
      bind();
    });
    observer.observe(document.body, { childList: true, subtree: true });

    return () => {
      window.removeEventListener('mousemove', move);
      observer.disconnect();
      unbind();
    };
  }, []);

  return <div ref={ref} className="ts-cursor" aria-hidden="true" />;
};

export default CursorFollower;
