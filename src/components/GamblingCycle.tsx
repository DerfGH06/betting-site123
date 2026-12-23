import { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { cycle } from '../data/content';
import { usePrefersReducedMotion } from '../hooks/useScrollAnimations';

gsap.registerPlugin(ScrollTrigger);

function CycleBackdrop() {
  return (
    <div className="absolute inset-0 overflow-hidden" aria-hidden="true">
      <img
        src={cycle.image}
        alt=""
        loading="lazy"
        decoding="async"
        className="h-full w-full object-cover object-[50%_42%] opacity-60"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/85 to-ink/35" />
      <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/25 to-ink/80" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_74%_28%,rgba(214,181,109,0.13),transparent_55%)]" />
    </div>
  );
}

function CycleStatic() {
  return (
    <section
      id="chapter-02"
      data-chapter="02"
      aria-labelledby="cycle-heading-static"
      className="relative isolate overflow-hidden bg-ink py-24 md:py-32"
    >
      <CycleBackdrop />
      <div className="container-x relative z-10">
          <div className="flex items-center gap-3 sm:gap-6">
            <span className="gold-rule" />
            <span className="label">
              {cycle.chapterLabel} <span className="mx-1.5 text-gold">/</span> {cycle.kicker}
            </span>
            <span className="label hidden sm:text-right text-bone/55 sm:block">
              The loop, in three moves
            </span>
          </div>

        <h2
          id="cycle-heading-static"
          className="display mt-10 text-[clamp(3.2rem,13vw,10rem)] leading-[0.86] text-bone"
        >
          <span className="block">{cycle.headlineLead}</span>
          <span className="block text-gold">{cycle.headlineWords[0]}</span>
          <span className="mt-5 block">{cycle.headlineLead}</span>
          <span className="block">{cycle.headlineWords[1]}</span>
        </h2>

        <div className="mt-14 grid gap-8">
          {cycle.steps.map((step) => (
            <div
              key={step.index}
              className="grid gap-3 border-t border-white/15 pt-5 md:grid-cols-12 md:gap-8"
            >
              <div className="flex items-center gap-3 md:col-span-4">
                <span className="label text-gold">{step.index}</span>
                <span className="h-px w-8 bg-white/25" />
                <span className="label text-bone/70">{step.kicker}</span>
              </div>
              <p className="body-copy-strong md:col-span-8">{step.text}</p>
            </div>
          ))}
        </div>

        <div className="mt-14 border-t border-white/15 pt-8">
          <div className="flex items-center gap-3">
            <span className="gold-rule" />
            <span className="label label-gold">{cycle.closingKicker}</span>
          </div>
          <p className="mt-5 max-w-[1280px] text-[clamp(1.5rem,2.9vw,2.5rem)] font-light leading-[1.18] text-bone">
            Sometimes, the hardest thing is knowing <span className="text-gold">when to stop.</span>
          </p>
        </div>
      </div>
    </section>
  );
}

export function GamblingCycle() {
  const reduced = usePrefersReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const bgScaleRef = useRef<HTMLDivElement>(null);
  const bgDetailRef = useRef<HTMLDivElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);
  const spinRef = useRef<HTMLSpanElement>(null);
  const depositRef = useRef<HTMLSpanElement>(null);
  const closingRef = useRef<HTMLDivElement>(null);
  const stepRefs = useRef<(HTMLDivElement | null)[]>([]);

  useLayoutEffect(() => {
    if (reduced) return;

    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      const steps = stepRefs.current.filter((el): el is HTMLDivElement => Boolean(el));
      const step0 = steps[0];
      const step1 = steps[1];
      const step2 = steps[2];

      gsap.set(bgScaleRef.current, { scale: 1.12 });
      gsap.set(bgDetailRef.current, { clipPath: 'inset(100% 0% 0% 0%)' });
      gsap.set(overlayRef.current, { opacity: 0 });
      gsap.set(spinRef.current, { yPercent: 116 });
      gsap.set(depositRef.current, { yPercent: 116 });
      gsap.set(steps, { autoAlpha: 0, y: 26 });
      gsap.set(closingRef.current, { autoAlpha: 0, y: 30 });

      const timeline = gsap.timeline({
        defaults: { ease: 'none' },
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: 'bottom bottom',
          scrub: 0.55,
          invalidateOnRefresh: true,
        },
      });

      timeline
        .to(bgScaleRef.current, { scale: 1, duration: 1 }, 0)
        .to(spinRef.current, { yPercent: 0, duration: 0.12, ease: 'power2.out' }, 0.04)
        .to(step0, { autoAlpha: 1, y: 0, duration: 0.09, ease: 'power2.out' }, 0.07)
        .to(step0, { autoAlpha: 0, y: -20, duration: 0.06, ease: 'power2.in' }, 0.27)
        .to(spinRef.current, { yPercent: -116, duration: 0.1, ease: 'power2.in' }, 0.3)
        .to(
          bgDetailRef.current,
          { clipPath: 'inset(0% 0% 0% 0%)', duration: 0.17, ease: 'power2.inOut' },
          0.3,
        )
        .to(depositRef.current, { yPercent: 0, duration: 0.13, ease: 'power2.out' }, 0.35)
        .to(step1, { autoAlpha: 1, y: 0, duration: 0.09, ease: 'power2.out' }, 0.39)
        .to(step1, { autoAlpha: 0, y: -20, duration: 0.06, ease: 'power2.in' }, 0.57)
        .to(step2, { autoAlpha: 1, y: 0, duration: 0.09, ease: 'power2.out' }, 0.65)
        .to(step2, { autoAlpha: 0, y: -20, duration: 0.06, ease: 'power2.in' }, 0.83)
        .to(overlayRef.current, { opacity: 0.52, duration: 0.15, ease: 'power2.inOut' }, 0.81)
        .to(closingRef.current, { autoAlpha: 1, y: 0, duration: 0.11, ease: 'power2.out' }, 0.87);
    }, section);

    return () => ctx.revert();
  }, [reduced]);

  if (reduced) return <CycleStatic />;

  return (
    <section
      id="chapter-02"
      ref={sectionRef}
      data-chapter="02"
      aria-labelledby="cycle-heading"
      className="relative h-[300vh] bg-ink md:h-[320vh]"
    >
      <div className="sticky top-0 flex h-[100svh] flex-col overflow-hidden">
        <div ref={bgScaleRef} className="absolute inset-0 will-change-transform">
          <CycleBackdrop />
        </div>

        <div
          ref={bgDetailRef}
          className="absolute inset-0 overflow-hidden will-change-transform"
          aria-hidden="true"
        >
          <img
            src={cycle.detailImage}
            alt=""
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover object-[50%_36%] opacity-55"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/85 to-ink/40" />
          <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/25 to-ink/80" />
        </div>

        <div
          ref={overlayRef}
          className="pointer-events-none absolute inset-0 z-[1] bg-ink"
          aria-hidden="true"
        />

        <div className="container-x relative z-10 flex h-full flex-col pb-7 pt-28 md:pb-10 md:pt-32">
        <div className="flex items-start justify-between gap-6 sm:gap-3">
          <div className="flex items-center gap-3">
            <span className="gold-rule" />
            <span className="label">
              {cycle.chapterLabel} <span className="mx-1.5 text-gold">/</span> {cycle.kicker}
            </span>
          </div>
          <span className="label hidden text-right text-bone/55 sm:block">
            The loop, in three moves
          </span>
          <span
            className="absolute inset-0 sm:inset-x-6 sm:top-1/2 -translate-y-1/2 text-[10px] font-semibold tracking-[0.2em] text-gold/60 opacity-0 sm:opacity-100 transition-opacity duration-300 group-hover:opacity-100"
            aria-label="Recovery hope message"
          >
            You can recover — help is here
          </span>
        </div>

          <div className="flex min-h-0 flex-1 flex-col justify-center">
            <h2
              id="cycle-heading"
              className="display text-[clamp(3.4rem,17.5vw,12rem)] leading-[0.84] text-bone"
            >
              <span className="block overflow-hidden pb-[0.05em] -mb-[0.05em]">
                <span className="block">{cycle.headlineLead}</span>
              </span>
              <span className="relative block h-[0.87em] overflow-hidden">
                <span
                  ref={spinRef}
                  className="absolute inset-x-0 top-0 block whitespace-nowrap text-gold will-change-transform"
                >
                  {cycle.headlineWords[0]}
                </span>
                <span
                  ref={depositRef}
                  className="absolute inset-x-0 top-0 block whitespace-nowrap text-bone will-change-transform"
                >
                  {cycle.headlineWords[1]}
                </span>
              </span>
            </h2>
          </div>

          <div className="relative h-[186px] sm:h-[164px] md:h-[172px]">
            {cycle.steps.map((step, index) => (
              <div
                key={step.index}
                ref={(el) => {
                  stepRefs.current[index] = el;
                }}
                className="absolute inset-x-0 bottom-0 flex flex-col gap-3 md:flex-row md:items-end md:justify-between md:gap-10"
              >
                <div className="flex shrink-0 items-center gap-3">
                  <span className="label text-gold">{step.index}</span>
                  <span className="h-px w-8 bg-white/25" aria-hidden="true" />
                  <span className="label text-bone/70">{step.kicker}</span>
                </div>
                <p className="max-w-[560px] text-[17px] leading-[1.55] text-bone sm:text-lg md:text-xl lg:max-w-[680px] lg:text-[1.4rem]">
                  {step.text}
                </p>
              </div>
            ))}

            <div
              ref={closingRef}
              className="absolute inset-x-0 bottom-0 flex flex-col gap-4 will-change-transform"
            >
              <div className="flex items-center gap-3">
                <span className="gold-rule" />
                <span className="label label-gold">{cycle.closingKicker}</span>
              </div>
              <p className="max-w-[1280px] text-[clamp(1.5rem,2.9vw,2.5rem)] font-light leading-[1.16] text-bone">
                Sometimes, the hardest thing is knowing{' '}
                <span className="text-gold">when to stop.</span>
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
