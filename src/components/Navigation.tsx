import { useEffect, useRef } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { navItems, site } from '../data/content';

type NavigationProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onNavigate: (href: string) => void;
};

export function Navigation({ open, onOpenChange, onNavigate }: NavigationProps) {
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);
  const firstLinkRef = useRef<HTMLAnchorElement>(null);
  const wasOpenRef = useRef(false);

  useEffect(() => {
    if (open) {
      wasOpenRef.current = true;
      const focusTimer = window.setTimeout(() => {
        firstLinkRef.current?.focus({ preventScroll: true });
      }, 480);
      return () => window.clearTimeout(focusTimer);
    }

    if (wasOpenRef.current) {
      wasOpenRef.current = false;
      menuButtonRef.current?.focus({ preventScroll: true });
    }
  }, [open]);

  useEffect(() => {
    if (!open) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onOpenChange(false);
        return;
      }

      if (event.key !== 'Tab') return;

      const overlayFocusable = overlayRef.current
        ? Array.from(
            overlayRef.current.querySelectorAll<HTMLElement>(
              'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
            ),
          ).filter((el) => el.tabIndex !== -1)
        : [];

      const focusable = [menuButtonRef.current, ...overlayFocusable].filter(
        (el): el is HTMLElement => Boolean(el),
      );

      if (focusable.length === 0) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      const activeElement = document.activeElement as HTMLElement | null;

      if (event.shiftKey) {
        if (activeElement === first || !overlayRef.current?.contains(activeElement)) {
          event.preventDefault();
          last.focus();
        }
      } else if (activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [open, onOpenChange]);

  return (
    <>
      <header
        className="fixed inset-x-0 top-0 z-[80] [text-shadow:0_2px_20px_rgba(0,0,0,0.65)]"
        style={{ paddingTop: 'env(safe-area-inset-top)' }}
      >
        <div
          className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-28 bg-gradient-to-b from-ink via-ink/90 to-transparent md:h-32"
          aria-hidden="true"
        />
        <div className="container-x flex items-center justify-between py-5 md:py-6">
          <a
            href="#top"
            onClick={(event) => {
              event.preventDefault();
              onNavigate('#top');
            }}
            className="group flex items-center gap-2.5 text-bone"
            aria-label={`${site.brand} — back to the beginning`}
          >
            <img
              src="/logo-mark.svg"
              alt=""
              width={32}
              height={32}
              aria-hidden="true"
              className="h-8 w-8 shrink-0 md:h-9 md:w-9"
            />
            <span className="display text-[1.25rem] leading-none tracking-[0.05em] sm:text-[1.5rem] md:text-[1.75rem] md:tracking-[0.06em]">
              {site.brand}
            </span>
            <span className="label ml-2 hidden border-l border-white/20 pl-4 text-bone/60 xl:inline">
              {site.descriptor}
            </span>
          </a>

          <button
            ref={menuButtonRef}
            type="button"
            aria-expanded={open}
            aria-controls="site-menu"
            onClick={() => onOpenChange(!open)}
            className="group -my-3.5 flex items-center gap-3 py-3.5 text-bone"
          >
            <span className="label text-bone transition-colors duration-300 group-hover:text-gold">
              {open ? 'Close' : 'Menu'}
            </span>
            <span className="relative flex h-4 w-7 flex-col justify-center" aria-hidden="true">
              <span
                className={`block h-px w-full bg-current transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  open ? 'translate-y-[3px] rotate-45' : 'group-hover:w-[70%]'
                }`}
              />
              <span
                className={`mt-[6px] block h-px w-full bg-current transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  open ? '-translate-y-[4px] -rotate-45' : 'group-hover:ml-auto group-hover:w-[70%]'
                }`}
              />
            </span>
          </button>
        </div>
      </header>

      <div
        id="site-menu"
        ref={overlayRef}
        role="dialog"
        aria-modal="true"
        aria-label="Site navigation"
        aria-hidden={!open}
        className={`fixed inset-0 z-[70] overflow-hidden bg-ink transition-[visibility] duration-700 ${
          open ? 'visible' : 'invisible'
        }`}
        style={{
          clipPath: open ? 'inset(0% 0% 0% 0%)' : 'inset(0% 0% 100% 0%)',
          transition:
            'clip-path 0.85s cubic-bezier(0.76, 0, 0.24, 1), visibility 0.85s cubic-bezier(0.76, 0, 0.24, 1)',
        }}
      >
        <div className="grain-overlay pointer-events-none absolute inset-0 opacity-[0.05]" aria-hidden="true" />
        <div
          className="pointer-events-none absolute -bottom-[7vw] -right-[3vw] select-none opacity-[0.035]"
          aria-hidden="true"
        >
          <span className="display text-[13vw] leading-[0.75] text-bone">{site.brand}</span>
        </div>
        <div
          className="pointer-events-none absolute -left-40 top-1/3 h-[60vh] w-[60vh] rounded-full bg-gold/[0.06] blur-[130px]"
          aria-hidden="true"
        />

        <div className="hide-scrollbar relative z-10 flex h-full flex-col overflow-y-auto overscroll-contain">
          <div className="container-x flex min-h-full flex-1 flex-col pb-6 pt-24 md:pt-36 lg:pb-9">
            <div className="grid flex-1 gap-7 lg:grid-cols-[minmax(0,1.55fr)_minmax(0,0.62fr)] lg:gap-16">
              <nav aria-label="Primary">
                <p
                  className={`label mb-4 transition-all duration-500 md:mb-7 ${
                    open ? 'translate-y-0 opacity-100 delay-200' : 'translate-y-3 opacity-0'
                  }`}
                >
                  Index <span className="mx-2 text-gold">/</span> Five ways in
                </p>
                <ul>
                  {navItems.map((item, index) => (
                    <li
                      key={item.href}
                      className={`transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                        open ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
                      }`}
                      style={{ transitionDelay: open ? `${0.26 + index * 0.065}s` : '0s' }}
                    >
                      <a
                        ref={index === 0 ? firstLinkRef : undefined}
                        href={item.href}
                        tabIndex={open ? 0 : -1}
                        onClick={(event) => {
                          event.preventDefault();
                          onNavigate(item.href);
                        }}
                        className="nav-link-row group text-bone"
                      >
                        <span className="label w-7 shrink-0 text-gold md:w-9">{item.chapter}</span>
                        <span className="flex min-w-0 flex-1 flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6">
                          <span className="display block text-[clamp(1.9rem,5.9vw,5.6rem)] leading-[0.95]">
                            {item.label}
                          </span>
                          <span className="label hidden text-ash/70 transition-colors duration-300 group-hover:text-bone/70 md:inline">
                            {item.meta}
                          </span>
                        </span>
                        <ArrowUpRight
                          className="nav-link-arrow h-6 w-6 shrink-0 md:h-9 md:w-9"
                          strokeWidth={1.25}
                          aria-hidden="true"
                        />
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>

              <aside
                aria-hidden={!open}
                className={`flex flex-col justify-end gap-5 transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] md:gap-7 ${
                  open ? 'translate-y-0 opacity-100 delay-[0.55s]' : 'translate-y-8 opacity-0 delay-0'
                }`}
              >
                <div>
                  <span className="gold-rule mb-5" />
                  <p className="label label-gold mb-3">The short version</p>
                  <p className="max-w-sm text-lg leading-[1.5] text-bone md:text-xl">
                    Chance is not a strategy.
                    <br />
                    <span className="text-ash">Research is not a promise.</span>
                  </p>
                </div>

                <dl className="grid grid-cols-2 gap-x-6 gap-y-3 border-t border-white/10 pt-5 md:gap-y-4 md:pt-6">
                  <div>
                    <dt className="label">Focus</dt>
                    <dd className="mt-1.5 text-sm text-bone/85">Football · Basketball · Esports</dd>
                  </div>
                  <div>
                    <dt className="label">Based in</dt>
                    <dd className="mt-1.5 text-sm text-bone/85">Philippines</dd>
                  </div>
                  <div>
                    <dt className="label">Method</dt>
                    <dd className="mt-1.5 text-sm text-bone/85">Research · Probability · Risk</dd>
                  </div>
                  <div>
                    <dt className="label">Age</dt>
                    <dd className="mt-1.5 text-sm text-bone/85">18+ only</dd>
                  </div>
                </dl>

                <div className="flex flex-col gap-2.5">
                  <a
                    href={site.telegramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    tabIndex={open ? 0 : -1}
                    className="group flex items-center justify-between gap-4 border border-white/15 px-4 py-3.5 transition-colors duration-300 hover:border-gold/70 hover:text-gold"
                  >
                    <span className="label text-current">Telegram — {site.telegramHandle}</span>
                    <ArrowUpRight
                      className="h-4 w-4 transition-transform duration-500 group-hover:translate-x-1 group-hover:-translate-y-1"
                      strokeWidth={1.5}
                      aria-hidden="true"
                    />
                  </a>
                </div>
              </aside>
            </div>

            <div
              className={`mt-7 flex flex-col gap-2 border-t border-white/10 pt-5 transition-all duration-700 sm:flex-row sm:items-center sm:justify-between md:mt-9 ${
                open ? 'translate-y-0 opacity-100 delay-[0.7s]' : 'translate-y-4 opacity-0'
              }`}
            >
              <span className="label">{site.tagline}</span>
              <span className="label hidden sm:inline">18+ only / Philippines</span>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
