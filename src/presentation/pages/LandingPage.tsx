import React, { useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import styles from './LandingPage.module.css';

export function LandingPage(): JSX.Element {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const guestName = searchParams.get('to') || 'Tamu Undangan';
  const [isHovered, setIsHovered] = useState(false);

  const handleOpenInvitation = () => {
    navigate(`/invitation?to=${encodeURIComponent(guestName)}`);
  };

  return (
    <div className={styles.container}>
      <div className={styles.content}>
        <p className={styles.subtitle}>You've got a mail from</p>

        <h1 className={styles.title}>Asrin & Lala</h1>

        <div
          className={styles.envelopeWrapper}
          onClick={handleOpenInvitation}
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
        >

          {/* Main envelope - center */}
          <div className={styles.envelopeContainer}>
            <img loading="lazy" decoding="async"
              src="/assets/icon/mail.webp"
              alt="envelope"
              className={`${styles.envelope} ${isHovered ? styles.envelopeHover : ''}`}
            />

          {/* Flower decoration - top left */}
          <img loading="lazy" decoding="async"
            src="/assets/icon/flower white.webp"
            alt="flower"
            className={styles.flowerTopLeft}
          />

            {/* Seal on envelope */}
            <img loading="lazy" decoding="async"
              src="/assets/icon/segel 2.webp"
              alt="seal"
              className={styles.seal}
            />
          </div>

          {/* Ring box - bottom right */}
          <img loading="lazy" decoding="async"
            src="/assets/icon/ring.webp"
            alt="ring"
            className={styles.ring}
          />
        </div>

        <div className={styles.inviteText}>
          <p className={styles.inviteTitle}>You're invited!</p>
          <p className={styles.inviteSubtitle} onClick={handleOpenInvitation}>click here to open</p>
        </div>

        {/* Guest name display */}
        <div className={styles.guestName}>
          <p>Kepada Yth.</p>
          <p className={styles.guestNameText}>{guestName}</p>
        </div>
      </div>
    </div>
  );
}
