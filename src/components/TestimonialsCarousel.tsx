import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type FocusEvent,
  type KeyboardEvent,
} from 'react';
import {
  CheckCheck,
  ChevronLeft,
  ChevronRight,
  MessageCircle,
  Paperclip,
  Send,
  Smile,
} from 'lucide-react';
import { transparency } from '../data/content';
import { usePrefersReducedMotion } from '../hooks/useScrollAnimations';

const AUTOPLAY_MS = 4600;
const SCROLL_LOCK_MS = 700;

export function TestimonialsCarousel() {
  const reduced = usePrefersReducedMotion();
  const { feedback, testimonials } = transparency;
  const total = testimonials.length;

  const trackRef = useRef<HTMLDivElement>(null);
  const indexRef = useRef(0);
  const lockRef = useRef(0);
  const targetLeftRef = useRef(-1);
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [focusWithin, setFocusWithin] = useState(false);
  const [inView, setInView] = useState(false);

  const setCurrent = useCallback((next: number) => {
    indexRef.current = next;
    setIndex(next);
  }, []);

  const goTo = useCallback(
    (target: number) => {
      const track = trackRef.current;
      if (!track || total === 0) return;
      const next = ((target % total) + total) % total;
      const card = track.children[next] as HTMLElement | undefined;
      if (!card) return;
      const rawLeft =
        card.getBoundingClientRect().left - track.getBoundingClientRect().left + track.scrollLeft;
      const maxScroll = Math.max(0, track.scrollWidth - track.clientWidth);
      const left = Math.min(Math.max(0, rawLeft), maxScroll);
      const smooth = !reduced;
      targetLeftRef.current = left;
      if (smooth) lockRef.current = Date.now() + SCROLL_LOCK_MS;
      track.scrollTo({ left, behavior: smooth ? 'smooth' : 'auto' });
      setCurrent(next);
    },
    [reduced, setCurrent, total],
  );

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    let frame = 0;
    const onScroll = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(() => {
        frame = 0;
        if (Date.now() < lockRef.current) return;
        if (Math.abs(track.scrollLeft - targetLeftRef.current) < 2) return;
        const cards = Array.from(track.children) as HTMLElement[];
        if (cards.length === 0) return;
        const maxScroll = Math.max(0, track.scrollWidth - track.clientWidth);
        let best = 0;
        if (maxScroll - track.scrollLeft <= 2) {
          best = cards.length - 1;
        } else {
          const trackLeft = track.getBoundingClientRect().left;
          let bestDist = Number.POSITIVE_INFINITY;
          cards.forEach((card, i) => {
            const dist = Math.abs(card.getBoundingClientRect().left - trackLeft);
            if (dist < bestDist) {
              bestDist = dist;
              best = i;
            }
          });
        }
        if (best !== indexRef.current) setCurrent(best);
      });
    };
    track.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      track.removeEventListener('scroll', onScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, [setCurrent]);

  useEffect(() => {
    const track = trackRef.current;
    if (!track || typeof IntersectionObserver === 'undefined') {
      setInView(true);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry) setInView(entry.isIntersecting);
      },
      { threshold: 0.25 },
    );
    observer.observe(track);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (reduced || paused || focusWithin || !inView || total < 2) return;
    const timer = window.setTimeout(() => {
      goTo(index + 1);
    }, AUTOPLAY_MS);
    return () => window.clearTimeout(timer);
  }, [reduced, paused, focusWithin, inView, total, goTo, index]);

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === 'ArrowRight') {
      event.preventDefault();
      goTo(indexRef.current + 1);
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault();
      goTo(indexRef.current - 1);
    }
  };

  const onBlur = (event: FocusEvent<HTMLDivElement>) => {
    if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
      setFocusWithin(false);
    }
  };

  if (total === 0) return null;

  const pad = (value: number) => String(value).padStart(2, '0');

  return (
    <div className="mt-16 md:mt-20">
      <div className="grid gap-8 lg:grid-cols-12 lg:items-end lg:gap-10" data-reveal>
        <div className="lg:col-span-8">
          <div className="flex items-center gap-3">
            <span className="gold-rule" />
            <span className="label label-gold">{feedback.label}</span>
          </div>
          <h3 className="display mt-5 text-[clamp(1.75rem,3.2vw,2.75rem)] leading-[1.02] text-bone">
            {feedback.heading[0]} <span className="text-gold">{feedback.heading[1]}</span>
          </h3>
          <p className="mt-3 max-w-lg text-sm leading-relaxed text-ash">{feedback.note}</p>

          <div className="mt-6 flex items-center gap-4">
            <span className="label tabular-nums text-bone/45">
              <span className="text-bone">{pad(index + 1)}</span> / {pad(total)}
            </span>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => goTo(index - 1)}
                aria-label="Previous client feedback"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 text-bone transition-colors duration-300 hover:border-gold hover:text-gold focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-2 focus-visible:outline-gold"
              >
                <ChevronLeft className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => goTo(index + 1)}
                aria-label="Next client feedback"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 text-bone transition-colors duration-300 hover:border-gold hover:text-gold focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-2 focus-visible:outline-gold"
              >
                <ChevronRight className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>

        <div className="lg:col-span-4" aria-hidden="true" />
      </div>

      <div
        className="mt-8 md:mt-10"
        onPointerEnter={() => setPaused(true)}
        onPointerLeave={() => setPaused(false)}
        onPointerDown={() => setPaused(true)}
        onPointerUp={() => setPaused(false)}
        onPointerCancel={() => setPaused(false)}
        onFocusCapture={() => setFocusWithin(true)}
        onBlurCapture={onBlur}
      >
        <div
          ref={trackRef}
          tabIndex={0}
          role="region"
          aria-roledescription="carousel"
          aria-label="Client feedback"
          onKeyDown={onKeyDown}
          className="hide-scrollbar flex snap-x snap-mandatory items-stretch gap-4 overflow-x-auto pb-4 focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-4 focus-visible:outline-gold/60 md:gap-5"
        >
          {testimonials.map((item, i) => {
            const isTelegram = i % 2 === 0;
            return (
              <article
                key={`${item.name}-${i}`}
                role="group"
                aria-roledescription="slide"
                aria-label={`${i + 1} of ${total}: ${item.tag}`}
                className="w-[85%] max-w-[370px] shrink-0 snap-start sm:w-[360px]"
              >
                <div
                  className="flex h-full flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#0d0d0d] shadow-[0_28px_70px_-36px_rgba(0,0,0,0.95)] transition-all duration-500 hover:-translate-y-1.5 hover:border-gold/30 hover:shadow-[0_0_40px_0px_rgba(214,181,109,0.4)]"
                >
                  <div className="flex items-center gap-3 border-b border-white/10 bg-ink-soft px-4 py-3">
                    <span
                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-[11px] font-bold ${
                        isTelegram
                          ? 'bg-gradient-to-br from-gold to-[#9b7c3f] text-ink'
                          : 'bg-gradient-to-br from-[#3b9cff] to-[#0b5ed7] text-white'
                      }`}
                      aria-hidden="true"
                    >
                      {item.name.charAt(0)}
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-[13px] font-semibold tracking-[0.04em] text-bone">
                        {item.name}
                      </p>
                      <p className="flex items-center gap-1.5 text-[10px] font-medium tracking-[0.04em] text-bone/45">
                        {isTelegram ? (
                          <Send className="h-2.5 w-2.5" aria-hidden="true" />
                        ) : (
                          <MessageCircle className="h-2.5 w-2.5" aria-hidden="true" />
                        )}
                        {isTelegram ? 'via Telegram' : 'via Messenger'} · anonymous
                      </p>
                    </div>
                    <span
                      className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full border ${
                        isTelegram
                          ? 'border-gold/30 bg-gold/10 text-gold'
                          : 'border-[#3b9cff]/40 bg-[#3b9cff]/10 text-[#7fbaff]'
                      }`}
                      aria-hidden="true"
                    >
                      {isTelegram ? (
                        <Send className="h-3 w-3" />
                      ) : (
                        <MessageCircle className="h-3.5 w-3.5" />
                      )}
                    </span>
                  </div>

                  <div className="chat-wallpaper flex flex-1 flex-col px-4 pb-4 pt-4">
                    <span className="label text-[8.5px] text-gold/85">{item.tag}</span>
                    <div className="mt-3 flex">
                      <div
                        className={`relative max-w-[94%] rounded-2xl rounded-bl-md px-4 py-3 text-[13px] leading-[1.68] ${
                          isTelegram
                            ? 'bg-[#2b5278] text-bone/95'
                            : 'bg-[#0b84ff] text-white'
                        }`}
                      >
                        <p>&ldquo;{item.quote}&rdquo;</p>
                        <span
                          className={`mt-2 flex items-center justify-end gap-1 text-[9px] ${
                            isTelegram ? 'text-bone/45' : 'text-white/70'
                          }`}
                        >
                          Delivered
                          <CheckCheck className="h-3 w-3" aria-hidden="true" />
                        </span>
                      </div>
                    </div>
                  </div>

                  <div
                    className="flex items-center gap-1.5 border-t border-white/10 bg-ink-soft px-3 py-2.5"
                    aria-hidden="true"
                  >
                    <span className="flex h-8 w-8 items-center justify-center rounded-full text-bone/35">
                      <Smile className="h-4 w-4" />
                    </span>
                    <span className="flex h-8 w-8 items-center justify-center rounded-full text-bone/35">
                      <Paperclip className="h-4 w-4" />
                    </span>
                    <span className="flex h-8 flex-1 items-center rounded-full border border-white/10 bg-ink px-3.5 text-[11px] text-bone/30">
                      Message…
                    </span>
                    <span
                      className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full ${
                        isTelegram ? 'bg-gold text-ink' : 'bg-[#0b84ff] text-white'
                      }`}
                    >
                      <Send className="h-3.5 w-3.5" />
                    </span>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      <div className="mt-1 flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        <div
          className="flex flex-wrap items-center gap-x-1"
          role="group"
          aria-label="Choose client feedback"
        >
          {testimonials.map((item, i) => (
            <button
              key={`${item.name}-${i}`}
              type="button"
              onClick={() => goTo(i)}
              aria-label={`Go to feedback ${i + 1}: ${item.tag}`}
              aria-current={i === index ? 'true' : undefined}
              className="group flex h-8 items-center px-1 focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-0 focus-visible:outline-gold"
            >
              <span
                className={`block h-1 rounded-full transition-all duration-300 ${
                  i === index ? 'w-7 bg-gold' : 'w-2.5 bg-white/15 group-hover:bg-white/35'
                }`}
              />
            </button>
          ))}
        </div>
        <p className="label max-w-md text-bone/40">{feedback.disclaimer}</p>
      </div>
    </div>
  );
}
