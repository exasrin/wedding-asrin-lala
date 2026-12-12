export interface Photo {
  id: string;
  url: string;
  alt: string;
  width: number;
  height: number;
}

export class PhotoEntity implements Photo {
  constructor(
    public readonly id: string,
    public readonly url: string,
    public readonly alt: string,
    public readonly width: number,
    public readonly height: number
  ) {
    if (!id || !url) {
      throw new Error('Photo must have id and url');
    }
    if (width <= 0 || height <= 0) {
      throw new Error('Photo dimensions must be positive');
    }
  }

  get aspectRatio(): number {
    return this.width / this.height;
  }
}
