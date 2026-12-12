import { Section } from '../entities/Section';

export interface ContentRepository {
  getSectionById(id: string): Promise<Section | null>;
  getAllSections(): Promise<Section[]>;
}
