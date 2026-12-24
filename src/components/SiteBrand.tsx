import type { SiteSettings } from '@/lib/types';

export function SiteBrandLogo({ settings }: { settings: SiteSettings }) {
  return (
    <span className="site-brand-logo-light-leak relative isolate block h-[52px] w-auto overflow-hidden rounded-md sm:h-[60px]">
      <img src={settings.logo_url ?? '/assets/images/Standupindo%20Pandeglang%20Logo.png'} alt={settings.site_name} width={640} height={859} className="block h-full w-auto rounded-md object-contain" />
    </span>
  );
}

export function SiteBrand({ settings }: { settings: SiteSettings }) {
  const [brandFirst, ...brandRest] = settings.site_short_name.trim().split(/\s+/);
  const brandSecond = brandRest.join(' ');

  return (
    <>
      <span className="relative flex shrink-0 items-center justify-center transition-transform duration-200 group-hover:scale-[1.03]">
        <SiteBrandLogo settings={settings} />
      </span>
      <span className="site-brand-light-leak-text hidden max-w-[18rem] truncate text-[15px] font-black tracking-[-0.02em] text-white sm:inline sm:text-[15px]" data-light-leak={settings.site_short_name}>{settings.site_short_name}</span>
      <span className="site-brand-light-leak-text flex max-w-[10rem] flex-col truncate text-left text-[13px] font-black leading-tight tracking-[-0.025em] text-white sm:hidden" data-light-leak={settings.site_short_name}>
        <span className="truncate">{brandFirst || settings.site_short_name}</span>
        {brandSecond && <span className="mt-0.5 truncate text-[13px] leading-tight tracking-[-0.025em] text-white">{brandSecond}</span>}
      </span>
    </>
  );
}
