import { useEffect, useLayoutEffect, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState<boolean>(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return false;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const query = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onChange = (event: MediaQueryListEvent) => setReduced(event.matches);
    setReduced(query.matches);
    query.addEventListener('change', onChange);
    return () => query.removeEventListener('change', onChange);
  }, []);

  return reduced;
}

/**
 * Declarative, opt-in scroll animations for static editorial elements.
 *
 * data-reveal            fade + rise when the element enters the viewport
 * data-reveal-stagger    stagger direct children (optional data-stagger)
 * data-clip-reveal       clip-path wipe (up | down | left | right)
 * data-parallax          subtle vertical parallax on images (optional value, default 8)
 * data-drift             slow horizontal drift for oversized watermark type
 * data-line-reveal       horizontal or vertical line draw (vertical | horizontal)
 *
 * Elements are fully visible by default, so reduced-motion users and no-JS
 * contexts never lose content. All animations live inside a gsap.context and
 * are reverted on unmount.
 */
export function useScrollAnimations(loaded: boolean) {
  const reduced = usePrefersReducedMotion();

  useLayoutEffect(() => {
    if (!loaded || reduced) return;

    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('[data-reveal]').forEach((el) => {
        const delay = Number.parseFloat(el.dataset.revealDelay ?? '0');
        const y = Number.parseFloat(el.dataset.revealY ?? '32');
        gsap.fromTo(
          el,
          { y, autoAlpha: 0 },
          {
            y: 0,
            autoAlpha: 1,
            duration: 1.05,
            delay,
            ease: 'power3.out',
            scrollTrigger: { trigger: el, start: 'top 88%', once: true },
          },
        );
      });

      gsap.utils.toArray<HTMLElement>('[data-reveal-stagger]').forEach((group) => {
        const children = Array.from(group.children) as HTMLElement[];
        if (children.length === 0) return;
        const stagger = Number.parseFloat(group.dataset.stagger ?? '0.09');
        gsap.fromTo(
          children,
          { y: 30, autoAlpha: 0 },
          {
            y: 0,
            autoAlpha: 1,
            duration: 0.9,
            stagger,
            ease: 'power3.out',
            scrollTrigger: { trigger: group, start: 'top 86%', once: true },
          },
        );
      });

      gsap.utils.toArray<HTMLElement>('[data-clip-reveal]').forEach((el) => {
        const direction = el.dataset.clipReveal ?? 'up';
        const from =
          direction === 'up'
            ? 'inset(100% 0% 0% 0%)'
            : direction === 'down'
              ? 'inset(0% 0% 100% 0%)'
              : direction === 'left'
                ? 'inset(0% 100% 0% 0%)'
                : 'inset(0% 0% 0% 100%)';

        gsap.fromTo(
          el,
          { clipPath: from },
          {
            clipPath: 'inset(0% 0% 0% 0%)',
            duration: 1.35,
            ease: 'expo.out',
            scrollTrigger: { trigger: el, start: 'top 88%', once: true },
          },
        );
      });

      gsap.utils.toArray<HTMLElement>('[data-parallax]').forEach((el) => {
        const amount = Number.parseFloat(el.dataset.parallax ?? '8');
        gsap.fromTo(
          el,
          { yPercent: -amount },
          {
            yPercent: amount,
            ease: 'none',
            scrollTrigger: {
              trigger: el.parentElement ?? el,
              start: 'top bottom',
              end: 'bottom top',
              scrub: true,
            },
          },
        );
      });

      gsap.utils.toArray<HTMLElement>('[data-drift]').forEach((el) => {
        const amount = Number.parseFloat(el.dataset.drift ?? '6');
        gsap.fromTo(
          el,
          { xPercent: -amount },
          {
            xPercent: amount,
            ease: 'none',
            scrollTrigger: {
              trigger: el.parentElement ?? el,
              start: 'top bottom',
              end: 'bottom top',
              scrub: true,
            },
          },
        );
      });

      gsap.utils.toArray<HTMLElement>('[data-line-reveal]').forEach((el) => {
        const vertical = el.dataset.lineReveal === 'vertical';
        gsap.fromTo(
          el,
          { scaleX: vertical ? 1 : 0, scaleY: vertical ? 0 : 1 },
          {
            scaleX: 1,
            scaleY: 1,
            duration: 1.25,
            ease: 'expo.out',
            transformOrigin: vertical ? 'center top' : 'left center',
            scrollTrigger: { trigger: el, start: 'top 92%', once: true },
          },
        );
      });
    });

    const refresh = () => ScrollTrigger.refresh();
    document.fonts?.ready.then(refresh).catch(() => undefined);
    window.addEventListener('load', refresh);

    return () => {
      window.removeEventListener('load', refresh);
      ctx.revert();
    };
  }, [loaded, reduced]);

  return { reduced };
}
