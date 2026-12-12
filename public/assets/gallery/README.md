# Placeholder untuk aset
Folder ini akan berisi semua aset foto untuk galeri wedding.

## Struktur yang Diharapkan

```
public/
└── assets/
    └── gallery/
        ├── photo-1.jpg
        ├── photo-2.jpg
        ├── photo-3.jpg
        ├── ...
        └── photo-12.jpg
```

## Format Rekomendasi

- **Format**: JPG atau WebP untuk kompresi optimal
- **Dimensi**: Lebar minimal 800px untuk kualitas baik
- **Aspect Ratio**: Beragam (portrait, landscape, square) untuk masonry yang menarik
- **Ukuran File**: Maksimal 500KB per foto (gunakan tools seperti TinyPNG)

## Cara Update Foto

Setelah upload foto ke folder ini, update konfigurasi di:
`src/infrastructure/config/photos.ts`

Pastikan `width` dan `height` sesuai dengan dimensi asli foto untuk mencegah layout shift.
