export interface Section {
  id: string;
  type: string;
  title?: string;
  content: Record<string, unknown>;
}

export class SectionEntity implements Section {
  constructor(
    public readonly id: string,
    public readonly type: string,
    public readonly title: string | undefined,
    public readonly content: Record<string, unknown>
  ) {
    if (!id || !type) {
      throw new Error('Section must have id and type');
    }
  }
}
