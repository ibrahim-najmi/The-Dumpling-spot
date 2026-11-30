import { useEffect } from 'react';

export function useScrollReveal(routeKey: string): void {
  useEffect(() => {
    if (typeof window === 'undefined' || !('IntersectionObserver' in window)) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const main = document.querySelector('main');
    if (!main) return;

    const candidates = Array.from(
      main.querySelectorAll<HTMLElement>('section, article, [class~="grid"] > *, footer'),
    );
    const targets = candidates.filter((element) => {
      if (element.querySelector('h1')) return false;
      const containingSection = element.closest('section');
      if (containingSection?.querySelector('h1')) return false;
      return true;
    });

    let observer: IntersectionObserver;
    try {
      observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            const element = entry.target as HTMLElement;
            element.dataset.revealState = 'visible';
            observer.unobserve(element);
          });
        },
        { threshold: 0.12, rootMargin: '0px 0px -40px 0px' },
      );
    } catch {
      return;
    }

    const gridPositions = new Map<Element, number>();
    targets.forEach((element) => {
      const grid = element.parentElement?.classList.contains('grid')
        ? element.parentElement
        : null;
      const position = grid ? (gridPositions.get(grid) ?? 0) : 0;
      if (grid) gridPositions.set(grid, position + 1);
      element.style.setProperty('--reveal-delay', `${Math.min(position * 70, 280)}ms`);
      element.dataset.revealState = 'pending';
      observer.observe(element);
    });

    document.documentElement.classList.add('js', 'reveal-enabled');
    return () => {
      observer.disconnect();
      document.documentElement.classList.remove('js', 'reveal-enabled');
    };
  }, [routeKey]);
}
