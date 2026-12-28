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
    const navElement = navRef.current;
    let baselineViewportHeight = window.innerHeight;
    let keyboardWasOpen = false;

    const updateKeyboardPosition = () => {
      const nav = navRef.current;
      if (!nav) return;

      const viewport = window.visualViewport;
      const visibleBottom = viewport ? viewport.offsetTop + viewport.height : window.innerHeight;
      const viewportLoss = Math.max(0, baselineViewportHeight - visibleBottom);
      const activeElement = document.activeElement;
      const hasEditableFocus = activeElement instanceof HTMLElement
        && (activeElement.isContentEditable
          || activeElement.matches('input, textarea, select')
          && !activeElement.matches(':disabled, [readonly]'));
      const keyboardOpen = viewportLoss > 120 && (hasEditableFocus || keyboardWasOpen);

      if (keyboardOpen) {
        keyboardWasOpen = true;
        const currentOffset = Number.parseFloat(nav.style.getPropertyValue('--mobile-nav-keyboard-offset')) || 0;
        const correction = baselineViewportHeight - nav.getBoundingClientRect().bottom;
        const offset = Math.max(0, currentOffset + correction);
        nav.style.setProperty('--mobile-nav-keyboard-offset', `${Math.ceil(offset)}px`);
      } else {
        keyboardWasOpen = false;
        baselineViewportHeight = window.innerHeight;
        nav.style.setProperty('--mobile-nav-keyboard-offset', '0px');
      }
    };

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

    const updatePosition = () => {
      updateKeyboardPosition();
      updateNavClearance();
    };

    const resizeObserver = new ResizeObserver(updatePosition);
    if (navElement) {
      resizeObserver.observe(navElement);
      if (navElement.firstElementChild) resizeObserver.observe(navElement.firstElementChild);
    }

    updatePosition();
    window.addEventListener('resize', updatePosition);
    window.addEventListener('orientationchange', updatePosition);
    window.addEventListener('pageshow', updatePosition);
    window.visualViewport?.addEventListener('resize', updatePosition);
    window.visualViewport?.addEventListener('scroll', updatePosition);
    document.addEventListener('focusin', updatePosition);
    document.addEventListener('focusout', updatePosition);

    return () => {
      resizeObserver.disconnect();
      document.documentElement.style.removeProperty('--mobile-nav-clearance');
      navElement?.style.removeProperty('--mobile-nav-keyboard-offset');
      window.removeEventListener('resize', updatePosition);
      window.removeEventListener('orientationchange', updatePosition);
      window.removeEventListener('pageshow', updatePosition);
      window.visualViewport?.removeEventListener('resize', updatePosition);
      window.visualViewport?.removeEventListener('scroll', updatePosition);
      document.removeEventListener('focusin', updatePosition);
      document.removeEventListener('focusout', updatePosition);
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
