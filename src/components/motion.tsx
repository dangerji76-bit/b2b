import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function useReducedMotion() {
  return typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

/** Hero entrance choreography: staggered rise of provided selector's children. */
export function HeroEntrance({ scope }: { scope: React.RefObject<HTMLElement | null> }) {
  useEffect(() => {
    if (!scope.current) return;
    const reduce = useReducedMotion();
    const targets = scope.current.querySelectorAll('[data-hero]');
    if (reduce) {
      gsap.set(targets, { opacity: 1, y: 0 });
      return;
    }
    gsap.fromTo(
      targets,
      { opacity: 0, y: 28 },
      { opacity: 1, y: 0, duration: 0.9, stagger: 0.12, ease: 'power3.out', delay: 0.15 }
    );
  }, [scope]);
  return null;
}

/** Fade-up on scroll for any element with [data-reveal] inside the returned ref. */
export function ScrollReveal({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!ref.current) return;
    const reduce = useReducedMotion();
    const targets = ref.current.querySelectorAll('[data-reveal]');
    if (reduce) {
      gsap.set(targets, { opacity: 1, y: 0 });
      return;
    }
    const triggers = Array.from(targets).map((el) =>
          ScrollTrigger.create({
            trigger: el,
            start: 'top 86%',
            once: true,
            onEnter: () => gsap.fromTo(el, { opacity: 0, y: 32 }, { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out' }),
          })
        );
    gsap.set(targets, { opacity: 0, y: 32 });
    return () => triggers.forEach((t) => t.kill());
  }, []);
  return <div ref={ref}>{children}</div>;
}

/** Scroll-linked step progression (process page). */
export function StepProgress() {
  useEffect(() => {
    const reduce = useReducedMotion();
    const steps = document.querySelectorAll('[data-step]');
    if (reduce) {
      steps.forEach((s) => s.setAttribute('data-active', 'true'));
      return;
    }
    const triggers: ScrollTrigger[] = [];
    steps.forEach((step) => {
      triggers.push(
        ScrollTrigger.create({
          trigger: step,
          start: 'top 70%',
          end: 'bottom 40%',
          onEnter: () => step.setAttribute('data-active', 'true'),
          onLeaveBack: () => step.removeAttribute('data-active'),
        })
      );
    });
    return () => triggers.forEach((t) => t.kill());
  }, []);
  return null;
}
