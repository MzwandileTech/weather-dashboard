import { useEffect, useState } from 'react';

export default function useScrolled(threshold = 8) {
  const [scrolled, setScrolled] = useState(() => window.scrollY > threshold);

  useEffect(() => {
    const update = () => setScrolled(window.scrollY > threshold);
    window.addEventListener('scroll', update, { passive: true });
    document.addEventListener('scroll', update, {
      passive: true,
      capture: true,
    });
    return () => {
      window.removeEventListener('scroll', update);
      document.removeEventListener('scroll', update, true);
    };
  }, [threshold]);

  return scrolled;
}
