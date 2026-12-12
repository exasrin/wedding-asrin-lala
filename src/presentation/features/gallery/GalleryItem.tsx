import React, { useEffect, useRef } from 'react';
import { Photo } from '../../../domain/entities/Photo';
import styles from './GalleryItem.module.css';

interface GalleryItemProps {
  photo: Photo;
  onClick: () => void;
}

export function GalleryItem({ photo, onClick }: GalleryItemProps): JSX.Element {
  const itemRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!itemRef.current) return;

    const aspectRatio = photo.aspectRatio;
    const rowSpan = Math.ceil(aspectRatio * 20);
    itemRef.current.style.gridRowEnd = `span ${rowSpan}`;
  }, [photo.aspectRatio]);

  const handleKeyDown = (e: React.KeyboardEvent): void => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      onClick();
    }
  };

  return (
    <div
      ref={itemRef}
      className={styles.galleryItem}
      onClick={onClick}
      onKeyDown={handleKeyDown}
      role="button"
      tabIndex={0}
      aria-label={photo.alt}
    >
      <img
        src={photo.url}
        alt={photo.alt}
        className={styles.image}
        loading="lazy"
        style={{
          aspectRatio: `${photo.width} / ${photo.height}`,
        }}
      />
    </div>
  );
}
