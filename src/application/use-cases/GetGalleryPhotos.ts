import { PhotoRepository } from '../../domain/repositories/PhotoRepository';
import { Photo } from '../../domain/entities/Photo';

export class GetGalleryPhotos {
  constructor(private readonly photoRepository: PhotoRepository) {}

  async execute(): Promise<Photo[]> {
    return await this.photoRepository.getAll();
  }
}
