let activeLocks = 0;
let previousBodyOverflow = '';

export function acquireBodyScrollLock(): () => void {
  const body = typeof document === 'undefined' ? null : document.body;
  if (!body) return () => {};

  if (activeLocks === 0) previousBodyOverflow = body.style.overflow;
  activeLocks += 1;
  body.style.overflow = 'hidden';

  let released = false;
  return () => {
    if (released) return;
    released = true;
    activeLocks = Math.max(0, activeLocks - 1);
    if (activeLocks === 0) {
      body.style.overflow = previousBodyOverflow;
      previousBodyOverflow = '';
    }
  };
}
