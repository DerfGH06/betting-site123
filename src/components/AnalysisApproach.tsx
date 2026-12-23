import { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { approach, telegramCta } from '../data/content';
import { usePrefersReducedMotion } from '../hooks/useScrollAnimations';
import { SplitHeading } from './SplitHeading';
import { TelegramCtaBar } from './TelegramCta';

gsap.registerPlugin(ScrollTrigger);

export function AnalysisApproach() {
  const reduced = usePrefersReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);

  useLayoutEffect(() => {
    if (reduced) return;
    const section = sectionRef.current;
    const heading = headingRef.current;
    if (!section || !heading) return;

    const ctx = gsap.context(() => {
      const words = Array.from(heading.querySelectorAll<HTMLElement>('.split-word'));
      gsap.fromTo(
        words,
        { yPercent: 112 },
        {
          yPercent: 0,
          duration: 1.15,
          stagger: 0.06,
          ease: 'expo.out',
          scrollTrigger: { trigger: heading, start: 'top 84%', once: true },
        },
      );
    }, section);

    return () => ctx.revert();
  }, [reduced]);

  return (
    <section
      id="chapter-04"
      ref={sectionRef}
      data-chapter="04"
      aria-labelledby="approach-heading"
      className="relative overflow-hidden border-y border-white/[0.06] bg-ink-soft py-24 md:py-32 lg:py-36"
    >
      <div
        className="pointer-events-none absolute -top-6 right-[-6vw] select-none opacity-[0.025]"
        aria-hidden="true"
      >
        <span data-drift="4" className="display block whitespace-nowrap text-[22vw] leading-none text-bone">
          RESEARCH
        </span>
      </div>

      <div className="container-x relative z-10">
        <div className="flex items-start justify-between gap-6">
          <div className="flex items-center gap-3">
            <span className="gold-rule" />
            <span className="label">
              {approach.chapterLabel} <span className="mx-1.5 text-gold">/</span> {approach.kicker}
            </span>
          </div>
          <span className="label hidden text-right text-bone/55 md:block">
            Four lenses. One disciplined read.
          </span>
        </div>

        <div className="mt-8 grid gap-8 md:mt-12 lg:grid-cols-12 lg:items-end lg:gap-12">
          <SplitHeading
            ref={headingRef}
            as="h2"
            id="approach-heading"
            lines={approach.headlineLines}
            accentWords={approach.accentWords}
            className="display display-xl text-bone lg:col-span-8"
          />
          <p
            data-reveal
            className="body-copy max-w-md lg:col-span-4 lg:justify-self-end lg:pb-1"
          >
            {approach.intro}
          </p>
        </div>

        <div className="mt-16 grid gap-14 md:mt-20 lg:grid-cols-12 lg:gap-12 xl:gap-20">
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <div className="relative pb-14 pr-8 sm:pr-12 lg:pb-16">
                <span
                  className="pointer-events-none absolute -left-3 -top-4 h-20 w-20 border-l border-t border-gold/50 sm:-left-4 sm:-top-6 sm:h-28 sm:w-28"
                  aria-hidden="true"
                />

                <div
                  data-clip-reveal="up"
                  className="relative aspect-[4/5] overflow-hidden border border-white/10 bg-ink"
                >
                  <img
                    src={approach.mainImage}
                    alt={approach.mainImageAlt}
                    loading="lazy"
                    decoding="async"
                    data-parallax="7"
                    className="h-full w-full scale-[1.16] object-cover object-[62%_center]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/10 to-ink/20" />

                  <div className="absolute left-5 top-5 flex items-center gap-2.5">
                    <span className="soft-pulse h-1.5 w-1.5 rounded-full bg-gold" aria-hidden="true" />
                    <span className="label text-bone/75">The desk / in progress</span>
                  </div>

                  <div className="absolute inset-x-5 bottom-5 flex items-end justify-between gap-4">
                    <span className="label max-w-[44%] leading-relaxed text-bone/80 sm:max-w-[210px]">
                      Screens on. Assumptions off.
                    </span>
                    <span className="display hidden text-3xl leading-none text-gold sm:block">04</span>
                  </div>
                </div>

                <div
                  data-clip-reveal="right"
                  className="absolute -bottom-1 right-0 w-[46%] overflow-hidden border-4 border-ink-soft bg-ink shadow-[0_24px_60px_rgba(0,0,0,0.55)]"
                >
                  <div className="aspect-[4/3] overflow-hidden">
                    <img
                      src={approach.sideImage}
                      alt={approach.sideImageAlt}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
                    />
                  </div>
                  <div className="flex items-center justify-between gap-2 bg-ink px-3 py-2">
                    <span className="label text-[9px] text-bone/60">Esports arena</span>
                    <span className="label text-[9px] text-gold">02 / 04</span>
                  </div>
                </div>
              </div>

              <div className="mt-6 hidden items-center justify-between border-t border-white/10 pt-4 lg:flex">
                <span className="label text-bone/45">Field notes / Philippines</span>
                <span className="label text-bone/45">Read slowly</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="mb-5 flex items-center justify-between">
              <span className="label label-gold">The four lenses</span>
              <span className="label text-bone/40">01 — 04</span>
            </div>

            <div data-reveal-stagger data-stagger="0.11">
              {approach.items.map((item) => (
                <article
                  key={item.number}
                  tabIndex={0}
                  aria-label={`${item.title}: ${item.copy}`}
                  className="process-row group py-7 focus-visible:outline-offset-4 md:py-9"
                >
                  <div className="flex items-start gap-5 md:gap-8">
                    <span className="process-number display shrink-0 text-[clamp(3rem,5.5vw,5.25rem)] leading-[0.8]">
                      {item.number}
                    </span>

                    <div className="min-w-0 flex-1">
                      <div className="flex items-start justify-between gap-4">
                        <h3 className="process-title display display-sm text-bone">
                          {item.title}
                        </h3>
                        <div className="process-thumb relative hidden h-16 w-24 shrink-0 overflow-hidden border border-white/15 md:block">
                          <img
                            src={item.image}
                            alt=""
                            loading="lazy"
                            decoding="async"
                            className="h-full w-full object-cover"
                          />
                        </div>
                      </div>

                      <p className="mt-3 max-w-[540px] text-sm leading-[1.75] text-ash md:mt-4 md:text-[15px]">
                        {item.copy}
                      </p>

                      <div className="mt-5 h-36 w-full overflow-hidden border border-white/10 md:hidden">
                        <img
                          src={item.image}
                          alt={item.imageAlt}
                          loading="lazy"
                          decoding="async"
                          className="h-full w-full object-cover"
                        />
                      </div>
                    </div>
                  </div>
                </article>
              ))}
            </div>

            <div
              data-reveal
              className="mt-9 flex flex-col gap-3 border-t border-white/10 pt-6 sm:flex-row sm:items-center sm:justify-between"
            >
              <p className="text-lg text-bone md:text-xl">{approach.closing}</p>
              <span className="label text-bone/45">Research first. Always.</span>
            </div>

            <TelegramCtaBar {...telegramCta.bars.approach} />
          </div>
        </div>
      </div>
    </section>
  );
}
