import { describe, it, expect } from 'vitest';
import { SwipeGestureResolver } from '../../application/services/SwipeGestureResolver';

describe('SwipeGestureResolver', () => {
  const resolver = new SwipeGestureResolver();

  it('should detect left swipe', () => {
    const result = resolver.resolve({
      startX: 200,
      startY: 100,
      endX: 50,
      endY: 100,
      startTime: 0,
      endTime: 200,
    });

    expect(result.direction).toBe('left');
    expect(result.distance).toBe(150);
  });

  it('should detect right swipe', () => {
    const result = resolver.resolve({
      startX: 50,
      startY: 100,
      endX: 200,
      endY: 100,
      startTime: 0,
      endTime: 200,
    });

    expect(result.direction).toBe('right');
    expect(result.distance).toBe(150);
  });

  it('should return none for small swipe distance', () => {
    const result = resolver.resolve({
      startX: 100,
      startY: 100,
      endX: 120,
      endY: 100,
      startTime: 0,
      endTime: 500,
    });

    expect(result.direction).toBe('none');
  });

  it('should return none for vertical swipe', () => {
    const result = resolver.resolve({
      startX: 100,
      startY: 50,
      endX: 100,
      endY: 200,
      startTime: 0,
      endTime: 200,
    });

    expect(result.direction).toBe('none');
  });

  it('should calculate velocity correctly', () => {
    const result = resolver.resolve({
      startX: 200,
      startY: 100,
      endX: 50,
      endY: 100,
      startTime: 0,
      endTime: 100,
    });

    expect(result.velocity).toBe(1.5); // 150px / 100ms
  });
});
