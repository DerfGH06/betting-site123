import { useEffect, useRef, useState } from 'react';
import { chapters } from '../data/content';

type ProgressIndicatorProps = {
  onNavigate: (href: string) => void;
};

export function ProgressIndicator({ onNavigate }: ProgressIndicatorProps) {
  const [active, setActive] = useState(0);
  const fillDesktopRef = useRef<HTMLDivElement>(null);
  const fillMobileRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const sections = chapters
      .map((chapter) => document.getElementById(chapter.id))
      .filter((section): section is HTMLElement => Boolean(section));

    if (sections.length === 0) return;

    let frame = 0;

    const update = () => {
      frame = 0;

      const documentHeight = document.documentElement.scrollHeight;
      const maxScroll = Math.max(0, documentHeight - window.innerHeight);
      const progress = maxScroll > 0 ? Math.min(1, Math.max(0, window.scrollY / maxScroll)) : 0;

      if (fillDesktopRef.current) {
        fillDesktopRef.current.style.transform = `scaleY(${progress})`;
      }
      if (fillMobileRef.current) {
        fillMobileRef.current.style.transform = `scaleX(${progress})`;
      }

      const probe = window.scrollY + window.innerHeight * 0.5;
      let current = 0;
      sections.forEach((section, index) => {
        const top = section.getBoundingClientRect().top + window.scrollY;
        if (probe >= top) current = index;
      });

      setActive((previous) => (previous === current ? previous : current));
    };

    const schedule = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    window.addEventListener('load', schedule);

    return () => {
      if (frame) window.cancelAnimationFrame(frame);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      window.removeEventListener('load', schedule);
    };
  }, []);

  const currentChapter = chapters[active];

  return (
    <>
      {/* Mobile / tablet: a quiet progress hairline at the very top */}
      <div
        className="fixed inset-x-0 top-0 z-[90] h-[2px] bg-white/[0.06] xl:hidden"
        aria-hidden="true"
      >
        <div
          ref={fillMobileRef}
          className="h-full w-full origin-left scale-x-0 bg-gold"
          style={{ transform: 'scaleX(0)' }}
        />
      </div>

      {/* Desktop: a compact chapter rail that clears the content column */}
      <aside
        aria-label="Chapter progress"
        className="fixed right-3 top-1/2 z-[50] hidden -translate-y-1/2 xl:block"
      >
        <div className="flex flex-col items-center gap-3 [text-shadow:0_1px_16px_rgba(0,0,0,0.75)]">
          <span
            key={currentChapter.id}
            className="display text-[1.3rem] leading-none text-bone"
            aria-hidden="true"
          >
            {currentChapter.number}
          </span>

          <div className="relative h-[210px] w-px bg-white/20">
            <div
              ref={fillDesktopRef}
              className="absolute inset-0 origin-top scale-y-0 bg-gold"
              style={{ transform: 'scaleY(0)' }}
            />
            {chapters.map((chapter, index) => {
              const isActive = index === active;
              return (
                <button
                  key={chapter.id}
                  type="button"
                  onClick={() => onNavigate(`#${chapter.id}`)}
                  aria-label={`Go to chapter ${chapter.number}: ${chapter.label}`}
                  aria-current={isActive ? 'step' : undefined}
                  className="group absolute right-0 flex h-7 w-7 -translate-y-1/2 translate-x-1/2 items-center justify-center"
                  style={{ top: `${(index / (chapters.length - 1)) * 100}%` }}
                >
                  <span
                    className={`block rounded-full transition-all duration-500 ${
                      isActive
                        ? 'h-2.5 w-2.5 bg-gold shadow-[0_0_0_3px_rgba(214,181,109,0.16)]'
                        : 'h-1.5 w-1.5 bg-bone/45 group-hover:bg-gold'
                    }`}
                  />
                  <span className="pointer-events-none absolute right-full top-1/2 mr-4 -translate-y-1/2 whitespace-nowrap border border-white/10 bg-ink/90 px-2.5 py-1.5 text-[9px] font-semibold uppercase tracking-widest2 text-bone opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100">
                    {chapter.number} — {chapter.label}
                  </span>
                </button>
              );
            })}
          </div>

          <span
            className="font-sans text-[9px] font-semibold leading-none tracking-widest2 text-bone/45"
            aria-hidden="true"
          >
            /07
          </span>
        </div>
      </aside>
    </>
  );
}
