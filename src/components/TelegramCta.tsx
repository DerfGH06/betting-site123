import { useEffect, useState } from 'react';
import { ArrowUpRight, Send } from 'lucide-react';
import { site, telegramCta } from '../data/content';

export function FloatingTelegramCta({ loaded }: { loaded: boolean }) {
  const [pastHero, setPastHero] = useState(false);
  const [blockedInView, setBlockedInView] = useState(false);

  useEffect(() => {
    const onScroll = () => setPastHero(window.scrollY > window.innerHeight * 0.45);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  useEffect(() => {
    const targets = [
      document.getElementById('contact-block'),
      document.querySelector('footer'),
    ].filter((el): el is HTMLElement => Boolean(el));
    if (targets.length === 0 || typeof IntersectionObserver === 'undefined') return;
    const visible = new Set<Element>();
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) visible.add(entry.target);
          else visible.delete(entry.target);
        });
        setBlockedInView(visible.size > 0);
      },
      { threshold: 0.01 },
    );
    targets.forEach((target) => observer.observe(target));
    return () => observer.disconnect();
  }, []);

  const show = loaded && pastHero && !blockedInView;

  return (
    <a
      href={site.telegramUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${telegramCta.label} — ${site.telegramHandle}`}
      aria-hidden={!show}
      tabIndex={show ? 0 : -1}
      className={`group fixed inset-x-4 bottom-[max(1rem,env(safe-area-inset-bottom))] z-[60] transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold sm:inset-x-auto sm:bottom-6 sm:right-6 hidden sm:block ${
        show
          ? 'pointer-events-auto translate-y-0 opacity-100'
          : 'pointer-events-none translate-y-8 opacity-0'
      }`}
    >
      <span
        className="cta-ping pointer-events-none absolute inset-0 rounded-full bg-gold/45"
        aria-hidden="true"
      />
      <span className="relative flex items-center gap-3 overflow-hidden rounded-full bg-gradient-to-r from-[#c9a55c] via-[#e6c987] to-[#c9a55c] py-2.5 pl-3 pr-4 text-ink shadow-[0_22px_60px_-16px_rgba(214,181,109,0.7)] ring-1 ring-gold/70 transition-transform duration-500 group-hover:scale-[1.02] sm:py-3 sm:pl-3.5 sm:pr-5">
        <span className="cta-shimmer pointer-events-none absolute inset-0" aria-hidden="true" />
        <span className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-ink text-gold shadow-[0_6px_18px_-6px_rgba(0,0,0,0.7)] sm:h-11 sm:w-11">
          <Send
            className="h-[17px] w-[17px] -rotate-12 transition-transform duration-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            strokeWidth={1.9}
            aria-hidden="true"
          />
        </span>
        <span className="relative flex min-w-0 flex-1 flex-col leading-none">
          <span className="flex items-center gap-1.5 text-[8px] font-extrabold uppercase tracking-[0.2em] text-ink/65">
            <span className="relative flex h-1.5 w-1.5" aria-hidden="true">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-ink/60" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-ink" />
            </span>
            {telegramCta.eyebrow}
          </span>
          <span className="mt-1.5 text-[12.5px] font-extrabold uppercase tracking-[0.12em] sm:text-[13.5px]">
            {telegramCta.label}
          </span>
          <span className="mt-1 text-[9px] font-semibold tracking-[0.18em] text-ink/60">
            {site.telegramHandle}
          </span>
        </span>
        <span
          className="relative ml-1 hidden h-9 w-9 shrink-0 items-center justify-center rounded-full border border-ink/25 transition-colors duration-500 group-hover:border-ink group-hover:bg-ink group-hover:text-gold sm:flex"
          aria-hidden="true"
        >
          <ArrowUpRight className="h-4 w-4" strokeWidth={2} />
        </span>
      </span>
    </a>
  );
}

export function TelegramCtaBar({ kicker, text }: { kicker: string; text: string }) {
  return (
    <div
      data-reveal
      className="relative mt-12 flex flex-col gap-6 overflow-hidden border border-gold/25 bg-ink-soft p-6 sm:flex-row sm:items-center sm:justify-between md:mt-16 md:p-8"
    >
      <span
        className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full bg-gold/10 blur-3xl"
        aria-hidden="true"
      />
      <div className="relative flex items-start gap-4">
        <span className="relative flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-gold text-ink">
          <span
            className="cta-ping pointer-events-none absolute inset-0 rounded-full bg-gold/50"
            aria-hidden="true"
          />
          <Send className="relative h-4 w-4 -rotate-12" strokeWidth={1.9} aria-hidden="true" />
        </span>
        <div>
          <span className="label label-gold">{kicker}</span>
          <p className="mt-1.5 max-w-xl text-[17px] leading-snug text-bone md:text-xl">{text}</p>
        </div>
      </div>
      <a
        href={site.telegramUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="btn-telegram group relative w-full shrink-0 sm:w-auto"
      >
        <span className="flex flex-col gap-1 text-left">
          <span>{telegramCta.label}</span>
          <span className="font-sans text-[9px] font-semibold tracking-widest2 opacity-60">
            {site.telegramHandle}
          </span>
        </span>
        <span className="btn-arrow" aria-hidden="true">
          <ArrowUpRight className="arrow-nudge h-4 w-4" strokeWidth={1.75} />
        </span>
      </a>
    </div>
  );
}
