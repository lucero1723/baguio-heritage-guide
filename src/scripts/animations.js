import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/**
 * Multi-page-safe GSAP setup.
 * Astro ships this as an ES module on every route, so every entry point
 * guards on element existence and the whole set is wrapped in a
 * prefers-reduced-motion matchMedia branch.
 */

let hasStarted = false;

function buildHeroIntro() {
  const hero = document.querySelector('[data-hero]');
  if (!hero) return;

  const eyebrow = hero.querySelectorAll('[data-hero-eyebrow]');
  const title = hero.querySelectorAll('[data-hero-title]');
  const tagline = hero.querySelectorAll('[data-hero-tagline]');
  const ctas = hero.querySelectorAll('[data-hero-cta]');
  const art = hero.querySelectorAll('[data-hero-art]');

  const tl = gsap.timeline({ defaults: { ease: 'power3.out', duration: 0.85 } });

  if (art.length) tl.from(art, { opacity: 0, y: 46, duration: 1.3 }, 0);
  if (eyebrow.length) tl.from(eyebrow, { opacity: 0, y: 14 }, 0.1);
  if (title.length) tl.from(title, { opacity: 0, y: 34, duration: 1 }, '-=0.55');
  if (tagline.length) tl.from(tagline, { opacity: 0, y: 22 }, '-=0.6');
  if (ctas.length) tl.from(ctas, { opacity: 0, y: 18, stagger: 0.1 }, '-=0.55');
}

function buildPageHeaderReveal() {
  const header = document.querySelector('[data-page-header]');
  if (!header) return;

  const parts = header.querySelectorAll('[data-header-el]');
  if (!parts.length) return;

  gsap.from(parts, {
    opacity: 0,
    y: 26,
    duration: 0.8,
    ease: 'power3.out',
    stagger: 0.12,
  });
}

function buildScrollReveals() {
  const items = gsap.utils.toArray('.reveal');
  if (!items.length) return;

  items.forEach((el) => {
    gsap.from(el, {
      opacity: 0,
      y: 30,
      duration: 0.75,
      ease: 'power2.out',
      scrollTrigger: {
        trigger: el,
        start: 'top 88%',
        once: true,
      },
    });
  });
}

function buildScrollProgress() {
  const bar = document.querySelector('[data-scroll-progress]');
  if (!bar) return;

  gsap.fromTo(
    bar,
    { scaleX: 0 },
    {
      scaleX: 1,
      ease: 'none',
      scrollTrigger: {
        trigger: document.documentElement,
        start: 'top top',
        end: 'bottom bottom',
        scrub: 0.3,
      },
    }
  );
}

function buildAnimations() {
  buildHeroIntro();
  buildPageHeaderReveal();
  buildScrollReveals();
  buildScrollProgress();

  // Layout shifts from web fonts and images can desync trigger positions.
  const refresh = () => ScrollTrigger.refresh();
  window.addEventListener('load', refresh, { once: true });
  window.addEventListener('resize', refresh, { passive: true });
}

function start() {
  if (hasStarted) return;
  hasStarted = true;

  const mm = gsap.matchMedia();

  mm.add('(prefers-reduced-motion: no-preference)', () => {
    buildAnimations();
  });

  // Reduced motion: nothing is hidden by default (all tweens are `from`),
  // so we simply leave the DOM in its natural, fully visible state.
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', start, { once: true });
} else {
  start();
}