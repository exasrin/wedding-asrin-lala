import React, { useState } from 'react';
import styles from './BankAccount.module.css';

interface BankAccountProps {
  bankName: string;
  accountName: string;
  accountNumber: string;
  bankLogo: string;
}

export function BankAccount({ bankName, accountName, accountNumber, bankLogo }: BankAccountProps): JSX.Element {
  const [showNumber, setShowNumber] = useState(false);
  const [copied, setCopied] = useState(false);

  const maskedNumber = accountNumber.replace(/\d(?=\d{4})/g, '•');

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(accountNumber);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy:', err);
    }
  };

  return (
    <div className={styles.card}>
      <div className={styles.header}>
        <img loading="lazy" decoding="async" src={bankLogo} alt={`${bankName} logo`} className={styles.logo} />
        <h3 className={styles.bankName}>{bankName}</h3>
      </div>

      <div className={styles.content}>
        <p className={styles.label}>Atas Nama</p>
        <p className={styles.accountName}>{accountName}</p>

        <p className={styles.label}>Nomor Rekening</p>
        <div className={styles.accountNumberRow}>
          <p className={styles.accountNumber}>
            {showNumber ? accountNumber : maskedNumber}
          </p>
          <button
            className={styles.toggleButton}
            onClick={() => setShowNumber(!showNumber)}
            aria-label={showNumber ? 'Hide account number' : 'Show account number'}
          >
            {showNumber ? (
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24" />
                <line x1="1" y1="1" x2="23" y2="23" />
              </svg>
            ) : (
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                <circle cx="12" cy="12" r="3" />
              </svg>
            )}
          </button>
        </div>
      </div>

      <button className={styles.copyButton} onClick={handleCopy}>
        {copied ? (
          <>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <polyline points="20 6 9 17 4 12" />
            </svg>
            <span>Tersalin!</span>
          </>
        ) : (
          <>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <rect x="9" y="9" width="13" height="13" rx="2" ry="2" />
              <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
            </svg>
            <span>Salin Rekening</span>
          </>
        )}
      </button>
    </div>
  );
}
