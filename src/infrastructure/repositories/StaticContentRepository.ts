import { ContentRepository } from '../../domain/repositories/ContentRepository';
import { Section } from '../../domain/entities/Section';
import { CONTENT_SECTIONS } from '../config/content';

export class StaticContentRepository implements ContentRepository {
  async getSectionById(id: string): Promise<Section | null> {
    const section = CONTENT_SECTIONS.find((s) => s.id === id);
    return Promise.resolve(section || null);
  }

  async getAllSections(): Promise<Section[]> {
    return Promise.resolve([...CONTENT_SECTIONS]);
  }
}
