import { ContentRepository } from '../../domain/repositories/ContentRepository';
import { Section } from '../../domain/entities/Section';

export class GetSectionContent {
  constructor(private readonly contentRepository: ContentRepository) {}

  async execute(sectionId: string): Promise<Section | null> {
    return await this.contentRepository.getSectionById(sectionId);
  }

  async executeAll(): Promise<Section[]> {
    return await this.contentRepository.getAllSections();
  }
}
