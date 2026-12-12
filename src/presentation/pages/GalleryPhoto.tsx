import React, { useEffect, useState } from 'react';
import { useDependencies } from '../../app/DependencyContext';
import { Photo } from '../../domain/entities/Photo';
import { WeddingGallery } from '../features/gallery/WeddingGallery';

export function GalleryPhoto(): JSX.Element {
  const { getGalleryPhotos } = useDependencies();
  const [photos, setPhotos] = useState<Photo[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadPhotos = async () => {
      try {
        const galleryPhotos = await getGalleryPhotos.execute();
        setPhotos(galleryPhotos);
      } catch (error) {
        console.error('Failed to load photos:', error);
      } finally {
        setLoading(false);
      }
    };

    loadPhotos();
  }, [getGalleryPhotos]);

  if (loading) {
    return <div>Loading...</div>;
  }

  return (
    <main>
      <WeddingGallery photos={photos} />
    </main>
  );
}
