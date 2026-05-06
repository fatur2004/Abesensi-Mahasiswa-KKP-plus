# 📌 Sistem Absensi KKP Plus

## 📝 Deskripsi

*Project* ini merupakan aplikasi absensi sederhana berbasis web yang dibuat untuk membantu proses pencatatan kehadiran mahasiswa KKP Plus secara cepat dan praktis.

Aplikasi ini dirancang agar dapat digunakan langsung melalui browser tanpa perlu instalasi tambahan atau server backend. Data absensi disimpan menggunakan **localStorage**, sehingga tetap tersimpan selama browser tidak dihapus.

Sistem ini memiliki dua peran utama, yaitu:

* **Mahasiswa** → melakukan absensi (hadir / tidak hadir)
* **Admin (Server)** → memonitor seluruh data kehadiran

---

## 🎯 Tujuan

* Mempermudah proses absensi mahasiswa KKP
* Mengurangi penggunaan kertas (paperless)
* Memberikan sistem absensi yang bisa diakses dari mana saja
* Menyediakan monitoring kehadiran secara sederhana

---

## 🛠️ Teknologi yang Digunakan

* HTML
* CSS (Custom Styling)
* JavaScript (Vanilla JS)
* LocalStorage (penyimpanan data di browser)

---

## ⚙️ Fitur Utama

* 🔐 Login sebagai Mahasiswa & Admin
* 📊 Sistem absensi (Hadir / Tidak Hadir)
* 👤 Data mahasiswa otomatis tersedia
* 📋 Monitoring seluruh kehadiran (Admin)
* 💾 Penyimpanan data menggunakan LocalStorage
* 📱 Tampilan responsif (bisa diakses di HP & laptop)

---

## 🔑 Akses Login

### 👨‍🎓 Mahasiswa

* Username: (contoh) `fatur`, `syawal`, `vera`, dll
* Password: `kkp123`

### 🖥️ Admin / Server

* Password: `kkp123`

---

## 📂 Struktur Project

```bash
index.html     # halaman utama (login + dashboard)
absen.html     # halaman tambahan (jika digunakan)
bundle.js      # script utama (jika ada)
```

---

## ⚠️ Catatan Penting

* Data absensi hanya tersimpan di browser (localStorage)
* Jika cache browser dihapus, data akan hilang
* Aplikasi ini belum menggunakan database atau backend

---

## 🚀 Deployment

Aplikasi ini dapat di-deploy menggunakan:

* Vercel
* Netlify
* GitHub Pages

Pastikan file `index.html` berada di root project saat deploy.

---

## 📌 Kelebihan

* Tidak membutuhkan server/backend
* Mudah digunakan
* Ringan dan cepat
* Cocok untuk skala kecil / demo / tugas

---

## 🔧 Pengembangan Selanjutnya

* Integrasi database (Firebase / MySQL)
* Sistem login real (authentication)
* Export data absensi (Excel / PDF)
* Realtime update data

---

## 👨‍💻 Developer

Dikembangkan oleh:
**Muh. Faturrachman Iswan**

---
