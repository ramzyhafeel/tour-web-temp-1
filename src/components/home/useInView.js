import { useEffect, useRef, useState } from 'react';

// Start the animation clock only while this part of the page is on screen.
export default function useInView({ rootMargin = '0px', once = false } = {}) {
  const element = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        setVisible(entry.isIntersecting);
        if (entry.isIntersecting && once) observer.disconnect();
      },
      { threshold: 0.1, rootMargin },
    );
    observer.observe(element.current);
    return () => observer.disconnect();
  }, [rootMargin, once]);
  return [element, visible];
}
