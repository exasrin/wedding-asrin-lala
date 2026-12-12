import { GetGalleryPhotos } from '../application/use-cases/GetGalleryPhotos';
import { GetSectionContent } from '../application/use-cases/GetSectionContent';
import { StaticPhotoRepository } from '../infrastructure/repositories/StaticPhotoRepository';
import { StaticContentRepository } from '../infrastructure/repositories/StaticContentRepository';

export function createDependencies() {
  const photoRepository = new StaticPhotoRepository();
  const contentRepository = new StaticContentRepository();

  return {
    getGalleryPhotos: new GetGalleryPhotos(photoRepository),
    getSectionContent: new GetSectionContent(contentRepository),
  };
}
