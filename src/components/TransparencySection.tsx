import { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { X } from 'lucide-react';
import { telegramCta, transparency } from '../data/content';
import { usePrefersReducedMotion } from '../hooks/useScrollAnimations';
import { SplitHeading } from './SplitHeading';
import { TestimonialsCarousel } from './TestimonialsCarousel';
import { TelegramCtaBar } from './TelegramCta';

gsap.registerPlugin(ScrollTrigger);

export function TransparencySection() {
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
          stagger: 0.065,
          ease: 'expo.out',
          scrollTrigger: { trigger: heading, start: 'top 84%', once: true },
        },
      );
    }, section);

    return () => ctx.revert();
  }, [reduced]);

  return (
    <section
      id="chapter-06"
      ref={sectionRef}
      data-chapter="06"
      aria-labelledby="transparency-heading"
      className="relative overflow-hidden border-y border-white/[0.06] bg-ink-soft py-20 md:py-28 lg:py-32"
    >
      <div
        className="pointer-events-none absolute right-[-2vw] top-[18%] select-none opacity-[0.035]"
        aria-hidden="true"
      >
        <span className="display block text-[34vw] leading-none text-bone">18+</span>
      </div>

      <div className="relative z-10">
        <div className="overflow-hidden border-y border-white/10 py-4 md:py-5">
          <div className="marquee-track marquee-track--slow">
            {[0, 1].map((copyIndex) => (
              <div
                key={copyIndex}
                className="flex shrink-0 items-center"
                aria-hidden={copyIndex === 1}
              >
                {transparency.ticker.map((item) => (
                  <span
                    key={`${item}-${copyIndex}`}
                    className="flex shrink-0 items-center gap-7 pr-7 md:gap-11 md:pr-11"
                  >
                    <span className="display whitespace-nowrap text-xl tracking-[0.06em] text-bone/80 md:text-2xl">
                      {item}
                    </span>
                    <span className="text-sm text-gold md:text-base" aria-hidden="true">
                      ✦
                    </span>
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>

        <div className="container-x pt-16 md:pt-20 lg:pt-24">
          <div className="flex items-start justify-between gap-6">
            <div className="flex items-center gap-3">
              <span className="gold-rule" />
              <span className="label">
                {transparency.chapterLabel} <span className="mx-1.5 text-gold">/</span>{' '}
                {transparency.kicker}
              </span>
            </div>
            <span className="label hidden text-right text-bone/55 md:block">
              Honest by design
            </span>
          </div>

          <SplitHeading
            ref={headingRef}
            as="h2"
            id="transparency-heading"
            lines={transparency.headlineLines}
            lineClassNames={[undefined, 'text-gold']}
            className="display display-xl mt-8 max-w-[1280px] text-bone md:mt-12"
          />

          <div className="mt-12 grid gap-10 md:mt-16 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-7">
              <p
                data-reveal
                className="max-w-3xl text-[clamp(1.35rem,2.55vw,2.2rem)] font-light leading-[1.38] text-bone"
              >
                {transparency.lead}
              </p>

              <div
                data-reveal-stagger
                data-stagger="0.12"
                className="mt-9 grid gap-6 sm:grid-cols-2 md:mt-11"
              >
                {transparency.statements.map((statement, index) => (
                  <div key={statement} className="border-t border-white/10 pt-4">
                    <span className="label text-gold">0{index + 1}</span>
                    <p className="mt-3 max-w-sm text-[15px] leading-[1.75] text-ash">
                      {statement}
                    </p>
                  </div>
                ))}
              </div>

              <div
                data-reveal
                className="mt-10 flex items-start gap-4 border-l-2 border-gold/60 pl-5"
              >
                <p className="max-w-xl text-sm leading-[1.8] text-bone/70">
                  If gambling stops feeling like a choice, step away and reach out to someone you
                  trust or a local support service.
                </p>
              </div>
            </div>

            <aside className="lg:col-span-5">
              <div data-reveal className="relative border border-white/10 bg-ink p-6 md:p-8">
                <div className="flex items-start justify-between gap-5">
                  <div>
                    <span className="label label-gold">Accountability</span>
                    <h3 className="display mt-3 text-[clamp(1.55rem,2.5vw,2.35rem)] leading-[1.04] text-bone">
                      What you will <span className="text-gold">never</span> see here
                    </h3>
                  </div>
                  <span className="display shrink-0 text-4xl leading-none text-gold/80">18+</span>
                </div>

                <ul className="mt-6 border-t border-white/10">
                  {transparency.policyItems.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 border-b border-white/10 py-4 last:border-b-0"
                    >
                      <X
                        className="mt-0.5 h-4 w-4 shrink-0 text-gold"
                        strokeWidth={1.75}
                        aria-hidden="true"
                      />
                      <span className="text-sm leading-relaxed text-bone/80">{item}</span>
                    </li>
                  ))}
                </ul>

                <p className="mt-6 text-xs leading-relaxed text-ash/70">
                  No exceptions. If a claim sounds too certain, it probably is.
                </p>
              </div>
            </aside>
          </div>

          <TestimonialsCarousel />

          <TelegramCtaBar {...telegramCta.bars.transparency} />

          <div
            data-reveal
            className="mt-14 flex flex-col gap-3 border-t border-white/10 pt-6 sm:flex-row sm:items-center sm:justify-between md:mt-16"
          >
            <p className="label text-bone/50">For adults 18 and over only.</p>
            <p className="label text-bone/50">Research reduces guesswork. It does not remove risk.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
