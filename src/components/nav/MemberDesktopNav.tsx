import { BookOpen, ClipboardCheck, ClipboardList, House, Menu, Mic, UserRound } from 'lucide-react';
import type { Router } from '@/lib/router';
import { MemberNotificationBell } from '@/components/nav/MemberNotificationBell';
import { useMemberNotificationCounts } from '@/components/nav/member-notification-counts';
import { SiteBrandLogo } from '@/components/SiteBrand';
import { useAuth } from '@/lib/auth-context';
import type { SiteSettings } from '@/lib/types';

const LINKS = [
  { to: '/member', label: 'Home', icon: House },
  { to: '/member/open-mic', label: 'Open Mic', icon: Mic },
  { to: '/member/materials', label: 'Buku Materi', icon: BookOpen },
  { to: '/member/profile', label: 'Profile', icon: UserRound },
  { to: '/member/evaluations', label: 'Evaluasi', icon: ClipboardList },
  { to: '/member/more', label: 'More', icon: Menu },
];

export function MemberDesktopNav({ router, settings, sticky = true, compact = false }: { router: Router; settings: SiteSettings; sticky?: boolean; compact?: boolean }) {
  const { isEvaluator } = useAuth();
  const { openMic: openMicNotifications, evaluations: evaluationNotifications } = useMemberNotificationCounts();
  const links = isEvaluator ? [...LINKS.slice(0, 2), { to: '/evaluator', label: 'Evaluator', icon: ClipboardCheck }, ...LINKS.slice(2)] : LINKS;
  const isActive = (to: string) => {
    if (to === '/member') return router.path === '/member' || router.path === '/member/komika-recap';
    if (to === '/member/open-mic') {
      return router.path === to
        || router.path.startsWith(`${to}/`)
        || router.path === '/member/open-mic-history';
    }
    if (to === '/member/more') {
      const morePaths = ['/member/more', '/member/help', '/member/roles', '/member/settings'];
      return morePaths.some((path) => router.path === path || router.path.startsWith(`${path}/`));
    }
    return router.path === to || router.path.startsWith(`${to}/`);
  };

  return (
    <header className={`${sticky ? 'sticky top-0' : 'relative'} z-40 overflow-hidden border-b border-black bg-[#000000] text-white shadow-[0_4px_20px_rgba(0,0,0,0.3)] backdrop-blur-md before:absolute before:inset-x-0 before:top-0 before:h-0.5 before:bg-gradient-to-r before:from-yellow-400 before:via-white before:to-yellow-400`}>
      <div className={`container-app flex items-center justify-between ${compact ? 'h-14 md:h-16' : 'h-16 md:h-[4.5rem]'}`}>
        <button onClick={() => router.navigate('/member')} className="group flex min-w-0 items-center gap-2.5 sm:gap-3" aria-label="Member Area">
          <span className="relative flex shrink-0 items-center justify-center transition-transform duration-200 group-hover:scale-[1.03]">
            <SiteBrandLogo settings={settings} />
          </span>
          <span className="flex min-w-0 flex-col text-left leading-tight">
            <span className={`${compact ? 'text-[12px] sm:text-[14px]' : 'text-[13px] sm:text-[15px]'} font-black tracking-[0.02em] text-white`}>MEMBER AREA</span>
            <span className={`${compact ? 'text-[8px] sm:text-[9px]' : 'text-[9px] sm:text-[10px]'} mt-0.5 max-w-[12rem] truncate font-bold tracking-[0.12em] text-white/75`}>{settings.site_short_name}</span>
          </span>
        </button>

        <nav className="hidden items-center gap-1 rounded-2xl border border-white/20 bg-black/70 p-1 shadow-inner md:flex">
          {links.map((item) => {
            const Icon = item.icon;
            const active = isActive(item.to);
            const notificationCount = item.to === '/member/open-mic'
              ? openMicNotifications
              : item.to === '/member/evaluations' ? evaluationNotifications : 0;
            return (
              <button
                key={item.to}
                type="button"
                onClick={() => router.navigate(item.to)}
                aria-label={item.label}
                title={item.label}
                className={`inline-flex items-center gap-1.5 rounded-xl px-2.5 py-2 text-xs font-bold transition-all duration-200 lg:gap-2 lg:px-3.5 lg:text-sm ${
                  active ? 'bg-white text-[#000000] shadow-md ring-1 ring-white/70' : 'text-white hover:bg-white/20'
                }`}
              >
                <span className="relative inline-flex">
                  <Icon className="h-4 w-4" />
                  {notificationCount > 0 && <span className="absolute -right-2 -top-2 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#D4A72C] px-1 text-[9px] font-extrabold text-[#000000]">{notificationCount > 99 ? '99+' : notificationCount}</span>}
                </span>
                <span className="hidden lg:inline">{item.label}</span>
              </button>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <MemberNotificationBell router={router} />
          <button type="button" onClick={() => router.navigate('/member/more')} className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-white/40 bg-white/10 text-white shadow-sm transition hover:bg-white hover:text-blue-700 sm:h-10 sm:w-10 md:hidden" aria-label="Menu member"><Menu className="h-5 w-5" /></button>
        </div>
      </div>
    </header>
  );
}
