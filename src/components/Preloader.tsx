import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { hero, site } from '../data/content';

type PreloaderProps = {
  onComplete: () => void;
};

/**
 * A short, real readiness curtain: it waits for fonts and the hero image, never
 * longer than 2.2s, then lifts to reveal the opening chapter.
 */
export function Preloader({ onComplete }: PreloaderProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const counterRef = useRef<HTMLSpanElement>(null);
  const barRef = useRef<HTMLDivElement>(null);
  const onCompleteRef = useRef(onComplete);
  const [hidden, setHidden] = useState(false);

  onCompleteRef.current = onComplete;

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
    if (reduce) {
      onCompleteRef.current();
      setHidden(true);
      return;
    }

    let cancelled = false;
    let exitTimer: number | undefined;
    let exitTl: gsap.core.Timeline | null = null;
    let introTl: gsap.core.Timeline | null = null;
    let counterTween: gsap.core.Tween | null = null;
    let barTween: gsap.core.Tween | null = null;
    const startedAt = performance.now();
    let finished = false;

    introTl = gsap.timeline();
    introTl
      .fromTo(
        '.preloader-word',
        { yPercent: 112 },
        { yPercent: 0, duration: 0.9, ease: 'expo.out' },
      )
      .fromTo(
        '.preloader-fade',
        { autoAlpha: 0, y: 12 },
        { autoAlpha: 1, y: 0, duration: 0.6, stagger: 0.06, ease: 'power2.out' },
        0.15,
      );

    const counter = { value: 0 };
    counterTween = gsap.to(counter, {
      value: 100,
      duration: 1.25,
      ease: 'power2.inOut',
      onUpdate: () => {
        if (counterRef.current) {
          counterRef.current.textContent = String(Math.round(counter.value)).padStart(3, '0');
        }
      },
    });

    if (barRef.current) {
      barTween = gsap.fromTo(
        barRef.current,
        { scaleX: 0 },
        { scaleX: 1, duration: 1.25, ease: 'power2.inOut', transformOrigin: 'left center' },
      );
    }

    const heroLoaded = new Promise<void>((resolve) => {
      const image = new Image();
      image.onload = () => resolve();
      image.onerror = () => resolve();
      image.src = hero.image;
      if (image.complete) resolve();
    });

    const fontsReady = document.fonts ? document.fonts.ready.then(() => undefined) : Promise.resolve();

    const finish = () => {
      if (finished || cancelled) return;
      finished = true;

      const elapsed = performance.now() - startedAt;
      const wait = Math.max(0, 950 - elapsed);

      exitTimer = window.setTimeout(() => {
        if (cancelled) return;

        counterTween?.kill();
        barTween?.kill();
        if (counterRef.current) counterRef.current.textContent = '100';
        if (barRef.current) gsap.set(barRef.current, { scaleX: 1 });

        onCompleteRef.current();

        exitTl = gsap.timeline({
          onComplete: () => {
            if (!cancelled) setHidden(true);
          },
        });
        exitTl
          .to('.preloader-content', { y: -28, autoAlpha: 0, duration: 0.42, ease: 'power2.in' })
          .to(root, { yPercent: -100, duration: 0.95, ease: 'power4.inOut' }, 0.22);
      }, wait);
    };

    Promise.all([fontsReady, heroLoaded]).then(finish).catch(finish);
    const maxTimer = window.setTimeout(finish, 2200);

    return () => {
      cancelled = true;
      window.clearTimeout(maxTimer);
      if (exitTimer) window.clearTimeout(exitTimer);
      introTl?.kill();
      counterTween?.kill();
      barTween?.kill();
      exitTl?.kill();
      gsap.killTweensOf(root);
    };
  }, []);

  if (hidden) return null;

  return (
    <div
      ref={rootRef}
      className="fixed inset-0 z-[100] flex flex-col justify-between overflow-hidden bg-ink px-5 py-6 text-bone sm:px-8 lg:px-12 xl:px-20"
      aria-hidden="true"
    >
      <div className="pointer-events-none absolute inset-0 opacity-60">
        <div className="absolute left-1/2 top-1/2 h-[70vh] w-[70vh] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gold/[0.07] blur-[120px]" />
      </div>

      <div className="preloader-content relative z-10 flex h-full flex-col justify-between">
        <div className="preloader-fade flex items-center justify-between">
          <span className="label">{site.descriptor}</span>
          <span className="label hidden sm:inline">Est. — Philippines</span>
        </div>

        <div className="flex flex-1 flex-col items-center justify-center">
          <div className="overflow-hidden pb-[0.08em]">
            <div className="preloader-word flex items-start">
              <span className="display text-[clamp(2.4rem,10.5vw,9rem)] leading-[0.82]">
                {site.brand}
              </span>
              <span className="mt-[0.18em] ml-[0.12em] inline-block h-[0.18em] w-[0.18em] min-h-[10px] min-w-[10px] bg-gold" />
            </div>
          </div>
          <p className="preloader-fade label mt-5 text-center text-bone/60">{site.tagline}</p>
        </div>

        <div className="preloader-fade">
          <div className="mb-4 flex items-end justify-between gap-4">
            <span className="label max-w-[220px] leading-relaxed text-ash/80">
              Loading the read
            </span>
            <span className="display text-2xl tabular-nums text-bone md:text-3xl">
              <span ref={counterRef}>000</span>
              <span className="text-ash/50"> / 100</span>
            </span>
          </div>
          <div className="h-px w-full overflow-hidden bg-white/10">
            <div ref={barRef} className="h-full w-full origin-left bg-gold" />
          </div>
        </div>
      </div>
    </div>
  );
}
