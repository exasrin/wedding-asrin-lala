import { Photo } from '../entities/Photo';

export interface PhotoRepository {
  getAll(): Promise<Photo[]>;
  getById(id: string): Promise<Photo | null>;
}
