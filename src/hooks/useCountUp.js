import { useEffect, useRef, useState } from 'react';

// Recria o counterObserver do script.js original
export function useCountUp(target) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            let current = 0;
            const step = Math.max(1, Math.ceil(target / 40));
            const tick = setInterval(() => {
              current += step;
              if (current >= target) {
                current = target;
                clearInterval(tick);
              }
              setCount(current);
            }, 30);
            observer.unobserve(el);
          }
        });
      },
      { threshold: 0.5 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [target]);

  return { ref, count };
}
