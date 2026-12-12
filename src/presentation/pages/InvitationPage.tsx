import React, {
  useState,
  useRef,
  useEffect,
  useCallback,
  useLayoutEffect,
  type RefObject,
} from "react";
import styles from "./InvitationPage.module.css";
import { RSVPForm } from "../features/rsvp/RSVPForm";
import { WishesList } from "../features/rsvp/WishesList";
import { GalleryPhoto } from "./GalleryPhoto";
import { WeddingGift } from "../features/gift/WeddingGift";
import { Countdown } from "../features/countdown/Countdown";

/* ============================================================
 * Fade-in saat scroll  (gaya: lihat bagian [data-reveal-state] di InvitationPage.module.css)
 * ============================================================ */
/** Elemen yang otomatis di-fade-in. Tambahkan data-reveal untuk elemen lain. */
const TARGETS =
  'img, h1, h2, h3, h4, p, iframe, form, button, input, textarea, select, label, li, [data-reveal]';

/** Beri atribut data-no-reveal pada elemen (atau induknya) untuk melewati animasi. */
const OPT_OUT = '[data-no-reveal]';

const STATE_ATTR = 'revealState';

interface RevealOptions {
  /** Porsi elemen yang harus terlihat sebelum muncul (0-1). */
  threshold?: number;
  rootMargin?: string;
  /** Jeda antar elemen yang muncul bersamaan, agar tidak serentak. */
  staggerMs?: number;
  maxStaggerMs?: number;
}

/**
 * Logika inti (murni DOM, tanpa React) supaya mudah dites.
 * Mengembalikan fungsi cleanup.
 */
function observeReveal(root: HTMLElement, options: RevealOptions = {}): () => void {
  const { threshold = 0.12, rootMargin = '0px 0px -6% 0px', staggerMs = 90, maxStaggerMs = 450 } = options;

  const prefersReducedMotion =
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Tanpa animasi: biarkan semua elemen langsung terlihat.
  if (prefersReducedMotion || typeof IntersectionObserver === 'undefined') {
    return () => undefined;
  }

  const registered = new WeakSet<Element>();

  const io = new IntersectionObserver(
    (entries) => {
      let order = 0;
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        const el = entry.target as HTMLElement;
        el.style.transitionDelay = `${Math.min(order * staggerMs, maxStaggerMs)}ms`;
        el.dataset[STATE_ATTR] = 'shown';
        order += 1;
        io.unobserve(el);
      }
    },
    { threshold, rootMargin },
  );

  const register = (el: Element): void => {
    if (!(el instanceof HTMLElement) || registered.has(el) || el.closest(OPT_OUT)) return;
    registered.add(el);
    el.dataset[STATE_ATTR] = 'hidden';
    io.observe(el);
  };

  const scan = (node: Element): void => {
    if (node.matches(TARGETS)) register(node);
    node.querySelectorAll(TARGETS).forEach(register);
  };

  scan(root);

  // Elemen yang baru dirender belakangan (mis. daftar ucapan dari server) ikut dianimasikan.
  const mo = new MutationObserver((mutations) => {
    for (const mutation of mutations) {
      mutation.addedNodes.forEach((n) => {
        if (n instanceof Element) scan(n);
      });
    }
  });
  mo.observe(root, { childList: true, subtree: true });

  return () => {
    mo.disconnect();
    io.disconnect();
    root.querySelectorAll<HTMLElement>('[data-reveal-state]').forEach((el) => {
      delete el.dataset[STATE_ATTR];
      el.style.transitionDelay = '';
    });
  };
}

/** Pasang pada elemen pembungkus halaman: useScrollReveal(pageRef). */
function useScrollReveal(ref: RefObject<HTMLElement>, options?: RevealOptions): void {
  useLayoutEffect(() => {
    const root = ref.current;
    if (!root) return undefined;
    return observeReveal(root, options);
    // options sengaja tidak jadi dependensi: dianggap konstanta.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ref]);
}

/* ============================================================
 * Musik latar: otomatis play, bisa di-pause
 * ============================================================ */
/** Interaksi yang dianggap browser sebagai "gesture pengguna" dan boleh memulai audio. */
const GESTURE_EVENTS = ['pointerup', 'touchend', 'click', 'keydown'] as const;

/** Tombol musik punya handler sendiri, jadi gesture di sana tidak boleh memicu autoplay. */
const IGNORE_SELECTOR = '[data-music-toggle]';

/**
 * Mencoba memutar musik segera. Browser sering menolak autoplay bersuara,
 * jadi jika ditolak, musik dimulai pada interaksi pertama pengguna.
 * Setelah musik benar-benar berbunyi, semua listener dilepas sehingga
 * pause manual dari pengguna tidak akan dibatalkan.
 */
function startMusicWhenAllowed(audio: HTMLAudioElement): () => void {
  const stopListening = (): void => {
    GESTURE_EVENTS.forEach((type) => document.removeEventListener(type, onGesture, true));
  };

  function onGesture(event: Event): void {
    if (event.target instanceof Element && event.target.closest(IGNORE_SELECTOR)) return;
    void audio.play().catch(() => undefined);
  }

  audio.addEventListener('playing', stopListening);
  GESTURE_EVENTS.forEach((type) =>
    document.addEventListener(type, onGesture, { capture: true, passive: true }),
  );

  void audio.play().catch(() => undefined); // percobaan langsung saat halaman dibuka

  return () => {
    audio.removeEventListener('playing', stopListening);
    stopListening();
  };
}

interface BackgroundMusic {
  audioRef: RefObject<HTMLAudioElement>;
  isPlaying: boolean;
  toggle: () => void;
  /** Sebarkan ke <audio {...audioHandlers}> agar state selalu mengikuti kondisi audio sebenarnya. */
  audioHandlers: { onPlay: () => void; onPause: () => void };
}

function useBackgroundMusic(): BackgroundMusic {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    const audio = audioRef.current;
    return audio ? startMusicWhenAllowed(audio) : undefined;
  }, []);

  // State TIDAK diubah manual. Ia hanya mengikuti event audio, sehingga label tombol
  // tidak pernah terbalik walaupun play() ditolak browser.
  const toggle = useCallback((): void => {
    const audio = audioRef.current;
    if (!audio) return;
    if (audio.paused) {
      void audio.play().catch(() => undefined);
    } else {
      audio.pause();
    }
  }, []);

  const onPlay = useCallback(() => setIsPlaying(true), []);
  const onPause = useCallback(() => setIsPlaying(false), []);

  return { audioRef, isPlaying, toggle, audioHandlers: { onPlay, onPause } };
}

export function InvitationPage(): JSX.Element {
  const [refreshTrigger, setRefreshTrigger] = useState(0);
  const pageRef = useRef<HTMLDivElement>(null);
  const { audioRef, isPlaying, toggle: toggleMusic, audioHandlers } = useBackgroundMusic();
  useScrollReveal(pageRef); // semua elemen fade-in saat di-scroll

  const handleSubmitSuccess = () => {
    // Trigger refresh untuk WishesList setelah submit berhasil
    setRefreshTrigger((prev) => prev + 1);
  };

  return (
    <div ref={pageRef}>
      {/* Hidden Audio Element: otomatis play, state mengikuti event audio */}
      <audio ref={audioRef} loop preload="auto" {...audioHandlers}>
        <source src="/assets/music/bs-1.mp3" type="audio/mpeg" />
      </audio>

      <div className={styles.container}>
        <div className={styles.content}>
          {/* Main talang - center */}
          <div className={styles.talangContainer}>
            <img
              src="/assets/icon/talang 2.webp"
              alt="talang"
              className={styles.talang}
            />

            {/* Flower decoration - top left */}
            <img
              src="/assets/icon/taplak.webp"
              alt="taplak"
              className={styles.taplak}
            />

            <h1 className={styles.title}>
              Asrin <br />& Lala
            </h1>
            <p className={styles.subtitle}>
              <b>are getting merried</b>
              <br />
              <br />
              20 Desember 2026
              <br />
              Kendari, Sulawesi Tenggara
            </p>

            {/* Flower decoration - top left */}
            <img
              src="/assets/icon/flower white.webp"
              alt="flower"
              className={styles.flowerTopLeft}
            />
            {/* Ring box - bottom right */}
            <img
              src="/assets/icon/flower white 2.webp"
              alt="flow1"
              className={styles.flow1}
            />
            <img
              src="/assets/icon/flower white 2.webp"
              alt="flow2"
              className={styles.flow2}
            />
            <img
              src="/assets/icon/ring.webp"
              alt="ring"
              className={styles.ring}
            />
            <img
              src="/assets/icon/love1.webp"
              alt="love2"
              className={styles.love2}
            />
          </div>
        </div>
      </div>
      <div className={styles.container2}>
        <img loading="lazy" decoding="async"
          src="/assets/icon/piringan 2.webp"
          alt="piringan"
          className={styles.piringan2}
        />
        <img loading="lazy" decoding="async"
          src="/assets/icon/piringan.webp"
          alt="piringan"
          className={styles.piringan}
        />
        <p
          className={styles.subtitle5}
          data-music-toggle
          onClick={toggleMusic}
          style={{ cursor: "pointer" }}
        >
          {isPlaying ? "pause music" : "click here"}
        </p>
        <img loading="lazy" decoding="async"
          src="/assets/icon/music.webp"
          alt="music"
          className={styles.music}
          data-music-toggle
          onClick={toggleMusic}
          style={{ cursor: "pointer" }}
        />
      </div>
      <div className={styles.container3}>
        <img loading="lazy" decoding="async"
          src="/assets/icon/talang photo.webp"
          alt="talang2"
          className={styles.talang2}
        />
        <br />
        <br />
        <h1 className={styles.title2}>
          Asrin <br />& Lala
        </h1>
        <img loading="lazy" decoding="async"
          src="/assets/icon/me and u.webp"
          alt="meandu"
          className={styles.meandu}
        />
        <p className={styles.subtitle2}>
          Dan di antara tanda-tanda (kebesaran)-Nya ialah Dia menciptakan pasangan-pasangan 
          untukmu dari jenis dirimu sendiri, agar kamu cenderung dan merasa tenteram kepadanya, 
          dan Dia menjadikan di antaramu rasa kasih dan sayang. Sungguh, pada yang demikian itu 
          benar-benar terdapat tanda-tanda (kebesaran Allah) bagi kaum yang berpikir.
          <br />
          <br />
          <b><i>QS. Ar-Rum (30): 21</i></b>
          <br />
          <br />
          <br />
          Dengan penuh cinta dan syukur, kami menantikan kebersamaan ini bersama
          Anda.
        </p>
        <br />
      </div>
      <div className={styles.container4}>
        <img loading="lazy" decoding="async" src="/assets/icon/love1.webp" alt="love" className={styles.love} />
        <Countdown />
      </div>
      {/* Countdown Section */}
      <div className={styles.container5}>
        <img loading="lazy" decoding="async"
          src="/assets/icon/amplop.webp"
          alt="amplop"
          className={styles.amplop}
        />
        <h1 className={styles.title3}>
          Weeding <br />
          Details
        </h1>
        <img loading="lazy" decoding="async" src="/assets/icon/peri.webp" alt="peri1" className={styles.peri1} />
        <img loading="lazy" decoding="async" src="/assets/icon/peri.webp" alt="peri2" className={styles.peri2} />
        <img loading="lazy" decoding="async"
          src="/assets/icon/peniti.webp"
          alt="peniti"
          className={styles.peniti}
        />
        <img loading="lazy" decoding="async"
          src="/assets/icon/bunga putih.webp"
          alt="bunga2"
          className={styles.bunga2}
        />
        <img loading="lazy" decoding="async"
          src="/assets/icon/bunga putih.webp"
          alt="bunga3"
          className={styles.bunga3}
        />
        <img loading="lazy" decoding="async"
          src="/assets/icon/bunga putih.webp"
          alt="bunga1"
          className={styles.bunga1}
        />
      </div>
      <div className={styles.container3}>
        <br />
        <h1 className={styles.title2}>Date & Loacation</h1>
        <p className={styles.subtitle2}>
          <b>Date</b>
          <br />
          20 Desember 2026
        </p>
        <p className={styles.subtitle2}>
          <b>Akad</b>
          <br />
          10.00 - 11.30 WITA
        </p>
        <p className={styles.subtitle2}>
          <b>Resepsi</b>
          <br />
          11.30 WITA - Selesai
        </p>
        <p className={styles.subtitle2}>
          <b>Lokasi</b>
          <br />
          Hotel Fortune & Convention Kendari <br />
          Kota Kendari, Sulawesi Tenggara
        </p>
        <div className={styles.mapWrapper}>
          <div className={styles.mapFrame}>
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3980.123!2d122.5123!3d-3.9876!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zM8KwNTknMTUuNCJTIDEyMsKwMzAnNDQuMyJF!5e0!3m2!1sid!2sid!4v1234567890"
              className={styles.mapIframe}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Hotel Fortune & Convention Kendari"
            ></iframe>
          </div>
        </div>
      </div>
      <div className={styles.container7}>
        <br />
        <br />
        <h1 className={styles.title5}>Our Love Story</h1>
        <br />
        <img loading="lazy" decoding="async"
          src="/assets/icon/taplak photo.webp"
          alt="taplak2"
          className={styles.taplak2}
        />
        <img loading="lazy" decoding="async"
          src="/assets/icon/love.webp"
          alt="love3"
          className={styles.love3}
        />
        <img loading="lazy" decoding="async"
          src="/assets/icon/ring.webp"
          alt="ring2"
          className={styles.ring2}
        />
      </div>

      <div className={styles.container8}>
        {/* <h1 className={styles.title6}>Our Love Story</h1> */}
        <p className={styles.subtitle3}>
          <b>Where it all began</b>
          <br />
          <br />
          Kalau dipikir-pikir, cukup menarik bagaimana cerita ini dimulai.
          Berawal dari urusan tugas kuliah, organisasi, kelompok tugas, sampai
          akhirnya menjadi semakin dekat di masa-masa akhir perkuliahan. Saat
          itu, kami hanya dua teman baik yang menjalani semuanya dengan biasa
          saja, tanpa pernah membayangkan akan sampai sejauh ini. Namun, seiring
          berjalannya waktu, aku mulai mengenal lebih banyak tentang dirinya.
          Hingga pada akhirnya, aku menemukan alasan untuk jatuh cinta pada
          seorang wanita yang memiliki ketulusan hati dan kepribadian yang
          membuatku ingin menjadikannya teman dalam perjalanan hidup.
        </p>
        <p className={styles.subtitle3}>
          <b>Growing apart, growing better</b>
          <br />
          <br />
          Setelah lulus kuliah, komunikasi kami lebih intens, dan kehidupan
          membawa kami pada perjalanan masing masing kami memilih fokus
          membangun karir dan memantaskan diri
        </p>
        <p className={styles.subtitle3}>
          <b>Finally, The Right Time</b>
          <br />
          <br />
          Hingga akhirnya, tahun 2026 menjadi titik temu dari semua proses yang
          telah kami lalui. Dengan segala usaha, doa, dan keyakinan, kami
          kembali membawa niat yang sama. Kali ini bukan hanya untuk saling
          mengenal lebih jauh, tetapi untuk membuktikan kesungguhan dan membawa
          hubungan ini menuju jenjang yang lebih serius.
        </p>
      </div>
      <div className={styles.container9}>
        <h1 className={styles.title5}>Galery Photo</h1>
      </div>
      <div className={styles.container8}>
        <GalleryPhoto />
      </div>
      <div className={styles.container6}>
        <img loading="lazy" decoding="async"
          src="/assets/icon/talang 2.webp"
          alt="talang3"
          className={styles.talang3}
        />
        <img loading="lazy" decoding="async"
          src="/assets/icon/romawi.webp"
          alt="romawi"
          className={styles.romawi}
        />
        <img loading="lazy" decoding="async"
          src="/assets/icon/polar1.webp"
          alt="polar1"
          className={styles.polar1}
        />
        <img loading="lazy" decoding="async"
          src="/assets/icon/polar2.webp"
          alt="polar2"
          className={styles.polar2}
        />
        <img loading="lazy" decoding="async"
          src="/assets/icon/flower white 2.webp"
          alt="flow1"
          className={styles.flow3}
        />
        <img loading="lazy" decoding="async"
          src="/assets/icon/flower white 2.webp"
          alt="flow2"
          className={styles.flow4}
        />
        <img loading="lazy" decoding="async"
          src="/assets/icon/flower white.webp"
          alt="flower"
          className={styles.flowerbottomRight}
        />
        <img loading="lazy" decoding="async"
          src="/assets/icon/flower white.webp"
          alt="flower"
          className={styles.flowerbottomRight2}
        />
        <h1 className={styles.title4}>
          Ucapan <br />
          Selamat
        </h1>
      </div>

      {/* RSVP Section */}
      <div className={styles.rsvpSection}>
        <RSVPForm onSubmitSuccess={handleSubmitSuccess} />
        <WishesList refreshTrigger={refreshTrigger} />
      </div>

      {/* Wedding Gift Section */}
      <WeddingGift />
      <div className={styles.container}>
        <h1 className={styles.title7}>
          Asrin <br />& Lala
        </h1>
      </div>
    </div>
  );
}