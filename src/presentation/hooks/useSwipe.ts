import { useEffect, useRef, useCallback } from 'react';
import { SwipeGestureResolver } from '../../application/services/SwipeGestureResolver';

interface UseSwipeOptions {
  onSwipeLeft?: () => void;
  onSwipeRight?: () => void;
  threshold?: number;
}

export function useSwipe(options: UseSwipeOptions): {
  handlePointerDown: (e: React.PointerEvent) => void;
  handlePointerMove: (e: React.PointerEvent) => void;
  handlePointerUp: (e: React.PointerEvent) => void;
} {
  const startXRef = useRef<number>(0);
  const startYRef = useRef<number>(0);
  const startTimeRef = useRef<number>(0);
  const isSwipingRef = useRef<boolean>(false);
  const resolverRef = useRef<SwipeGestureResolver>(new SwipeGestureResolver());

  const handlePointerDown = useCallback((e: React.PointerEvent) => {
    startXRef.current = e.clientX;
    startYRef.current = e.clientY;
    startTimeRef.current = Date.now();
    isSwipingRef.current = true;
  }, []);

  const handlePointerMove = useCallback((e: React.PointerEvent) => {
    if (!isSwipingRef.current) return;
    e.preventDefault();
  }, []);

  const handlePointerUp = useCallback((e: React.PointerEvent) => {
    if (!isSwipingRef.current) return;

    const result = resolverRef.current.resolve({
      startX: startXRef.current,
      startY: startYRef.current,
      endX: e.clientX,
      endY: e.clientY,
      startTime: startTimeRef.current,
      endTime: Date.now(),
    });

    if (result.direction === 'left' && options.onSwipeLeft) {
      options.onSwipeLeft();
    } else if (result.direction === 'right' && options.onSwipeRight) {
      options.onSwipeRight();
    }

    isSwipingRef.current = false;
  }, [options]);

  return {
    handlePointerDown,
    handlePointerMove,
    handlePointerUp,
  };
}
