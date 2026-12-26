import { useLayoutEffect, useRef } from 'react';
import { createPortal } from 'react-dom';

interface MobileBottomNavPortalProps {
  children: React.ReactNode;
  className: string;
  ariaLabel: string;
}

export function MobileBottomNavPortal({ children, className, ariaLabel }: MobileBottomNavPortalProps) {
  const navRef = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const updateNavClearance = () => {
      const nav = navRef.current;
      if (!nav) return;

      const navBounds = nav.getBoundingClientRect();
      if (navBounds.height === 0) {
        document.documentElement.style.removeProperty('--mobile-nav-clearance');
        return;
      }

      const indicatorTop = nav.querySelector('.animated-bottom-nav__indicator')?.getBoundingClientRect().top;
      const occupiedTop = indicatorTop === undefined ? navBounds.top : Math.min(navBounds.top, indicatorTop);
      const clearance = Math.max(0, window.innerHeight - occupiedTop) + 12;
      document.documentElement.style.setProperty('--mobile-nav-clearance', `${Math.ceil(clearance)}px`);
    };

    const resizeObserver = new ResizeObserver(updateNavClearance);
    if (navRef.current) {
      resizeObserver.observe(navRef.current);
      if (navRef.current.firstElementChild) resizeObserver.observe(navRef.current.firstElementChild);
    }

    updateNavClearance();
    window.addEventListener('resize', updateNavClearance);
    window.addEventListener('orientationchange', updateNavClearance);
    window.addEventListener('pageshow', updateNavClearance);

    return () => {
      resizeObserver.disconnect();
      document.documentElement.style.removeProperty('--mobile-nav-clearance');
      window.removeEventListener('resize', updateNavClearance);
      window.removeEventListener('orientationchange', updateNavClearance);
      window.removeEventListener('pageshow', updateNavClearance);
    };
  }, []);

  return createPortal(
    <nav
      ref={navRef}
      className={`mobile-bottom-nav fixed left-0 right-auto z-40 w-screen ${className}`}
      style={{
        bottom: '0px',
        paddingBottom: 'var(--safe-bottom)',
      }}
      aria-label={ariaLabel}
    >
      <span className="mobile-bottom-nav__safe-area" aria-hidden="true" />
      {children}
    </nav>,
    document.body,
  );
}
