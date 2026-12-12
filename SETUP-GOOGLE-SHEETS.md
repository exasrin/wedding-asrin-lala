# 📋 Setup Google Sheets untuk RSVP

Ikuti langkah-langkah berikut untuk menghubungkan form RSVP dengan Google Sheets:

---

## 🚀 Langkah 1: Buat Google Sheets Baru

1. Buka [Google Sheets](https://sheets.google.com)
2. Klik **+ Blank** untuk buat spreadsheet baru
3. Rename spreadsheet menjadi: **"Wedding RSVP - Asrin & Lala"**

---

## ⚙️ Langkah 2: Setup Google Apps Script

1. Di Google Sheets, klik menu **Extensions** → **Apps Script**
2. Hapus code default yang ada
3. Copy seluruh code dari file `google-apps-script/Code.gs`
4. Paste ke Apps Script editor
5. Klik **Save** (ikon disket) atau tekan `Ctrl + S`
6. Rename project menjadi: **"Wedding RSVP API"**

---

## 🌐 Langkah 3: Deploy sebagai Web App

1. Klik tombol **Deploy** (pojok kanan atas) → **New deployment**
2. Klik ikon **⚙️ Settings** di sebelah "Select type"
3. Pilih **Web app**
4. Isi konfigurasi:
   - **Description**: "Wedding RSVP v1"
   - **Execute as**: **Me** (email Anda)
   - **Who has access**: **Anyone** ⚠️ PENTING!
5. Klik **Deploy**
6. Klik **Authorize access**
7. Pilih akun Google Anda
8. Klik **Advanced** → **Go to Wedding RSVP API (unsafe)**
9. Klik **Allow**
10. **COPY URL yang muncul** (contoh: `https://script.google.com/macros/s/AKfycbxxx.../exec`)

---

## 🔗 Langkah 4: Update Code React

1. Buka file: `src/presentation/features/rsvp/RSVPForm.tsx`
2. Cari baris:
   ```typescript
   const GOOGLE_SCRIPT_URL = 'YOUR_GOOGLE_SCRIPT_URL_HERE';
   ```
3. Ganti dengan URL yang sudah di-copy, contoh:
   ```typescript
   const GOOGLE_SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbxxx.../exec';
   ```

4. Buka file: `src/presentation/features/rsvp/WishesList.tsx`
5. Cari baris:
   ```typescript
   const GOOGLE_SCRIPT_URL = 'YOUR_GOOGLE_SCRIPT_URL_HERE?action=get';
   ```
6. Ganti dengan URL yang sama + `?action=get`, contoh:
   ```typescript
   const GOOGLE_SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbxxx.../exec?action=get';
   ```

---

## ✅ Langkah 5: Testing

1. Jalankan website: `npm run dev`
2. Buka halaman RSVP
3. Isi form dan klik **Kirim Ucapan**
4. Cek Google Sheets → tab **RSVP** → data harus masuk!
5. Refresh halaman → ucapan harus muncul di list

---

## 📊 Struktur Data di Google Sheets

Sheet **RSVP** akan memiliki kolom:

| Timestamp | Nama | Kehadiran | Jumlah Tamu | Ucapan | WhatsApp |
|-----------|------|-----------|-------------|--------|----------|
| 2026-12-06T10:30:00Z | John Doe | hadir | 2 | Selamat menikah! | 081234567890 |

---

## 🔄 Update Script (Jika Ada Perubahan)

1. Edit code di Apps Script editor
2. Klik **Save**
3. Klik **Deploy** → **Manage deployments**
4. Klik ikon **✏️ Edit** di deployment yang aktif
5. Ubah **Version** menjadi **New version**
6. Klik **Deploy**
7. URL tetap sama, tidak perlu update code React

---

## 🐛 Troubleshooting

### Form tidak terkirim / Error CORS
- Pastikan "Who has access" = **Anyone**
- Pastikan sudah authorize akun Google
- Cek URL sudah benar (pakai yang `.../exec`, bukan `.../dev`)

### Data tidak muncul di list
- Cek URL di `WishesList.tsx` sudah ada `?action=get`
- Buka URL di browser, harus return JSON `{"wishes": [...]}`
- Cek console browser (F12) untuk error

### Izin ditolak
- Re-deploy dengan akses **Anyone**
- Clear browser cache
- Coba incognito mode

---

## 🎉 Selesai!

Sistem RSVP Anda sudah siap digunakan dengan Google Sheets sebagai database!

**Data akan tersimpan di:** [Google Sheets Anda]
**API Endpoint:** [URL yang sudah di-copy]
