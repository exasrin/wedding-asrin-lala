export class CarouselNavigator {
  constructor(private readonly totalItems: number) {
    if (totalItems < 1) {
      throw new Error('Carousel must have at least 1 item');
    }
  }

  next(currentIndex: number): number {
    return (currentIndex + 1) % this.totalItems;
  }

  previous(currentIndex: number): number {
    return (currentIndex - 1 + this.totalItems) % this.totalItems;
  }

  goTo(index: number): number {
    if (index < 0 || index >= this.totalItems) {
      throw new Error(`Index ${index} is out of bounds`);
    }
    return index;
  }

  isFirst(index: number): boolean {
    return index === 0;
  }

  isLast(index: number): boolean {
    return index === this.totalItems - 1;
  }

  canNavigate(): boolean {
    return this.totalItems > 1;
  }
}
