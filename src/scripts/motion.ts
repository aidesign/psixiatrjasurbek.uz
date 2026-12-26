import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

declare global {
  interface Window {
    __lenis?: Lenis;
  }
}

export function initMotion() {
  if (typeof window === 'undefined') return;

  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const progressBar = document.querySelector<HTMLElement>('[data-scroll-progress]');

  if (prefersReduced) {
    if (progressBar) {
      const updateStaticProgress = () => {
        const scrollable = document.documentElement.scrollHeight - window.innerHeight;
        const pct = scrollable > 0 ? Math.min(1, Math.max(0, window.scrollY / scrollable)) : 0;
        progressBar.style.transform = `scaleX(${pct})`;
      };
      window.addEventListener('scroll', updateStaticProgress, { passive: true });
      updateStaticProgress();
    }
    return;
  }

  gsap.registerPlugin(ScrollTrigger);

  // Smooth scrolling via Lenis synced cleanly with GSAP ticker
  const lenis = new Lenis({
    duration: 1.08,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    smoothWheel: true,
    touchMultiplier: 1.4,
  });

  window.__lenis = lenis;
  lenis.on('scroll', ScrollTrigger.update);

  gsap.ticker.add((time) => {
    lenis.raf(time * 1000);
  });
  gsap.ticker.lagSmoothing(0);

  // Handle in-page anchor navigation cleanly through Lenis
  document.querySelectorAll<HTMLAnchorElement>('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', (event) => {
      const href = anchor.getAttribute('href');
      if (!href || href === '#') return;
      const target = document.querySelector<HTMLElement>(href);
      if (!target) return;

      event.preventDefault();
      lenis.scrollTo(target, {
        offset: -84,
        duration: 1.05,
        onComplete: () => {
          if (target.id === 'main-content') {
            target.focus({ preventScroll: true });
          }
        },
      });
      history.pushState(null, '', href);
    });
  });

  // Reading progress indicator driven by ScrollTrigger
  if (progressBar) {
    gsap.to(progressBar, {
      scaleX: 1,
      ease: 'none',
      scrollTrigger: {
        trigger: document.documentElement,
        start: 'top top',
        end: 'bottom bottom',
        scrub: 0.15,
      },
    });
  }

  // Subtle hero entrance for non-LCP secondary elements (keeps H1 and Portrait instant for LCP)
  const heroItems = document.querySelectorAll<HTMLElement>('[data-hero-enter]');
  if (heroItems.length > 0) {
    gsap.from(heroItems, {
      y: 16,
      opacity: 0,
      duration: 0.72,
      stagger: 0.08,
      ease: 'power3.out',
      clearProps: 'transform,opacity',
    });
  }

  // Restrained editorial scroll progression on timeline entries and research monographs
  const revealNodes = document.querySelectorAll<HTMLElement>('[data-reveal]');
  revealNodes.forEach((node) => {
    gsap.from(node, {
      y: 22,
      opacity: 0,
      duration: 0.7,
      ease: 'power3.out',
      clearProps: 'transform,opacity',
      scrollTrigger: {
        trigger: node,
        start: 'top 88%',
        once: true,
      },
    });
  });
}
