import { useEffect, useRef } from 'react';

export function useBodyScrollLock(isLocked: boolean): void {
  const scrollYRef = useRef<number>(0);

  useEffect(() => {
    if (isLocked) {
      scrollYRef.current = window.scrollY;
      document.body.style.top = `-${scrollYRef.current}px`;
      document.body.classList.add('scroll-locked');
    } else {
      document.body.classList.remove('scroll-locked');
      document.body.style.top = '';
      window.scrollTo(0, scrollYRef.current);
    }

    return () => {
      document.body.classList.remove('scroll-locked');
      document.body.style.top = '';
    };
  }, [isLocked]);
}
