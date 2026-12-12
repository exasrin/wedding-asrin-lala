import React, { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { Photo } from '../../../domain/entities/Photo';
import styles from './Lightbox.module.css';

interface LightboxProps {
  photos: Photo[];
  currentIndex: number;
  onClose: () => void;
  onNext: () => void;
  onPrevious: () => void;
  onGoTo: (index: number) => void;
}

// Jarak geser minimum (px) agar dianggap swipe
const SWIPE_THRESHOLD = 50;

export function Lightbox({
  photos,
  currentIndex,
  onClose,
  onNext,
  onPrevious,
  onGoTo,
}: LightboxProps): JSX.Element {
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const swipeStart = useRef<{ x: number; y: number } | null>(null);
  const didSwipe = useRef(false);
  const currentPhoto = photos[currentIndex];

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

  // Pointer events: berlaku untuk sentuhan (HP) dan mouse (desktop)
  const handlePointerDown = (e: React.PointerEvent): void => {
    didSwipe.current = false;
    swipeStart.current = e.isPrimary ? { x: e.clientX, y: e.clientY } : null;
  };

  const handlePointerUp = (e: React.PointerEvent): void => {
    const start = swipeStart.current;
    swipeStart.current = null;
    if (!start || !e.isPrimary) return;

    const dx = e.clientX - start.x;
    const dy = e.clientY - start.y;
    if (Math.abs(dx) < SWIPE_THRESHOLD || Math.abs(dx) < Math.abs(dy)) return;

    didSwipe.current = true;
    if (dx < 0) {
      onNext();
    } else {
      onPrevious();
    }
  };

  const handlePointerCancel = (): void => {
    swipeStart.current = null;
  };

  // Klik area gelap di luar gambar akan menutup lightbox (kecuali habis swipe)
  const handleBackdropClick = (e: React.MouseEvent): void => {
    if (e.target === e.currentTarget && !didSwipe.current) {
      onClose();
    }
  };

  // Portal ke body agar position: fixed tidak terpengaruh elemen induk
  return createPortal(
    <div
      className={styles.lightbox}
      role="dialog"
      aria-modal="true"
      aria-label="Photo gallery lightbox"
    >
      <div
        className={styles.slideContainer}
        onClick={handleBackdropClick}
        onPointerDown={handlePointerDown}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerCancel}
      >
        {currentPhoto && (
          <img
            key={currentPhoto.url}
            src={currentPhoto.url}
            alt={currentPhoto.alt}
            className={styles.slide}
            decoding="async"
            draggable={false}
          />
        )}
      </div>

      <button
        ref={closeButtonRef}
        type="button"
        className={styles.closeButton}
        onClick={onClose}
        aria-label="Close lightbox"
      >
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M18 6L6 18M6 6l12 12" />
        </svg>
      </button>

      <button
        type="button"
        className={`${styles.navButton} ${styles.previous}`}
        onClick={onPrevious}
        aria-label="Previous photo"
      >
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M15 18l-6-6 6-6" />
        </svg>
      </button>

      <button
        type="button"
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
            type="button"
            className={`${styles.dot} ${index === currentIndex ? styles.active : ''}`}
            onClick={() => onGoTo(index)}
            aria-label={`Go to photo ${index + 1}`}
            aria-current={index === currentIndex ? 'true' : 'false'}
          />
        ))}
      </div>
    </div>,
    document.body
  );
}