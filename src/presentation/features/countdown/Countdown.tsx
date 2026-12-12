import React, { useState, useEffect } from 'react';
import styles from './Countdown.module.css';

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

const TARGET_DATE = new Date('2026-12-20T09:00:00+08:00');

export function Countdown(): JSX.Element {
  const [timeLeft, setTimeLeft] = useState<TimeLeft>({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  useEffect(() => {
    const calculateTimeLeft = (): TimeLeft => {
      const difference = TARGET_DATE.getTime() - Date.now();

      // Jika hari H sudah tiba / terlewat → tampilkan 00:00:00:00
      if (difference <= 0) {
        return { days: 0, hours: 0, minutes: 0, seconds: 0 };
      }

      return {
        days: Math.floor(difference / (1000 * 60 * 60 * 24)),
        hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((difference / 1000 / 60) % 60),
        seconds: Math.floor((difference / 1000) % 60),
      };
    };

    setTimeLeft(calculateTimeLeft());

    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const formatNumber = (num: number): string => num.toString().padStart(2, '0');

  return (
    <section className={styles.countdownContainer} aria-label="Wedding countdown">
      <h2 className={styles.title}>WE HOPE YOU CAN JOIN US</h2>

      <div
        className={styles.timeDisplay}
        role="timer"
        aria-live="off"
        aria-label={`${timeLeft.days} hari ${timeLeft.hours} jam ${timeLeft.minutes} menit ${timeLeft.seconds} detik menuju hari pernikahan`}
      >
        <div className={styles.unit}>
          <span className={`${styles.number} ${styles.numberDark}`}>
            {formatNumber(timeLeft.days)}
          </span>
          <span className={styles.label}>DAYS</span>
        </div>

        <span className={styles.separator}>:</span>

        <div className={styles.unit}>
          <span className={`${styles.number} ${styles.numberLight}`}>
            {formatNumber(timeLeft.hours)}
          </span>
          <span className={styles.label}>HOURS</span>
        </div>

        <span className={styles.separator}>:</span>

        <div className={styles.unit}>
          <span className={`${styles.number} ${styles.numberDark}`}>
            {formatNumber(timeLeft.minutes)}
          </span>
          <span className={styles.label}>MINUTES</span>
        </div>

        <span className={styles.separator}>:</span>

        <div className={styles.unit}>
          <span className={`${styles.number} ${styles.numberLight}`}>
            {formatNumber(timeLeft.seconds)}
          </span>
          <span className={styles.label}>SECONDS</span>
        </div>
      </div>
    </section>
  );
}