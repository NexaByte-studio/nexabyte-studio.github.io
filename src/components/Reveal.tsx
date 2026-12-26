import React, { useEffect, useRef, useState } from 'react';

interface RevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}

export const Reveal: React.FC<RevealProps> = ({
  children,
  className = '',
  delay = 0,
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    if (prefersReducedMotion) {
      setVisible(true);
      return;
    }

    const node = ref.current;
    if (!node) return;

    const revealIfAboveOrInView = () => {
      const rect = node.getBoundingClientRect();
      // Reveal immediately if already inside OR skipped above the current viewport
      if (rect.top <= window.innerHeight - 20) {
        setVisible(true);
        return true;
      }
      return false;
    };

    if (revealIfAboveOrInView()) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting || entry.boundingClientRect.top <= window.innerHeight) {
            setVisible(true);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -20px 0px' }
    );

    const handleScrollOrHash = () => {
      if (revealIfAboveOrInView()) {
        observer.disconnect();
        window.removeEventListener('scroll', handleScrollOrHash);
        window.removeEventListener('hashchange', handleScrollOrHash);
      }
    };

    observer.observe(node);
    window.addEventListener('scroll', handleScrollOrHash, { passive: true });
    window.addEventListener('hashchange', handleScrollOrHash);

    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', handleScrollOrHash);
      window.removeEventListener('hashchange', handleScrollOrHash);
    };
  }, []);

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={`reveal ${visible ? 'is-visible' : ''} ${className}`}
    >
      {children}
    </div>
  );
};
