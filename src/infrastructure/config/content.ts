import { SectionEntity } from '../../domain/entities/Section';

export const CONTENT_SECTIONS = [
  new SectionEntity('hero', 'hero', undefined, {
    subtitle: "You've got a mail from",
    couple: 'Asrin & Lala',
    cta: "You're invited!",
    buttonText: 'click here to open',
  }),
  new SectionEntity('intro', 'intro', undefined, {
    couple: 'Asrin & Lala',
    subtitle: 'are getting married',
    date: '20 Desember 2026',
    location: 'Kendari, Sulawesi Tenggara',
  }),
  new SectionEntity('music', 'music', undefined, {
    text: 'click here',
    subtitle: 'play music',
  }),
  new SectionEntity('welcome', 'welcome', undefined, {
    couple: 'Asrin & Lala',
    tagline: "it's me and you. always",
    description: `Kami sangat bahagia memasuki babak baru dalam hidup kami, dan tidak akan terasa sempurna tanpa kehadiran Anda. Semua informasi hari bahagia kami — jadwal, lokasi, RSVP, dan lainnya — sudah tersedia di sini.`,
    closing: 'Dengan penuh cinta dan syukur, kami menantikan kebersamaan ini bersama Anda.',
  }),
  new SectionEntity('countdown', 'countdown', undefined, {
    title: 'WE HOPE YOU CAN JOIN US',
    targetDate: '2026-12-20T09:00:00+08:00',
  }),
  new SectionEntity('wedding-details', 'wedding-details', 'Wedding Details', {}),
  new SectionEntity('date-location', 'date-location', 'Date & Location', {
    date: '20 Desember 2026',
    akad: {
      title: 'Akad',
      time: '09.00 - 11.00 WITA.',
    },
    resepsi: {
      title: 'Resepsi',
      time: '11.00 WITA - Selesai.',
    },
    location: 'Hotel Fortune & Convention Kendari',
    address: 'Kota Kendari, Sulawesi Tenggara',
  }),
  new SectionEntity('wishes', 'wishes', 'Ucapan Selamat', {}),
  new SectionEntity('love-story-cta', 'love-story-cta', 'Our Love Story', {
    buttonText: 'click here',
  }),
  new SectionEntity('quote', 'quote', undefined, {
    text: 'Barang siapa menikah, maka ia telah menyempurnakan separuh dari agamanya, maka hendaklah ia bertakwa kepada Allah pada separuh yang lainnya.',
    attribution: 'HR. Al-Baihaqi',
  }),
  new SectionEntity('love-story', 'love-story', 'Our Love Story', {
    sections: [
      {
        title: 'Where it all began',
        content: `Kalau dipikir-pikir, cukup menarik bagaimana cerita ini dimulai. Berawal dari urusan tugas kuliah, organisasi, kelompok tugas, sampai akhirnya menjadi semakin dekat di masa-masa akhir perkuliahan. Saat itu, kami hanya dua teman baik yang menjalani semuanya dengan biasa saja, tanpa pernah membayangkan akan sampai sejauh ini. Namun, seiring berjalannya waktu, aku mulai mengenal lebih banyak tentang dirinya. Hingga pada akhirnya, aku menemukan alasan untuk jatuh cinta pada seorang wanita yang memiliki ketulusan hati dan kepribadian yang membuatku ingin menjadikannya teman dalam perjalanan hidup.`,
      },
      {
        title: 'Growing apart, growing better',
        content: `Setelah lulus kuliah, komunikasi kami lebih intens, dan kehidupan membawa kami pada perjalanan masing masing kami memilih fokus membangun karir dan memantaskan diri.`,
      },
      {
        title: 'Growing apart, growing better',
        content: `Hingga akhirnya, tahun 2026 menjadi titik temu dari semua proses yang telah kami lalui. Dengan segala usaha, doa, dan keyakinan, kami kembali membawa niat yang sama. Kali ini bukan hanya untuk saling mengenal lebih jauh, tetapi untuk membuktikan kesungguhan dan membawa hubungan ini menuju jenjang yang lebih serius.`,
      },
    ],
  }),
  new SectionEntity('gallery', 'gallery', 'Gallery Photo', {}),
];
