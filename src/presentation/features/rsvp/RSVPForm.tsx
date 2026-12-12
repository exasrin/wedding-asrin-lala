import React, { useState } from 'react';
import styles from './RSVPForm.module.css';

interface RSVPFormData {
  name: string;
  attendance: 'hadir' | 'tidak-hadir' | 'ragu' | '';
  guestCount: number;
  message: string;
  phone: string;
}

interface RSVPFormProps {
  onSubmitSuccess?: () => void;
}

export function RSVPForm({ onSubmitSuccess }: RSVPFormProps): JSX.Element {
  const [formData, setFormData] = useState<RSVPFormData>({
    name: '',
    attendance: '',
    guestCount: 1,
    message: '',
    phone: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.name || !formData.attendance || !formData.message) {
      alert('Mohon lengkapi nama, konfirmasi kehadiran, dan ucapan selamat');
      return;
    }

    setIsSubmitting(true);
    setSubmitStatus('idle');

    try {
      // TODO: Replace with your Google Apps Script Web App URL
      const GOOGLE_SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbxch2c88Qae6bs1NNqApcFLfc4KbkYClrDR5Qj3kWYxS9ABjj7Zrf-MaA5_y6m1SZq15Q/exec';

      const response = await fetch(GOOGLE_SCRIPT_URL, {
        method: 'POST',
        mode: 'no-cors', // Required for Google Apps Script
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          ...formData,
          timestamp: new Date().toISOString(),
        }),
      });

      // With no-cors mode, we can't read the response, so assume success
      setSubmitStatus('success');
      setFormData({
        name: '',
        attendance: '',
        guestCount: 1,
        message: '',
        phone: '',
      });

      if (onSubmitSuccess) {
        setTimeout(onSubmitSuccess, 2000);
      }
    } catch (error) {
      console.error('Error submitting RSVP:', error);
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      {/* Name Input */}
      <div className={styles.formGroup}>
        <label htmlFor="name" className={styles.label}>
          Nama Lengkap <span className={styles.required}>*</span>
        </label>
        <input
          type="text"
          id="name"
          value={formData.name}
          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
          className={styles.input}
          placeholder="Masukkan nama Anda"
          disabled={isSubmitting}
        />
      </div>

      {/* Attendance Confirmation */}
      <div className={styles.formGroup}>
        <label className={styles.label}>
          Konfirmasi Kehadiran <span className={styles.required}>*</span>
        </label>
        <div className={styles.radioGroup}>
          <label className={styles.radioLabel}>
            <input
              type="radio"
              name="attendance"
              value="hadir"
              checked={formData.attendance === 'hadir'}
              onChange={(e) => setFormData({ ...formData, attendance: 'hadir' })}
              className={styles.radio}
              disabled={isSubmitting}
            />
            <span className={styles.radioText}>✓ Hadir</span>
          </label>
          <label className={styles.radioLabel}>
            <input
              type="radio"
              name="attendance"
              value="tidak-hadir"
              checked={formData.attendance === 'tidak-hadir'}
              onChange={(e) => setFormData({ ...formData, attendance: 'tidak-hadir' })}
              className={styles.radio}
              disabled={isSubmitting}
            />
            <span className={styles.radioText}>✗ Tidak Hadir</span>
          </label>
          <label className={styles.radioLabel}>
            <input
              type="radio"
              name="attendance"
              value="ragu"
              checked={formData.attendance === 'ragu'}
              onChange={(e) => setFormData({ ...formData, attendance: 'ragu' })}
              className={styles.radio}
              disabled={isSubmitting}
            />
            <span className={styles.radioText}>? Masih Ragu</span>
          </label>
        </div>
      </div>

      {/* Guest Count */}
      {formData.attendance === 'hadir' && (
        <div className={styles.formGroup}>
          <label htmlFor="guestCount" className={styles.label}>
            Jumlah Tamu
          </label>
          <select
            id="guestCount"
            value={formData.guestCount}
            onChange={(e) => setFormData({ ...formData, guestCount: Number(e.target.value) })}
            className={styles.select}
            disabled={isSubmitting}
          >
            <option value={1}>1 Orang</option>
            <option value={2}>2 Orang</option>
            <option value={3}>3 Orang</option>
            <option value={4}>4 Orang</option>
            <option value={5}>5 Orang</option>
          </select>
        </div>
      )}

      {/* Message */}
      <div className={styles.formGroup}>
        <label htmlFor="message" className={styles.label}>
          Ucapan Selamat <span className={styles.required}>*</span>
        </label>
        <textarea
          id="message"
          value={formData.message}
          onChange={(e) => setFormData({ ...formData, message: e.target.value })}
          className={styles.textarea}
          placeholder="Tulis ucapan selamat untuk kami..."
          rows={4}
          disabled={isSubmitting}
        />
      </div>

      {/* Phone (Optional) */}
      {/* <div className={styles.formGroup}>
        <label htmlFor="phone" className={styles.label}>
          Nomor WhatsApp <span className={styles.optional}>(opsional)</span>
        </label>
        <input
          type="tel"
          id="phone"
          value={formData.phone}
          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
          className={styles.input}
          placeholder="08xx xxxx xxxx"
          disabled={isSubmitting}
        />
      </div> */}

      {/* Submit Button */}
      <button
        type="submit"
        className={styles.submitButton}
        disabled={isSubmitting}
      >
        {isSubmitting ? (
          <>
            <span className={styles.spinner}></span>
            Mengirim...
          </>
        ) : (
          '💌 Kirim Ucapan'
        )}
      </button>

      {/* Status Messages */}
      {submitStatus === 'success' && (
        <div className={styles.successMessage}>
          ✓ Terima kasih! Ucapan Anda telah terkirim.
        </div>
      )}
      {submitStatus === 'error' && (
        <div className={styles.errorMessage}>
          ✗ Maaf, terjadi kesalahan. Silakan coba lagi.
        </div>
      )}
    </form>
  );
}
