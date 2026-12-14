import { useEffect, useRef } from 'react';

const TARGETS =
  'main > section:not(#home) .mb-14.text-center, main > section:not(#home) .glass-card';

export default function ScrollFx() {
  const bar = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // Scroll progress bar
    let raf = 0;
    const update = () => {
      raf = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const p = max > 0 ? Math.min(window.scrollY / max, 1) : 0;
      if (bar.current) bar.current.style.transform = `scaleX(${p})`;
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);

    // Card spotlight follows the pointer
    const onMove = (e: PointerEvent) => {
      const card = (e.target as HTMLElement).closest<HTMLElement>('.glass-card');
      if (!card) return;
      const r = card.getBoundingClientRect();
      card.style.setProperty('--mx', `${e.clientX - r.left}px`);
      card.style.setProperty('--my', `${e.clientY - r.top}px`);
    };
    document.addEventListener('pointermove', onMove, { passive: true });

    // Smooth reveal: sections fade and slide up as they enter the viewport
    let io: IntersectionObserver | undefined;
    if (!reduce) {
      const els = Array.from(document.querySelectorAll<HTMLElement>(TARGETS));
      const seen = new Map<Element, number>();
      els.forEach((el) => {
        const parent = el.parentElement as Element;
        const i = seen.get(parent) ?? 0;
        seen.set(parent, i + 1);
        el.classList.add('reveal');
        el.style.setProperty('--reveal-delay', `${Math.min(i, 5) * 110}ms`);
      });
      io = new IntersectionObserver(
        (entries) =>
          entries.forEach((en) => {
            if (en.isIntersecting) {
              en.target.classList.add('is-visible');
              io?.unobserve(en.target);
            }
          }),
        { threshold: 0.12, rootMargin: '0px 0px -6% 0px' }
      );
      els.forEach((el) => io?.observe(el));
    }

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      document.removeEventListener('pointermove', onMove);
      io?.disconnect();
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return <div ref={bar} className="scroll-progress" aria-hidden="true" />;
}
