import { describe, it, expect } from 'vitest';
import { CarouselNavigator } from '../../application/services/CarouselNavigator';

describe('CarouselNavigator', () => {
  const totalItems = 5;
  const navigator = new CarouselNavigator(totalItems);

  describe('next', () => {
    it('should navigate to next item', () => {
      expect(navigator.next(0)).toBe(1);
      expect(navigator.next(2)).toBe(3);
    });

    it('should wrap around at the end', () => {
      expect(navigator.next(4)).toBe(0);
    });
  });

  describe('previous', () => {
    it('should navigate to previous item', () => {
      expect(navigator.previous(2)).toBe(1);
      expect(navigator.previous(4)).toBe(3);
    });

    it('should wrap around at the beginning', () => {
      expect(navigator.previous(0)).toBe(4);
    });
  });

  describe('goTo', () => {
    it('should navigate to specific index', () => {
      expect(navigator.goTo(2)).toBe(2);
      expect(navigator.goTo(4)).toBe(4);
    });

    it('should throw error for invalid index', () => {
      expect(() => navigator.goTo(-1)).toThrow();
      expect(() => navigator.goTo(5)).toThrow();
    });
  });

  describe('boundary checks', () => {
    it('should correctly identify first item', () => {
      expect(navigator.isFirst(0)).toBe(true);
      expect(navigator.isFirst(1)).toBe(false);
    });

    it('should correctly identify last item', () => {
      expect(navigator.isLast(4)).toBe(true);
      expect(navigator.isLast(3)).toBe(false);
    });
  });

  describe('canNavigate', () => {
    it('should return true when multiple items exist', () => {
      expect(navigator.canNavigate()).toBe(true);
    });

    it('should return false when only one item exists', () => {
      const singleNavigator = new CarouselNavigator(1);
      expect(singleNavigator.canNavigate()).toBe(false);
    });
  });

  describe('constructor validation', () => {
    it('should throw error for invalid total items', () => {
      expect(() => new CarouselNavigator(0)).toThrow();
      expect(() => new CarouselNavigator(-1)).toThrow();
    });
  });
});
