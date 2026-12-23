import { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { analyst, telegramCta } from '../data/content';
import { usePrefersReducedMotion } from '../hooks/useScrollAnimations';
import { SplitHeading } from './SplitHeading';
import { TelegramCtaBar } from './TelegramCta';

gsap.registerPlugin(ScrollTrigger);

export function AboutAnalyst() {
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
      id="chapter-05"
      ref={sectionRef}
      data-chapter="05"
      aria-labelledby="analyst-heading"
      className="relative overflow-hidden bg-ink py-24 md:py-32 lg:py-36"
    >
      <div
        className="pointer-events-none absolute -bottom-8 left-[-5vw] select-none opacity-25"
        aria-hidden="true"
      >
        <span
          data-drift="3"
          className="display text-outline block whitespace-nowrap text-[23vw] leading-none"
        >
          {analyst.watermark}
        </span>
      </div>

      <div className="container-x relative z-10">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-center lg:gap-12 xl:gap-20">
          <div className="lg:col-span-5">
            <div className="relative">
              <div
                className="pointer-events-none absolute -left-4 top-10 hidden h-[68%] w-[86%] border border-gold/30 lg:block"
                aria-hidden="true"
              />

              <div
                data-clip-reveal="up"
                className="relative aspect-[4/5] overflow-hidden bg-ink-soft"
              >
                <img
                  src={analyst.image}
                  alt={analyst.imageAlt}
                  loading="lazy"
                  decoding="async"
                  data-parallax="7"
                  className="h-full w-full scale-[1.15] object-cover object-[50%_18%] brightness-[0.86] contrast-[1.05] saturate-[0.88]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/20 to-ink/25" />
                <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_30%,transparent_35%,rgba(10,10,10,0.35)_100%)]" />

                <div className="absolute left-5 top-5 flex items-center gap-2.5 border border-white/20 bg-ink/55 px-3 py-1.5">
                  <span className="h-1.5 w-1.5 bg-gold" aria-hidden="true" />
                  <span className="label text-bone/75">Portrait / 05</span>
                </div>

                <div className="absolute inset-x-5 bottom-5 flex items-end justify-between gap-4">
                  <div>
                    <span className="label text-gold">{analyst.name}</span>
                    <p className="mt-1.5 text-sm text-bone/85">{analyst.imageCaption}</p>
                  </div>
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center border border-white/20 bg-ink/60">
                    <img
                      src="/logo-mark.svg"
                      alt="Mark Blanco monogram"
                      width={28}
                      height={28}
                      className="h-7 w-7"
                    />
                  </span>
                </div>
              </div>

              <div className="mt-4 flex items-center justify-between gap-4">
                <span className="label text-bone/45">Behind the screens</span>
                <span className="label text-bone/45">05 / 07</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 lg:col-start-7">
            <div className="flex items-center gap-3">
              <span className="gold-rule" />
              <span className="label">
                {analyst.chapterLabel} <span className="mx-1.5 text-gold">/</span> {analyst.kicker}
              </span>
            </div>

            <SplitHeading
              ref={headingRef}
              as="h2"
              id="analyst-heading"
              lines={analyst.headlineLines}
              accentWords={analyst.accentWords}
              className="display display-lg mt-7 text-bone"
            />

            <div className="mt-8 grid gap-5 md:mt-10">
              {analyst.paragraphs.slice(0, 2).map((paragraph) => (
                <p key={paragraph} data-reveal className="body-copy max-w-xl">
                  {paragraph}
                </p>
              ))}

              <blockquote
                data-reveal
                className="mt-2 border-l-2 border-gold/70 pl-5 md:pl-6"
              >
                <p className="max-w-xl text-[clamp(1.25rem,2vw,1.75rem)] font-light leading-[1.4] text-bone">
                  {analyst.paragraphs[2]}
                </p>
              </blockquote>
            </div>

            <dl
              data-reveal-stagger
              data-stagger="0.08"
              className="mt-10 grid gap-0 border-t border-white/10 sm:grid-cols-3 sm:gap-6"
            >
              {analyst.meta.map((item) => (
                <div
                  key={item.label}
                  className="border-b border-white/10 py-4 sm:border-b-0 sm:pb-0 sm:pt-4"
                >
                  <dt className="label text-bone/45">{item.label}</dt>
                  <dd className="mt-2 text-sm leading-relaxed text-bone/85">{item.value}</dd>
                </div>
              ))}
            </dl>

            <div
              data-reveal
              className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between"
            >
              <div className="flex items-center gap-3.5">
                <img
                  src="/logo-mark.svg"
                  alt=""
                  width={36}
                  height={36}
                  aria-hidden="true"
                  className="h-9 w-9 shrink-0"
                />
                <div>
                  <span className="display block text-xl leading-none tracking-[0.06em] text-bone">
                    {analyst.signature}
                  </span>
                  <span className="label mt-1.5 block text-bone/45">{analyst.role}</span>
                </div>
              </div>
              <span className="label text-bone/45">No guarantees. Just the work.</span>
            </div>

            <TelegramCtaBar {...telegramCta.bars.analyst} />
          </div>
        </div>
      </div>
    </section>
  );
}
