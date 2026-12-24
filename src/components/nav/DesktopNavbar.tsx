import { Home, Mic, CalendarDays, Drama, CircleHelp, Menu, Store } from 'lucide-react';
import type { Router } from '@/lib/router';
import type { SiteSettings } from '@/lib/types';
import { getPublicMerchConfig } from '@/lib/merch';
import { SiteBrand } from '@/components/SiteBrand';

const LINKS = [
  { to: '/', label: 'Home', icon: Home },
  { to: '/open-mic', label: 'Open Mic', icon: Mic },
  { to: '/event', label: 'Event', icon: CalendarDays },
  { to: '/komika', label: 'Komika', icon: Drama },
  { to: '/more', label: 'More', icon: Menu },
];

export function DesktopNavbar({ router, settings }: { router: Router; settings: SiteSettings }) {
  const isActive = (to: string) =>
    to === '/' ? router.path === '/' : router.path.startsWith(to);
  const isGuideActive = router.path === '/panduan';
  const merchConfig = getPublicMerchConfig(settings);

  return (
    <header className="relative sticky top-0 z-40 overflow-hidden border-b border-black bg-[#000000] text-white shadow-[0_4px_20px_rgba(0,0,0,0.3)] backdrop-blur-md before:absolute before:inset-x-0 before:top-0 before:h-0.5 before:bg-gradient-to-r before:from-yellow-400 before:via-white before:to-yellow-400">
      <div className="container-app flex h-16 items-center justify-between md:h-[4.5rem]">
        <button onClick={() => router.navigate('/')} className="group flex min-w-0 items-center gap-2.5 sm:gap-3" aria-label={settings.site_name}>
          <SiteBrand settings={settings} />
        </button>

        <nav className="hidden items-center gap-1 rounded-2xl border border-white/20 bg-black/70 p-1 md:flex">
          {LINKS.map((l) => (
            <button
              key={l.to}
              onClick={() => router.navigate(l.to)}
              className={`rounded-xl px-3.5 py-2 text-sm font-semibold transition-all duration-200 ${
                isActive(l.to)
                  ? 'bg-white text-[#000000] shadow-sm ring-1 ring-slate-200/70'
                  : 'text-white/90 hover:bg-white/15 hover:text-white'
              }`}
            >
              {l.label}
            </button>
          ))}
        </nav>

        <button onClick={() => router.navigate('/open-mic')} className="btn-primary hidden md:inline-flex !rounded-xl !px-4 !py-2.5">
          <Mic className="h-4 w-4" /> Daftar Open Mic
        </button>

        <div className="flex shrink-0 items-center gap-1">
          {merchConfig && (
            <a
              href={merchConfig.shopUrl}
              target="_blank"
              rel="noopener noreferrer"
              data-merch-store-trigger
              className="flex h-10 w-10 items-center justify-center rounded-full text-yellow-300 transition hover:bg-white/15 hover:text-yellow-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70"
              aria-label={`Buka toko Merch ${settings.site_name}`}
              title={`Toko Merch ${settings.site_name}`}
            >
              <Store className="h-5 w-5" />
            </a>
          )}
          <button
            onClick={() => router.navigate('/panduan')}
            className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-white transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70 ${isGuideActive ? 'bg-white/15 shadow-[0_2px_10px_rgba(0,0,0,0.22)] ring-2 ring-white/50' : 'hover:bg-white/15 hover:text-white'}`}
            aria-label="Panduan dan FAQ"
            title="Panduan dan FAQ"
            aria-current={isGuideActive ? 'page' : undefined}
          >
            <CircleHelp className={`h-6 w-6 transition-transform duration-200 ${isGuideActive ? 'scale-110' : ''}`} />
          </button>
        </div>
      </div>
    </header>
  );
}
