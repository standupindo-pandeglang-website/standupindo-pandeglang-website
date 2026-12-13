import { useLayoutEffect, useRef, useState } from 'react';

interface Props {
  text: string;
  className?: string;
}

export function MarqueeText({ text, className = '' }: Props) {
  const viewportRef = useRef<HTMLSpanElement>(null);
  const textRef = useRef<HTMLSpanElement>(null);
  const [isOverflowing, setIsOverflowing] = useState(false);
  const [duration, setDuration] = useState(14);

  useLayoutEffect(() => {
    const viewport = viewportRef.current;
    const measuredText = textRef.current;
    if (!viewport || !measuredText) return;

    const updateOverflow = () => {
      const textWidth = measuredText.scrollWidth;
      setIsOverflowing(textWidth > viewport.clientWidth + 1);
      setDuration(Math.max(8, textWidth / 32));
    };

    updateOverflow();
    if (typeof ResizeObserver !== 'undefined') {
      const observer = new ResizeObserver(updateOverflow);
      observer.observe(viewport);
      observer.observe(measuredText);
      return () => observer.disconnect();
    }

    window.addEventListener('resize', updateOverflow);
    return () => window.removeEventListener('resize', updateOverflow);
  }, [text]);

  return (
    <span
      ref={viewportRef}
      className={`marquee-text ${className}`}
      title={text}
      data-overflow={isOverflowing}
    >
      <span className="marquee-text__track" style={{ animationDuration: `${duration}s` }}>
        <span className="marquee-text__copy">
          <span ref={textRef} className="marquee-text__content">{text}</span>
        </span>
        {isOverflowing && (
          <span className="marquee-text__copy" aria-hidden="true">
            <span className="marquee-text__content">{text}</span>
          </span>
        )}
      </span>
    </span>
  );
}
