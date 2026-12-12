# Wedding Website - Asrin & Lala

Undangan pernikahan digital yang dibangun dengan React, TypeScript, dan Clean Architecture.

## 🚀 Cara Menjalankan

### Prerequisites
- Node.js 18+ 
- npm atau yarn

### Installation & Development

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Run tests
npm test

# Run tests with UI
npm run test:ui
```

Buka browser di `http://localhost:5173`

## 📁 Struktur Project

```
src/
├── domain/                    # Business logic murni
│   ├── entities/              # Photo, Event, Couple, Section
│   ├── repositories/          # Interface repositories
│   └── value-objects/         # AspectRatio
│
├── application/               # Use cases & services
│   ├── use-cases/             # GetGalleryPhotos, GetSectionContent
│   └── services/              # SwipeGestureResolver, CarouselNavigator
│
├── infrastructure/            # Detail implementasi
│   ├── repositories/          # StaticPhotoRepository, StaticContentRepository
│   └── config/                # Data foto & konten
│
├── presentation/              # UI Layer
│   ├── components/            # Komponen reusable
│   ├── features/gallery/      # Fitur galeri foto
│   ├── hooks/                 # Custom React hooks
│   ├── pages/                 # Halaman
│   └── styles/                # CSS tokens & global styles
│
├── app/                       # Composition root (DI)
│   ├── DependencyContext.tsx  # Context untuk dependency injection
│   └── dependencies.ts        # Setup dependencies
│
└── test/                      # Unit tests
```

## 🎨 Cara Mengganti Konten

### 1. Mengganti Foto Galeri

Edit file `src/infrastructure/config/photos.ts`:

```typescript
export const GALLERY_PHOTOS = [
  {
    id: 'photo-1',
    url: '/assets/gallery/photo-1.jpg',  // Path ke foto
    alt: 'Deskripsi foto',
    width: 800,   // Lebar asli foto
    height: 1200, // Tinggi asli foto
  },
  // Tambahkan foto lain di sini
];
```

**Catatan**: Pastikan aspect ratio (width/height) sesuai dengan dimensi foto asli untuk mencegah layout shift.

### 2. Mengganti Konten Teks

Edit file `src/infrastructure/config/content.ts`:

```typescript
export const CONTENT_SECTIONS = [
  new SectionEntity('hero', 'hero', undefined, {
    couple: 'Nama Mempelai',
    date: 'Tanggal Pernikahan',
    // ... konten lainnya
  }),
  // ... section lainnya
];
```

### 3. Mengganti Warna & Font

Edit file `src/presentation/styles/tokens.css`:

```css
:root {
  --color-primary: #f2f1eb;
  --color-secondary: #382014;
  --font-script: 'Great Vibes', cursive;
  --font-body: 'Glacial Indifference', sans-serif;
  /* ... token lainnya */
}
```

## 🏗️ Arsitektur

### Clean Architecture Diagram

```
┌─────────────────────────────────────────────┐
│          Presentation Layer                 │
│   (React Components, Hooks, Styles)         │
└──────────────────┬──────────────────────────┘
                   │ depends on
┌──────────────────▼──────────────────────────┐
│         Application Layer                   │
│      (Use Cases, Services)                  │
└──────────────────┬──────────────────────────┘
                   │ depends on
┌──────────────────▼──────────────────────────┐
│           Domain Layer                      │
│   (Entities, Repositories Interface,        │
│         Value Objects)                      │
└─────────────────────────────────────────────┘
                   ▲
                   │ implements
┌──────────────────┴──────────────────────────┐
│       Infrastructure Layer                  │
│  (Repository Implementations, Config)       │
└─────────────────────────────────────────────┘
```

**Aturan Dependency**: Alur dependency hanya mengarah ke dalam (ke domain). Infrastructure mengimplementasikan interface dari domain/application.

## 💡 Keputusan Desain & Penerapan SOLID

### Single Responsibility Principle (S)
- **`useSwipe`**: Hanya menangani deteksi gestur swipe
- **`useLightbox`**: Hanya mengelola state lightbox
- **`SwipeGestureResolver`**: Hanya menghitung arah dan kecepatan swipe
- **`CarouselNavigator`**: Hanya menangani navigasi carousel
- **`StaticPhotoRepository`**: Hanya menyediakan data foto

Setiap class/hook/komponen memiliki satu alasan untuk berubah.

### Open/Closed Principle (O)
- Menambah sumber data baru: buat implementasi `PhotoRepository` baru tanpa mengubah use case
- Menambah section baru: tambahkan entry di config tanpa mengubah komponen
- Extendable melalui interface, tidak perlu modifikasi kode existing

### Liskov Substitution Principle (L)
- Semua implementasi `PhotoRepository` dapat saling menggantikan tanpa mengubah behavior
- `StaticPhotoRepository` bisa diganti dengan `APIPhotoRepository` tanpa mengubah `GetGalleryPhotos`

### Interface Segregation Principle (I)
- `PhotoRepository` terpisah dari `ContentRepository`
- Props komponen hanya berisi yang benar-benar dipakai
- Tidak ada interface gemuk yang memaksa implementasi method yang tidak dipakai

### Dependency Inversion Principle (D)
- Use case bergantung pada `PhotoRepository` interface, bukan implementasi konkret
- Komponen menerima dependencies melalui React Context (DI)
- Semua dependency dirakit di `app/dependencies.ts` (composition root)

## 🎯 Fitur Galeri Foto

### Masonry Grid
- Responsive: 2 kolom (mobile), 3 (tablet), 4 (desktop)
- Aspect ratio dari metadata foto (no layout shift)
- Lazy loading untuk performa
- Fade-in animation saat foto muncul

### Lightbox
- Full-screen carousel
- Swipe kiri/kanan (touch & pointer events)
- Keyboard navigation (←, →, Esc)
- Panah navigasi (desktop)
- Dots indicator
- Close button minimalis
- Klik backdrop untuk tutup
- Body scroll lock saat lightbox terbuka
- Focus management untuk accessibility

### Accessibility
- Semantic HTML elements
- `aria-label` pada semua interactive elements
- `role="dialog"` dan `aria-modal` pada lightbox
- Visible focus states
- Keyboard navigation support
- Alt text pada semua foto

### Performance
- Lazy loading images
- CSS will-change hanya saat diperlukan
- Respects `prefers-reduced-motion`

## 🧪 Testing

Test coverage untuk business logic:
- `SwipeGestureResolver`: deteksi arah & velocity swipe
- `CarouselNavigator`: navigasi & boundary checks
- Use cases: data fetching

```bash
npm test
```

## 📦 Dependencies

**Production:**
- `react` & `react-dom`: UI framework
- Tanpa library tambahan untuk CSS atau UI components

**Development:**
- `vite`: Build tool & dev server
- `typescript`: Type safety
- `vitest`: Unit testing
- `@testing-library/react`: Component testing

## 📐 Design Tokens

Semua nilai visual (warna, spacing, typography, etc) tersimpan di `src/presentation/styles/tokens.css` sebagai CSS custom properties:

- **Colors**: Primary, secondary, overlay, glass effect
- **Typography**: Font families, sizes, line heights
- **Spacing**: 8px base scale
- **Border Radius**: sm, md, lg (14px untuk foto), xl, 2xl, full
- **Shadows**: sm, md, lg, xl
- **Animation**: Duration (fast, normal, slow) & easing curves
- **Z-index**: Layering system untuk modal, sticky, etc

## 📱 Responsive Design

Mobile-first approach dengan breakpoints:
- Mobile: 390px
- Tablet: 640px
- Desktop: 1024px
- Wide: 1440px

## 🎨 Animasi

- Fade-in untuk foto yang lazy-loaded
- Scale pada hover gallery item
- Smooth transitions untuk lightbox
- Respects `prefers-reduced-motion`

## 📄 License

Personal project untuk undangan pernikahan Asrin & Lala.

---

Dibuat dengan ❤️ menggunakan React + TypeScript + Clean Architecture
