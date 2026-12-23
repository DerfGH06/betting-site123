import { ArrowUp, ArrowUpRight } from 'lucide-react';
import { footer, site } from '../data/content';

type FooterProps = {
  onNavigate: (href: string) => void;
};

export function Footer({ onNavigate }: FooterProps) {
  const year = new Date().getFullYear();

  return (
    <footer className="relative z-10 border-t border-white/10 bg-ink">
      <div className="container-x pb-[max(2rem,env(safe-area-inset-bottom))] pt-12 md:pb-10 md:pt-16">
        <div className="grid gap-10 md:grid-cols-12 md:gap-8">
          <div className="md:col-span-5">
            <div className="flex items-center gap-2.5">
              <img
                src="/logo-mark.svg"
                alt=""
                width={40}
                height={40}
                aria-hidden="true"
                className="h-10 w-10 shrink-0"
              />
              <span className="display text-[1.65rem] leading-none tracking-[0.05em] sm:text-3xl md:text-4xl md:tracking-[0.06em]">
                {footer.brand}
              </span>
            </div>
            <p className="label mt-4">{footer.title}</p>
            <p className="mt-7 max-w-xs text-xl leading-tight text-bone md:text-2xl">
              Research. Probability.
              <br />
              <span className="text-gold">Transparency.</span>
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
              <a
                href={site.telegramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group -my-3.5 inline-flex items-center gap-1.5 py-3.5 text-[10px] font-semibold uppercase tracking-widest2 text-ash transition-colors duration-300 hover:text-gold"
              >
                Telegram
                <ArrowUpRight
                  className="h-3.5 w-3.5 transition-transform duration-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
              </a>
            </div>
          </div>

          <div className="md:col-span-4 md:col-start-7">
            <p className="label label-gold mb-4">Important</p>
            <p className="max-w-md text-sm leading-[1.8] text-ash">{footer.disclaimer}</p>
            <p className="mt-4 text-sm leading-[1.8] text-ash">
              If gambling stops feeling like a choice, step away and reach out to someone you
              trust or a local support service.
            </p>
          </div>

          <div className="flex flex-col items-start gap-4 md:col-span-2 md:items-end">
            <span className="border border-gold/50 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-widest2 text-gold">
              {footer.age}
            </span>
            <button
              type="button"
              onClick={() => onNavigate('#top')}
              className="group -my-3.5 inline-flex items-center gap-2 py-3.5 text-[10px] font-semibold uppercase tracking-widest2 text-ash transition-colors duration-300 hover:text-bone"
            >
              Back to top
              <ArrowUp
                className="h-3.5 w-3.5 transition-transform duration-500 group-hover:-translate-y-1"
                strokeWidth={1.5}
                aria-hidden="true"
              />
            </button>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-white/10 pt-5 sm:flex-row sm:items-center sm:justify-between">
          <span className="label">
            © {year} {site.brand}. All rights reserved.
          </span>
          <span className="label text-ash/70">{footer.credit}</span>
        </div>
      </div>
    </footer>
  );
}
