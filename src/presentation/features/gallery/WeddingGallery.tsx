import React, { useEffect, useState } from 'react';
import { Photo } from '../../../domain/entities/Photo';
import { useLightbox } from '../../hooks/useLightbox';
import { MasonryGrid } from './MasonryGrid';
import { GalleryItem } from './GalleryItem';
import { Lightbox } from './Lightbox';
import styles from './WeddingGallery.module.css';

interface WeddingGalleryProps {
  photos: Photo[];
}

export function WeddingGallery({ photos }: WeddingGalleryProps): JSX.Element {
  const { isOpen, currentIndex, open, close, next, previous, goTo } = useLightbox(photos.length);
  const displayPhotos = photos.slice(0, 5); // Hanya tampilkan 5 foto pertama
  const remainingCount = photos.length - 5; // Hitung sisa foto
  const sixthPhoto = photos[5]; // Foto ke-6 untuk background

  return (
    <section className={styles.gallery} aria-label="Wedding photo gallery">
      <div className={styles.masonryGrid}>
        {displayPhotos.map((photo, index) => (
          <div key={photo.id} className={styles.masonryItem}>
            <GalleryItem
              photo={photo}
              onClick={() => open(index)}
            />
          </div>
        ))}

        {/* Kotak "Lihat Semua" dengan background foto ke-6 */}
        {remainingCount > 0 && sixthPhoto && (
          <div className={styles.masonryItem}>
            <button
              className={styles.viewAllButton}
              onClick={() => open(5)}
              aria-label={`Lihat ${remainingCount} foto lainnya`}
              style={{
                backgroundImage: `url(${sixthPhoto.url})`,
                backgroundSize: 'cover',
                backgroundPosition: 'center',
              }}
            >
              <div className={styles.viewAllOverlay}>
                <span className={styles.viewAllText}>+{remainingCount}</span>
                <span className={styles.viewAllSubtext}>more</span>
              </div>
            </button>
          </div>
        )}
      </div>

      {isOpen && (
        <Lightbox
          photos={photos}
          currentIndex={currentIndex}
          onClose={close}
          onNext={next}
          onPrevious={previous}
          onGoTo={goTo}
        />
      )}
    </section>
  );
}
