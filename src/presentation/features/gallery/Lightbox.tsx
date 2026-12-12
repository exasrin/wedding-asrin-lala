import React, { useEffect, useRef } from 'react';
import { Photo } from '../../../domain/entities/Photo';
import { useSwipe } from '../../hooks/useSwipe';
import styles from './Lightbox.module.css';

interface LightboxProps {
  photos: Photo[];
  currentIndex: number;
  onClose: () => void;
  onNext: () => void;
  onPrevious: () => void;
  onGoTo: (index: number) => void;
}

export function Lightbox({
  photos,
  currentIndex,
  onClose,
  onNext,
  onPrevious,
  onGoTo,
}: LightboxProps): JSX.Element {
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const currentPhoto = photos[currentIndex];

  const swipeHandlers = useSwipe({
    onSwipeLeft: onNext,
    onSwipeRight: onPrevious,
  });

  useEffect(() => {
    closeButtonRef.current?.focus();
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent): void => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowLeft') {
        onPrevious();
      } else if (e.key === 'ArrowRight') {
        onNext();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose, onNext, onPrevious]);

  const handleBackdropClick = (e: React.MouseEvent): void => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  return (
    <div
      className={styles.lightbox}
      role="dialog"
      aria-modal="true"
      aria-label="Photo gallery lightbox"
      onClick={handleBackdropClick}
    >
      <button
        ref={closeButtonRef}
        className={styles.closeButton}
        onClick={onClose}
        aria-label="Close lightbox"
      >
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M18 6L6 18M6 6l12 12" />
        </svg>
      </button>

      <button
        className={`${styles.navButton} ${styles.previous}`}
        onClick={onPrevious}
        aria-label="Previous photo"
      >
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M15 18l-6-6 6-6" />
        </svg>
      </button>

      <div
        className={styles.slideContainer}
        {...swipeHandlers}
      >
        <img loading="lazy" decoding="async"
          src={currentPhoto.url}
          alt={currentPhoto.alt}
          className={styles.slide}
        />
      </div>

      <button
        className={`${styles.navButton} ${styles.next}`}
        onClick={onNext}
        aria-label="Next photo"
      >
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M9 18l6-6-6-6" />
        </svg>
      </button>

      <div className={styles.dots}>
        {photos.map((_, index) => (
          <button
            key={index}
            className={`${styles.dot} ${index === currentIndex ? styles.active : ''}`}
            onClick={() => onGoTo(index)}
            aria-label={`Go to photo ${index + 1}`}
            aria-current={index === currentIndex ? 'true' : 'false'}
          />
        ))}
      </div>
    </div>
  );
}
