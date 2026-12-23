import { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { hero } from '../data/content';
import { usePrefersReducedMotion } from '../hooks/useScrollAnimations';
import { SplitHeading } from './SplitHeading';

gsap.registerPlugin(ScrollTrigger);

type HeroSectionProps = {
  loaded: boolean;
};

export function HeroSection({ loaded }: HeroSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const labelRef = useRef<HTMLDivElement>(null);
  const metaRef = useRef<HTMLSpanElement>(null);
  const copyRef = useRef<HTMLDivElement>(null);
  const bottomRef = useRef<HTMLDivElement>(null);
  const bgScaleRef = useRef<HTMLDivElement>(null);
  const reduced = usePrefersReducedMotion();

  useLayoutEffect(() => {
    if (!loaded || reduced) return;
    const section = sectionRef.current;
    const heading = headingRef.current;
    if (!section || !heading) return;

    const ctx = gsap.context(() => {
      const words = Array.from(heading.querySelectorAll<HTMLElement>('.split-word'));
      const copyItems = copyRef.current
        ? (Array.from(copyRef.current.children) as HTMLElement[])
        : [];

      gsap.set(words, { yPercent: 116 });
      gsap.set([labelRef.current, metaRef.current], { autoAlpha: 0, y: 14 });
      gsap.set(copyItems, { autoAlpha: 0, y: 22 });
      gsap.set(bottomRef.current, { autoAlpha: 0, y: 12 });
      gsap.set(bgScaleRef.current, { scale: 1.12 });

      const timeline = gsap.timeline({ defaults: { ease: 'power3.out' } });

      timeline
        .to(bgScaleRef.current, { scale: 1.02, duration: 2.6, ease: 'power2.out' }, 0)
        .to(labelRef.current, { autoAlpha: 1, y: 0, duration: 0.8 }, 0.18)
        .to(metaRef.current, { autoAlpha: 1, y: 0, duration: 0.8 }, 0.28)
        .to(
          words,
          { yPercent: 0, duration: 1.15, stagger: 0.075, ease: 'expo.out' },
          0.34,
        )
        .to(
          copyItems,
          { autoAlpha: 1, y: 0, duration: 0.9, stagger: 0.12, ease: 'power3.out' },
          0.95,
        )
        .to(bottomRef.current, { autoAlpha: 1, y: 0, duration: 0.8 }, 1.4);

      gsap.to(bgScaleRef.current, {
        yPercent: 10,
        ease: 'none',
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });
    }, section);

    return () => ctx.revert();
  }, [loaded, reduced]);

  return (
    <section
      id="chapter-01"
      ref={sectionRef}
      data-chapter="01"
      aria-labelledby="hero-heading"
      className="relative isolate flex min-h-[100svh] flex-col overflow-hidden bg-ink"
    >
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <div ref={bgScaleRef} className="absolute inset-0 will-change-transform">
          <img
            src={hero.image}
            alt={hero.imageAlt}
            width={2200}
            height={1467}
            decoding="async"
            className="h-full w-full object-cover object-[30%_center] md:object-center"
          />
        </div>

        <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/80 to-ink/25 md:via-ink/55" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/25 to-ink/75" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_72%_38%,rgba(214,181,109,0.18),transparent_55%)]" />
        <div className="hero-light pointer-events-none absolute left-[50%] top-[16%] h-[62vh] w-[62vh] rounded-full mix-blend-screen" />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(10,10,10,0.5)_0%,transparent_24%,transparent_76%,rgba(10,10,10,0.5)_100%)]" />
      </div>

      <div className="container-x relative z-10 flex min-h-[100svh] flex-1 flex-col pb-6 pt-24 md:pb-8 md:pt-36">
        <div className="flex items-start justify-between gap-6">
          <div ref={labelRef} className="flex items-center gap-3">
            <span className="gold-rule" />
            <span className="label">
              {hero.chapterLabel} <span className="mx-1.5 text-gold">/</span> The Hook
            </span>
          </div>
          <span ref={metaRef} className="label hidden text-right text-bone/65 sm:block">
            {hero.eyebrow}
          </span>
        </div>

        <div className="relative">
          <SplitHeading
            ref={headingRef}
            as="h1"
            id="hero-heading"
            lines={hero.headlineLines}
            accentWords={hero.accentWords}
            className="display display-hero text-shadow-deep text-bone"
          />
        </div>

        <div className="mt-4 flex flex-col gap-6 lg:mt-5 lg:flex-row lg:items-end lg:justify-between lg:gap-10">
          <div ref={copyRef} className="grid max-w-[540px] gap-3 lg:ml-auto lg:max-w-[380px] lg:gap-2.5">
            {hero.paragraphs.map((paragraph, index) => (
              <p
                key={paragraph}
                className={
                  index === 0
                    ? 'text-[18px] leading-[1.55] text-bone sm:text-lg'
                    : index === 1
                      ? 'text-[15px] leading-[1.55] text-ash sm:text-base'
                      : 'text-[15px] leading-[1.55] text-bone/75 sm:text-sm'
                }
              >
                {paragraph}
              </p>
            ))}
          </div>
        </div>

        <div
          ref={bottomRef}
          className="mt-auto flex items-end justify-between gap-6 md:mt-0"
        >
          <div className="flex items-center gap-4">
            <span className="relative block h-11 w-px overflow-hidden bg-white/20" aria-hidden="true">
              <span className="scroll-dot absolute left-0 top-0 block h-3.5 w-px bg-gold" />
            </span>
            <span className="label text-bone/70">{hero.scrollLabel}</span>
          </div>

          <div
            className="relative hidden sm:flex items-center gap-2"
            aria-hidden="true"
          >
            <svg viewBox="0 0 120 120" className="animate-spin-slow h-12 w-12 text-gold">
              <defs>
                <path
                  id="hero-badge-circle"
                  d="M 60,60 m -45,0 a 45,45 0 1,1 90,0 a 45,45 0 1,1 -90,0"
                />
              </defs>
              <text
                className="fill-bone/70 text-[7.6px] font-semibold uppercase"
                style={{ letterSpacing: '0.16em' }}
              >
                <textPath href="#hero-badge-circle" startOffset="0%">
                  {hero.badgeText}
                </textPath>
              </text>
            </svg>
          </div>
        </div>
      </div>
    </section>
  );
}
