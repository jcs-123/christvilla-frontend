import React, { useEffect, useRef, useState } from 'react';

/**
 * Animates children smoothly into view on scroll or after initial paint.
 * Uses double requestAnimationFrame for elements already in the viewport so CSS transitions always play smoothly.
 */
export default function ScrollReveal({
  children,
  animation = 'fade-up',
  delay = 0,
  duration = 750,
  threshold = 0.08,
  className = '',
  as: Component = 'div',
}) {
  const ref = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion || typeof IntersectionObserver === 'undefined') {
      setIsVisible(true);
      return;
    }

    let raf1 = 0;
    let raf2 = 0;

    const triggerVisible = () => {
      raf1 = requestAnimationFrame(() => {
        raf2 = requestAnimationFrame(() => {
          setIsVisible(true);
        });
      });
    };

    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight - 10 && rect.bottom > 0) {
      triggerVisible();
      return () => {
        cancelAnimationFrame(raf1);
        cancelAnimationFrame(raf2);
      };
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          triggerVisible();
          observer.unobserve(el);
        }
      },
      { threshold, rootMargin: '0px 0px -24px 0px' }
    );

    observer.observe(el);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(raf1);
      cancelAnimationFrame(raf2);
    };
  }, [threshold]);

  const hiddenTransforms = {
    'fade-up': 'opacity-0 translate-y-8 scale-[0.98]',
    'fade-down': 'opacity-0 -translate-y-8 scale-[0.98]',
    'fade-left': 'opacity-0 translate-x-8',
    'fade-right': 'opacity-0 -translate-x-8',
    'zoom-in': 'opacity-0 scale-95',
    fade: 'opacity-0',
  };

  const hiddenClass = hiddenTransforms[animation] || hiddenTransforms['fade-up'];

  return (
    <Component
      ref={ref}
      style={{
        transitionDuration: `${duration}ms`,
        transitionDelay: `${delay}ms`,
        transitionTimingFunction: 'cubic-bezier(0.22, 1, 0.36, 1)',
      }}
      className={`transition-all will-change-[transform,opacity] ${
        isVisible ? 'opacity-100 translate-y-0 translate-x-0 scale-100' : hiddenClass
      } ${className}`}
    >
      {children}
    </Component>
  );
}
