export class AspectRatio {
  constructor(
    public readonly width: number,
    public readonly height: number
  ) {
    if (width <= 0 || height <= 0) {
      throw new Error('AspectRatio dimensions must be positive');
    }
  }

  get value(): number {
    return this.width / this.height;
  }

  get cssValue(): string {
    return `${this.width} / ${this.height}`;
  }

  static fromDimensions(width: number, height: number): AspectRatio {
    return new AspectRatio(width, height);
  }

  static fromRatio(ratio: number): AspectRatio {
    return new AspectRatio(ratio, 1);
  }
}
