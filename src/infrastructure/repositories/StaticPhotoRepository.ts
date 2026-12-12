import { PhotoRepository } from '../../domain/repositories/PhotoRepository';
import { Photo } from '../../domain/entities/Photo';
import { GALLERY_PHOTOS } from '../config/photos';

export class StaticPhotoRepository implements PhotoRepository {
  async getAll(): Promise<Photo[]> {
    return Promise.resolve([...GALLERY_PHOTOS]);
  }

  async getById(id: string): Promise<Photo | null> {
    const photo = GALLERY_PHOTOS.find((p) => p.id === id);
    return Promise.resolve(photo || null);
  }
}
