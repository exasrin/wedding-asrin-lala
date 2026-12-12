export interface Couple {
  groomName: string;
  brideName: string;
  weddingDate: Date;
  location: string;
  tagline: string;
}

export class CoupleEntity implements Couple {
  constructor(
    public readonly groomName: string,
    public readonly brideName: string,
    public readonly weddingDate: Date,
    public readonly location: string,
    public readonly tagline: string
  ) {
    if (!groomName || !brideName) {
      throw new Error('Couple must have both names');
    }
    if (!(weddingDate instanceof Date)) {
      throw new Error('Wedding date must be a valid Date');
    }
  }

  get coupleNames(): string {
    return `${this.groomName} & ${this.brideName}`;
  }

  get formattedDate(): string {
    return this.weddingDate.toLocaleDateString('id-ID', {
      day: 'numeric',
      month: 'long',
      year: 'numeric'
    });
  }
}
