export interface Event {
  id: string;
  type: 'akad' | 'resepsi';
  startTime: string;
  endTime: string;
  location: string;
  address: string;
}

export class EventEntity implements Event {
  constructor(
    public readonly id: string,
    public readonly type: 'akad' | 'resepsi',
    public readonly startTime: string,
    public readonly endTime: string,
    public readonly location: string,
    public readonly address: string
  ) {
    if (!id || !startTime || !location) {
      throw new Error('Event must have id, startTime, and location');
    }
  }
}
