import React from 'react';

interface SpotlightCardProps {
  children: React.ReactNode;
  className?: string;
  as?: 'article' | 'div' | 'a';
  href?: string;
  target?: string;
  rel?: string;
}

/**
 * Glassmorphic container with subtle cursor-tracking cyan/blue spotlight rim.
 * Safe on touch devices (CSS hover only activates on pointer hover).
 */
export const SpotlightCard: React.FC<SpotlightCardProps> = ({
  children,
  className = '',
  as = 'article',
  href,
  target,
  rel,
}) => {
  const handlePointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (e.pointerType !== 'mouse') return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    e.currentTarget.style.setProperty('--mx', `${x}px`);
    e.currentTarget.style.setProperty('--my', `${y}px`);
  };

  const mergedClass = `glass-card glass-spotlight glass-card-hover ${className}`;

  if (as === 'a') {
    return (
      <a
        href={href}
        target={target}
        rel={rel}
        onPointerMove={handlePointerMove}
        className={mergedClass}
      >
        {children}
      </a>
    );
  }

  if (as === 'div') {
    return (
      <div onPointerMove={handlePointerMove} className={mergedClass}>
        {children}
      </div>
    );
  }

  return (
    <article onPointerMove={handlePointerMove} className={mergedClass}>
      {children}
    </article>
  );
};
