import React, { useEffect, useState } from 'react';
import styles from './WishesList.module.css';

interface Wish {
  name: string;
  message: string;
  timestamp: string;
  attendance?: string;
}

interface WishesListProps {
  refreshTrigger?: number;
}

export function WishesList({ refreshTrigger = 0 }: WishesListProps): JSX.Element {
  const [wishes, setWishes] = useState<Wish[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 3;
  const containerRef = React.useRef<HTMLDivElement>(null);

  useEffect(() => {
    fetchWishes();
  }, [refreshTrigger]);

  useEffect(() => {
    // Reset ke halaman 1 saat data wishes berubah
    setCurrentPage(1);
  }, [wishes.length]);

  const fetchWishes = async () => {
    setLoading(true);
    setError(false);

    try {
      // TODO: Replace with your Google Apps Script Web App URL for GET requests
      const GOOGLE_SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbxch2c88Qae6bs1NNqApcFLfc4KbkYClrDR5Qj3kWYxS9ABjj7Zrf-MaA5_y6m1SZq15Q/exec?action=get';

      const response = await fetch(GOOGLE_SCRIPT_URL);
      const data = await response.json();

      if (data.wishes && Array.isArray(data.wishes)) {
        setWishes(data.wishes);
      }
    } catch (err) {
      console.error('Error fetching wishes:', err);
      setError(true);
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (timestamp: string): string => {
    const date = new Date(timestamp);
    const now = new Date();
    const diffMs = now.getTime() - date.getTime();
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMs / 3600000);
    const diffDays = Math.floor(diffMs / 86400000);

    if (diffMins < 1) return 'Baru saja';
    if (diffMins < 60) return `${diffMins} menit yang lalu`;
    if (diffHours < 24) return `${diffHours} jam yang lalu`;
    if (diffDays < 7) return `${diffDays} hari yang lalu`;

    return date.toLocaleDateString('id-ID', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    });
  };

  const getAttendanceBadge = (attendance?: string) => {
    switch (attendance) {
      case 'hadir':
        return <span className={`${styles.badge} ${styles.badgeHadir}`}>✓ Hadir</span>;
      case 'tidak-hadir':
        return <span className={`${styles.badge} ${styles.badgeTidakHadir}`}>✗ Tidak Hadir</span>;
      case 'ragu':
        return <span className={`${styles.badge} ${styles.badgeRagu}`}>? Masih Ragu</span>;
      default:
        return null;
    }
  };

  if (loading) {
    return (
      <div className={styles.loading}>
        <div className={styles.spinner}></div>
        <p>Memuat ucapan...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className={styles.error}>
        <p>⚠️ Gagal memuat ucapan. Silakan coba lagi.</p>
        <button onClick={fetchWishes} className={styles.retryButton}>
          Muat Ulang
        </button>
      </div>
    );
  }

  if (wishes.length === 0) {
    return (
      <div className={styles.empty}>
        <p className={styles.emptyIcon}>💌</p>
        <p className={styles.emptyText}>Belum ada ucapan.</p>
        <p className={styles.emptySubtext}>Jadilah yang pertama memberikan ucapan!</p>
      </div>
    );
  }

  // Pagination logic
  const totalPages = Math.ceil(wishes.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const currentWishes = wishes.slice(startIndex, endIndex);

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
    // Smooth scroll ke container list, bukan ke paling atas halaman
    if (containerRef.current) {
      containerRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handlePrevPage = () => {
    if (currentPage > 1) {
      handlePageChange(currentPage - 1);
    }
  };

  const handleNextPage = () => {
    if (currentPage < totalPages) {
      handlePageChange(currentPage + 1);
    }
  };

  // Generate page numbers untuk pagination
  const getPageNumbers = () => {
    const pages: (number | string)[] = [];
    const maxVisible = 5; // Maksimal tombol page yang terlihat

    if (totalPages <= maxVisible) {
      // Jika total page <= 5, tampilkan semua
      for (let i = 1; i <= totalPages; i++) {
        pages.push(i);
      }
    } else {
      // Jika lebih dari 5 page, gunakan ellipsis
      if (currentPage <= 3) {
        // Di awal
        pages.push(1, 2, 3, 4, '...', totalPages);
      } else if (currentPage >= totalPages - 2) {
        // Di akhir
        pages.push(1, '...', totalPages - 3, totalPages - 2, totalPages - 1, totalPages);
      } else {
        // Di tengah
        pages.push(1, '...', currentPage - 1, currentPage, currentPage + 1, '...', totalPages);
      }
    }

    return pages;
  };

  return (
    <div className={styles.container} ref={containerRef}>
      <div className={styles.header}>
        <h3 className={styles.title}>Ucapan dari Tamu</h3>
        <p className={styles.count}>{wishes.length} Ucapan</p>
      </div>

      <div className={styles.list}>
        {currentWishes.map((wish, index) => (
          <div key={startIndex + index} className={styles.card}>
            <div className={styles.cardHeader}>
              <div className={styles.avatar}>
                {wish.name.charAt(0).toUpperCase()}
              </div>
              <div className={styles.meta}>
                <h4 className={styles.name}>{wish.name}</h4>
                <p className={styles.time}>{formatDate(wish.timestamp)}</p>
              </div>
              {getAttendanceBadge(wish.attendance)}
            </div>
            <p className={styles.message}>{wish.message}</p>
          </div>
        ))}
      </div>

      {/* Pagination Controls */}
      {totalPages > 1 && (
        <div className={styles.pagination}>
          <button
            onClick={handlePrevPage}
            disabled={currentPage === 1}
            className={styles.paginationButton}
            aria-label="Halaman sebelumnya"
          >
            ‹
          </button>

          <div className={styles.pageNumbers}>
            {getPageNumbers().map((page, index) => (
              <React.Fragment key={index}>
                {typeof page === 'number' ? (
                  <button
                    onClick={() => handlePageChange(page)}
                    className={`${styles.pageNumber} ${
                      currentPage === page ? styles.pageNumberActive : ''
                    }`}
                    aria-label={`Halaman ${page}`}
                    aria-current={currentPage === page ? 'page' : undefined}
                  >
                    {page}
                  </button>
                ) : (
                  <span className={styles.ellipsis}>{page}</span>
                )}
              </React.Fragment>
            ))}
          </div>

          <button
            onClick={handleNextPage}
            disabled={currentPage === totalPages}
            className={styles.paginationButton}
            aria-label="Halaman berikutnya"
          >
            ›
          </button>
        </div>
      )}

      <p className={styles.paginationInfo}>
        Menampilkan {startIndex + 1}-{Math.min(endIndex, wishes.length)} dari {wishes.length} ucapan
      </p>
    </div>
  );
}
