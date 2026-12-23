import { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Check, Minus } from 'lucide-react';
import { comparison, telegramCta } from '../data/content';
import { usePrefersReducedMotion } from '../hooks/useScrollAnimations';
import { SplitHeading } from './SplitHeading';
import { TelegramCtaBar } from './TelegramCta';

gsap.registerPlugin(ScrollTrigger);

export function MarketComparison() {
  const reduced = usePrefersReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const splitRef = useRef<HTMLDivElement>(null);
  const leftPanelRef = useRef<HTMLDivElement>(null);
  const rightPanelRef = useRef<HTMLDivElement>(null);
  const dividerRef = useRef<HTMLSpanElement>(null);
  const dividerMarkRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    if (reduced) return;
    const section = sectionRef.current;
    const heading = headingRef.current;
    const split = splitRef.current;
    if (!section || !heading || !split) return;

    const ctx = gsap.context(() => {
      const words = Array.from(heading.querySelectorAll<HTMLElement>('.split-word'));
      gsap.fromTo(
        words,
        { yPercent: 112 },
        {
          yPercent: 0,
          duration: 1.15,
          stagger: 0.055,
          ease: 'expo.out',
          scrollTrigger: { trigger: heading, start: 'top 84%', once: true },
        },
      );

      gsap.fromTo(
        [leftPanelRef.current, rightPanelRef.current],
        { clipPath: 'inset(0% 0% 100% 0%)' },
        {
          clipPath: 'inset(0% 0% 0% 0%)',
          duration: 1.25,
          stagger: 0.12,
          ease: 'expo.out',
          scrollTrigger: { trigger: split, start: 'top 82%', once: true },
        },
      );

      gsap.fromTo(
        dividerRef.current,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: split,
            start: 'top 78%',
            end: 'bottom 72%',
            scrub: 0.4,
          },
        },
      );

      gsap.fromTo(
        dividerMarkRef.current,
        { autoAlpha: 0, scale: 0.55, rotate: -18 },
        {
          autoAlpha: 1,
          scale: 1,
          rotate: 0,
          duration: 0.9,
          ease: 'back.out(1.7)',
          scrollTrigger: { trigger: split, start: 'top 58%', once: true },
        },
      );
    }, section);

    return () => ctx.revert();
  }, [reduced]);

  const { left, right } = comparison;

  return (
    <section
      id="chapter-03"
      ref={sectionRef}
      data-chapter="03"
      aria-labelledby="comparison-heading"
      className="relative overflow-hidden bg-ink py-24 md:py-32 lg:py-36"
    >
      <div
        className="pointer-events-none absolute right-[-8vw] top-[10%] select-none opacity-[0.025]"
        aria-hidden="true"
      >
        <span data-drift="5" className="display block text-[34vw] leading-none text-bone">
          {comparison.dividerMark}
        </span>
      </div>

      <div className="container-x relative z-10">
        <div className="flex items-start justify-between gap-6">
          <div className="flex items-center gap-3">
            <span className="gold-rule" />
            <span className="label">
              {comparison.chapterLabel} <span className="mx-1.5 text-gold">/</span>{' '}
              {comparison.kicker}
            </span>
          </div>
          <span className="label hidden text-right text-bone/55 md:block">
            Chance vs. Research
          </span>
        </div>

        <SplitHeading
          ref={headingRef}
          as="h2"
          id="comparison-heading"
          lines={comparison.headlineLines}
          accentWords={comparison.accentWords}
          className="display display-xl mt-8 max-w-[1240px] text-bone md:mt-12"
        />

        <div ref={splitRef} className="relative mt-12 md:mt-16">
          <div className="grid border-y border-white/10 lg:grid-cols-2">
            {/* SIDE A — CASINO */}
            <div
              ref={leftPanelRef}
              className="relative isolate flex min-h-[540px] flex-col overflow-hidden p-6 sm:p-8 lg:min-h-[720px] lg:p-10 xl:p-12"
            >
              <div className="absolute inset-0 -z-10 overflow-hidden" aria-hidden="true">
                <img
                  src={left.image}
                  alt=""
                  loading="lazy"
                  decoding="async"
                  data-parallax="6"
                  className="h-full w-full scale-[1.16] object-cover object-[55%_45%] opacity-45 grayscale-[0.35]"
                />
                <div className="absolute inset-0 bg-gradient-to-b from-ink/75 via-ink/60 to-ink" />
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_22%_18%,rgba(150,66,54,0.25),transparent_52%)]" />
                <span className="absolute -right-4 top-20 select-none opacity-[0.06]">
                  <span className="display block text-[9rem] leading-none text-bone lg:text-[12rem]">
                    HOUSE
                  </span>
                </span>
              </div>

              <div className="flex items-start justify-between gap-4">
                <span className="label label-gold">{left.tag}</span>
                <span className="label text-right text-bone/55">{left.kicker}</span>
              </div>

              <div className="mt-auto pt-24">
                <h3 className="display display-md max-w-[430px] text-bone">{left.title}</h3>
                <ul className="mt-8 border-t border-white/10">
                  {left.items.map((item, index) => (
                    <li
                      key={item}
                      className="flex items-start gap-4 border-b border-white/10 py-4 last:border-b-0"
                    >
                      <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center border border-white/20 text-ash">
                        <Minus className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden="true" />
                      </span>
                      <div className="flex-1">
                        <span className="label mr-2 text-[9px] text-bone/35">
                          0{index + 1}
                        </span>
                        <span className="text-sm leading-[1.65] text-bone/75 sm:text-[15px]">
                          {item}
                        </span>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Mobile / tablet divider */}
            <div className="relative flex items-center justify-center border-y border-white/10 py-7 lg:hidden">
              <span className="absolute inset-x-0 top-1/2 h-px bg-white/10" aria-hidden="true" />
              <span className="relative flex h-14 w-14 items-center justify-center rounded-full border border-gold/60 bg-ink text-xl text-gold">
                {comparison.dividerMark}
              </span>
            </div>

            {/* SIDE B — SPORT */}
            <div
              ref={rightPanelRef}
              className="relative isolate flex min-h-[600px] flex-col overflow-hidden p-6 sm:p-8 lg:min-h-[720px] lg:p-10 xl:p-12"
            >
              <div className="absolute inset-0 -z-10 overflow-hidden" aria-hidden="true">
                <img
                  src={right.image}
                  alt=""
                  loading="lazy"
                  decoding="async"
                  data-parallax="6"
                  className="h-full w-full scale-[1.16] object-cover object-[50%_45%] opacity-50"
                />
                <div className="absolute inset-0 bg-gradient-to-b from-ink/75 via-ink/60 to-ink" />
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_78%_14%,rgba(78,126,96,0.28),transparent_52%)]" />
              </div>

              <div className="flex items-start justify-between gap-4">
                <span className="label label-gold">{right.tag}</span>
                <span className="label text-right text-bone/55">{right.kicker}</span>
              </div>

              <div className="mt-8 flex items-center gap-3">
                {right.secondaryImages.map((image, index) => (
                  <div
                    key={image.src}
                    data-clip-reveal={index === 0 ? 'up' : 'right'}
                    className="relative h-20 w-28 overflow-hidden border border-white/15 sm:h-24 sm:w-36"
                  >
                    <img
                      src={image.src}
                      alt={image.alt}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover"
                    />
                  </div>
                ))}
                <div className="hidden min-w-0 flex-1 flex-col items-end gap-1 pl-2 text-right sm:flex">
                  <span className="label text-[9px] text-bone/40">Beyond the scoreboard</span>
                  <span className="gold-rule !w-8" aria-hidden="true" />
                </div>
              </div>

              <div className="mt-auto pt-12">
                <h3 className="display display-md max-w-[460px] text-bone">{right.title}</h3>
                <ul className="mt-8 grid border-t border-white/10 sm:grid-cols-2 sm:gap-x-8">
                  {right.items.map((item) => (
                    <li
                      key={item}
                      className="flex items-center gap-3 border-b border-white/10 py-3.5"
                    >
                      <Check className="h-3.5 w-3.5 shrink-0 text-gold" strokeWidth={2} aria-hidden="true" />
                      <span className="text-sm leading-snug text-bone/80">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Desktop animated divider */}
          <div
            className="pointer-events-none absolute inset-y-0 left-1/2 hidden -translate-x-1/2 items-center justify-center lg:flex"
            aria-hidden="true"
          >
            <span className="absolute inset-y-0 left-1/2 w-px -translate-x-1/2 bg-white/10" />
            <span
              ref={dividerRef}
              className="absolute inset-y-0 left-1/2 w-px -translate-x-1/2 origin-top bg-gold/80"
            />
            <div ref={dividerMarkRef} className="relative z-10 flex flex-col items-center gap-3">
              <span className="flex h-16 w-16 items-center justify-center rounded-full border border-gold/60 bg-ink font-sans text-2xl text-gold">
                {comparison.dividerMark}
              </span>
              <span className="bg-ink px-2 text-[9px] font-semibold uppercase tracking-widest2 text-bone/55">
                {comparison.dividerCaption}
              </span>
            </div>
          </div>
        </div>

        <div className="mt-14 grid gap-5 border-l-2 border-gold/70 pl-5 md:mt-20 md:grid-cols-12 md:gap-10 md:pl-8">
          <div className="md:col-span-3">
            <p className="label label-gold">{comparison.closingLabel}</p>
          </div>
          <p
            data-reveal
            className="max-w-4xl text-[clamp(1.2rem,2.35vw,2rem)] font-light leading-[1.42] text-bone md:col-span-9"
          >
            Sports analysis provides information that can help evaluate a betting market. However,{' '}
            <span className="text-gold">sports betting is still gambling.</span> Analysis does not
            guarantee a winning result.
          </p>
        </div>

        <TelegramCtaBar {...telegramCta.bars.comparison} />
      </div>
    </section>
  );
}
