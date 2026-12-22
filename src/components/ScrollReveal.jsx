import { useEffect, useRef, useState } from 'react';

export default function ScrollReveal({ children, direction = 'left', delay = 0 }) {
  const [isVisible, setIsVisible] = useState(false);
  const elementRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.1 }
    );

    if (elementRef.current) observer.observe(elementRef.current);

    return () => observer.disconnect();
  }, []);

  // Mapeo de direcciones para mantener el código limpio
  const variants = {
    left: '-translate-x-10',
    right: 'translate-x-10',
    up: 'translate-y-10',
    down: '-translate-y-10',
  };

  return (
    <div
      ref={elementRef}
      style={{ transitionDelay: `${delay}ms` }}
      className={`transition-all duration-1000 ease-out 
        ${isVisible ? 'opacity-100 translate-x-0 translate-y-0' : `opacity-0 ${variants[direction] || variants.left}`}
      `}
    >
      {children}
    </div>
  );
}