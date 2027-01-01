# Panel admin project & sertifikat

**Tujuan:** pemilik porto menambah, mengubah, menghapus, dan mengurutkan project serta sertifikat lewat form, tanpa menyentuh kode atau meminta AI.

## Pendekatan
- **A. Sveltia CMS (dipilih pemilik):** menyimpan langsung ke repo GitHub; gratis, tanpa server; update tayang setelah GitHub Pages selesai deploy.
- B. Supabase: update instan, tetapi ada database dan aturan akses yang harus dirawat.
- C. Panel buatan sendiri: paling bebas, paling banyak kode.

## Cara kerja
1. `admin/` memuat Sveltia CMS (versi dikunci, dengan SRI) dan `config.yml`. Login memakai token GitHub milik pemilik.
2. Simpan = commit ke `data/projects.json` atau `data/certificates.json` di `main`; GitHub Pages men-deploy sendiri.
3. `js/portfolio.js` mengambil kedua file itu dan membuat kartunya. Semua teks di-escape.

## Keputusan
- Entri baru selalu masuk di akhir file, jadi web menampilkan dari belakang: **yang terbaru tampil pertama**.
- Path gambar disimpan sebagai `/images/...` (format CMS); garis miring depan dibuang saat ditampilkan karena situs berada di subfolder.
- Tiga mode bahasa tetap ada: teks utama (Default), Inggris, Indonesia. Terjemahan kosong memakai teks utama.
- Simulator demo tetap kode manual; panel hanya memilih simulator yang sudah ada.

## Di luar cakupan
Pengalaman, skill, CV, galeri ambassador, dan bagian Hiring Manager.

## Langkah kerja
1. Ekstrak 18 project dan 38 sertifikat ke JSON.
2. `js/portfolio.js` + tes (`npm test`): data valid, gambar ada, teks di-escape, field opsional boleh kosong.
3. Hapus kartu statis dan data lama; sambungkan filter, popup, bahasa, dan animasi ke kartu baru.
4. Pasang `admin/`; uji tambah dan edit dengan backend percobaan.
5. Bandingkan kartu lama dan baru di browser.
