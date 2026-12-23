import { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, ShieldCheck } from 'lucide-react';
import { contact, offer, site } from '../data/content';
import { usePrefersReducedMotion } from '../hooks/useScrollAnimations';
import { SplitHeading } from './SplitHeading';

gsap.registerPlugin(ScrollTrigger);

export function ContactSection() {
  const reduced = usePrefersReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const offerHeadingRef = useRef<HTMLHeadingElement>(null);

  useLayoutEffect(() => {
    if (reduced) return;
    const section = sectionRef.current;
    const headings = [headingRef.current, offerHeadingRef.current].filter(
      (el): el is HTMLHeadingElement => Boolean(el),
    );
    if (!section || headings.length === 0) return;

    const ctx = gsap.context(() => {
      headings.forEach((heading) => {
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
      });
    }, section);

    return () => ctx.revert();
  }, [reduced]);

  return (
    <section
      id="chapter-07"
      ref={sectionRef}
      data-chapter="07"
      aria-labelledby="offer-heading"
      className="relative isolate overflow-hidden bg-ink"
    >
      <div className="relative overflow-hidden border-b border-white/10 bg-ink pb-20 pt-28 md:pb-28 md:pt-36 lg:pb-32 lg:pt-40">
        <div
          className="pointer-events-none absolute right-[-4vw] top-24 select-none opacity-[0.03]"
          aria-hidden="true"
        >
          <span className="display block whitespace-nowrap text-[24vw] leading-none text-bone">
            PA-BET
          </span>
        </div>

        <div className="container-x relative z-10">
          <div className="flex items-start justify-between gap-6">
            <div className="flex items-center gap-3">
              <span className="gold-rule" />
              <span className="label">
                {offer.chapterLabel} <span className="mx-1.5 text-gold">/</span> {offer.kicker}
              </span>
            </div>
            <span className="label hidden text-right text-bone/55 sm:block">{offer.meta}</span>
          </div>

          <SplitHeading
            ref={offerHeadingRef}
            as="h2"
            id="offer-heading"
            lines={offer.headlineLines}
            accentWords={offer.accentWords}
            className="display display-xl mt-8 max-w-[1280px] text-bone md:mt-10"
          />

          <div className="mt-8 grid gap-7 md:mt-10 lg:grid-cols-12 lg:gap-12">
            <p
              data-reveal
              className="max-w-2xl text-[clamp(1.2rem,2.1vw,1.7rem)] font-light leading-[1.45] text-bone lg:col-span-6"
            >
              {offer.lead}
            </p>
            <p data-reveal className="body-copy max-w-xl lg:col-span-6 lg:pt-1">
              {offer.intro}
            </p>
          </div>

          <div
            data-reveal-stagger
            data-stagger="0.08"
            className="mt-12 grid gap-px border border-white/10 bg-white/10 md:mt-16 md:grid-cols-2"
          >
            {offer.steps.map((step) => (
              <article key={step.number} className="flex flex-col bg-ink p-6 md:p-8 lg:p-10">
                <div className="flex items-center gap-4">
                  <span className="label shrink-0 text-gold">{step.number}</span>
                  <span className="h-px flex-1 bg-white/10" aria-hidden="true" />
                </div>
                <h3 className="display mt-5 text-[clamp(1.4rem,2.1vw,1.9rem)] leading-[1.02] text-bone">
                  {step.title}
                </h3>
                <p className="mt-4 text-[15px] leading-[1.75] text-ash">{step.text}</p>
              </article>
            ))}
          </div>

          <div
            data-reveal
            className="mt-10 flex flex-col gap-5 border border-white/10 bg-ink-soft p-6 sm:flex-row sm:items-center sm:gap-6 md:mt-12 md:p-8"
          >
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-gold/40 bg-gold/10 text-gold">
              <ShieldCheck className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
            </span>
            <div className="min-w-0">
              <span className="label label-gold">{offer.privacy.label}</span>
              <h3 className="display mt-2 text-[clamp(1.35rem,2.2vw,1.9rem)] leading-[1.05] text-bone">
                {offer.privacy.heading}
              </h3>
              <p className="mt-2 max-w-2xl text-[15px] leading-[1.75] text-ash">
                {offer.privacy.text}
              </p>
            </div>
          </div>

          <div data-reveal className="mt-10 border border-gold/30 bg-ink-soft md:mt-12">
            <div className="flex flex-col gap-3 border-b border-gold/20 p-6 sm:flex-row sm:items-center sm:justify-between md:p-8">
              <div className="flex items-center gap-3">
                <span className="gold-rule" />
                <span className="label label-gold">Before you join</span>
              </div>
              <span className="label text-bone/40">18+ / Risk notice</span>
            </div>
            <div className="grid gap-6 p-6 md:grid-cols-2 md:gap-10 md:p-8 lg:p-10">
              <h3 className="display text-[clamp(1.5rem,2.4vw,2.25rem)] leading-[1.06] text-bone md:col-span-2">
                {offer.risksTitle} <span className="text-gold">{offer.risksAccent}</span>
              </h3>
              <p className="text-[15px] leading-[1.8] text-bone/85">{offer.risks[0]}</p>
              <p className="text-[15px] leading-[1.8] text-ash">{offer.risks[1]}</p>
            </div>
          </div>

          <div
            data-reveal
            className="mt-12 flex flex-col gap-6 border-t border-white/10 pt-8 sm:flex-row sm:items-center sm:justify-between md:mt-14"
          >
            <div>
              <p className="label label-gold">{offer.ctaKicker}</p>
              <p className="mt-2 max-w-md text-xl leading-snug text-bone md:text-2xl">
                {offer.ctaHeading}
              </p>
            </div>
            <a
              href={site.telegramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-telegram group w-full sm:w-auto"
            >
              <span className="flex flex-col gap-1 text-left">
                <span>{offer.ctaLabel}</span>
                <span className="font-sans text-[9px] font-semibold tracking-widest2 opacity-60">
                  {site.telegramHandle}
                </span>
              </span>
              <span className="btn-arrow" aria-hidden="true">
                <ArrowUpRight className="arrow-nudge h-4 w-4" strokeWidth={1.75} />
              </span>
            </a>
          </div>
        </div>
      </div>

      <div
        id="contact-block"
        className="relative isolate flex min-h-[100svh] flex-col overflow-hidden"
      >
        <div className="absolute inset-0 -z-10 overflow-hidden">
          <img
            src={contact.image}
            alt={contact.imageAlt}
            loading="lazy"
            decoding="async"
            data-parallax="7"
            className="h-full w-full scale-[1.16] object-cover object-[50%_45%] opacity-60"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-ink via-ink/70 to-ink" />
          <div className="absolute inset-0 bg-gradient-to-r from-ink/90 via-ink/45 to-ink/60" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_70%_34%,rgba(214,181,109,0.22),transparent_55%)]" />
          <div className="hero-light pointer-events-none absolute left-[58%] top-[10%] h-[56vh] w-[56vh] rounded-full mix-blend-screen" />
        </div>

        <div className="container-x relative z-10 flex min-h-[100svh] flex-1 flex-col pb-[max(2rem,env(safe-area-inset-bottom))] pt-28 md:pb-12 md:pt-36">
          <div className="flex items-start justify-between gap-6">
            <div className="flex items-center gap-3">
              <span className="gold-rule" />
              <span className="label">
                {contact.chapterLabel} <span className="mx-1.5 text-gold">/</span> {contact.kicker}
              </span>
            </div>
            <span className="label hidden text-right text-bone/55 sm:block">The last word</span>
          </div>

          <div className="flex flex-1 flex-col justify-center py-10 md:py-12">
            <SplitHeading
              ref={headingRef}
              as="h2"
              id="contact-heading"
              lines={contact.headlineLines}
              accentWords={contact.accentWords}
              className="display display-xl text-shadow-deep max-w-[1280px] text-bone"
            />

            <div className="mt-8 grid gap-8 md:mt-10 lg:grid-cols-12 lg:items-end lg:gap-12">
              <div className="lg:col-span-7">
                <p
                  data-reveal
                  className="max-w-xl text-[clamp(1.15rem,2vw,1.6rem)] font-light leading-[1.45] text-bone/85"
                >
                  {contact.paragraphs[0]}
                </p>
                <p
                  data-reveal
                  data-reveal-delay="0.08"
                  className="mt-1 text-[clamp(1.9rem,4vw,3.4rem)] font-light leading-[1.1] text-gold"
                >
                  {contact.paragraphs[1]}
                </p>
              </div>

              <div className="lg:col-span-5 lg:justify-self-end">
                <div
                  data-reveal
                  data-reveal-delay="0.16"
                  className="flex flex-col items-start gap-4 lg:items-end"
                >
                  <a
                    href={site.telegramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-telegram group w-full sm:w-[320px]"
                  >
                    <span className="flex flex-col gap-1 text-left">
                      <span>{contact.buttonLabel}</span>
                      <span className="font-sans text-[9px] font-semibold tracking-widest2 opacity-60">
                        {site.telegramHandle}
                      </span>
                    </span>
                    <span className="btn-arrow" aria-hidden="true">
                      <ArrowUpRight className="arrow-nudge h-4 w-4" strokeWidth={1.75} />
                    </span>
                  </a>
                  <p className="label text-bone/50">{contact.buttonNote}</p>
                </div>
              </div>
            </div>
          </div>

          <div
            data-reveal
            className="flex flex-col gap-3 border-t border-white/15 pt-5 sm:flex-row sm:items-center sm:justify-between"
          >
            <span className="label text-bone/60">{contact.aside}</span>
            <span className="label text-bone/60">
              Sports &amp; Esports Analytics <span className="mx-1.5 text-gold">/</span> 18+ Only
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
