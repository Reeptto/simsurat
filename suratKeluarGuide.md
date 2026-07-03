Saya sedang mengembangkan project SimSurat menggunakan Laravel 12 + React + Inertia.js + Tailwind CSS + MySQL.

Fokus tugas ini HANYA fitur Surat Keluar. Jangan mengubah fitur surat masuk, disposisi, tindak lanjut, arsip, dashboard, user, bidang, atau fitur lain yang tidak berkaitan langsung.

==================================================
KONTEKS PROJECT
===============

SimSurat adalah sistem informasi manajemen surat masuk dan surat keluar berbasis web untuk Dinas Pendidikan dan Kebudayaan Kabupaten Karawang.

Role yang digunakan:

* Super Admin
* Admin
* Pimpinan
* Koordinator Bidang
* Staff

Tabel penting:

* users
* bidang
* klasifikasi_surat
* surat_keluar

Catatan penting:
Nama tabel bidang adalah `bidang`, bukan `bidangs`.
Field kode bidang adalah `kode_bidang`, bukan `kode`.

Saat ini fitur Surat Keluar sempat memiliki dua alur:

1. Buat Surat dari Form Sistem
2. Upload Surat

Namun alur "Buat Surat dari Form Sistem" ingin saya hapus/nonaktifkan dari UI dan flow utama karena kurang fleksibel. Format surat keluar pada instansi tidak selalu sama. Ada surat yang memiliki tabel panjang, data kompleks, lampiran, atau format khusus dari bidang tertentu. Jika isi surat dibuat langsung di sistem, layout bisa bermasalah, terutama ketika isi panjang dan TTE/QR turun ke halaman berikutnya.

Karena itu, saya ingin menyederhanakan fitur Surat Keluar menjadi SATU ALUR UTAMA saja:

Registrasi / Upload Surat Keluar.

Sistem tidak lagi fokus membuat isi surat dari form, tetapi fokus pada:

* registrasi metadata surat,
* reserve nomor surat,
* upload file surat PDF,
* pengaturan posisi nomor surat, kotak TTE, dan QR Code,
* persetujuan Koordinator,
* persetujuan Pimpinan,
* stamping TTE/QR/nomor ke PDF sesuai posisi,
* generate file final,
* download dan arsip surat final.

==================================================
ALUR BARU SURAT KELUAR
======================

Alur final yang saya inginkan:

1. Staff klik menu Surat Keluar.
2. Staff klik Upload Surat / Registrasi Surat Keluar.
3. Staff isi metadata:

   * klasifikasi_surat_id
   * tujuan_surat
   * perihal
   * tanggal_surat
   * sifat_surat
4. Staff klik Ambil Nomor Surat.
5. Sistem reserve nomor surat secara aman.
6. Staff memasukkan nomor tersebut ke dokumen surat yang dibuat di luar sistem.
7. Staff upload file PDF surat.
8. Staff mengatur posisi pada preview PDF:

   * Nomor Surat
   * Kotak TTE
   * QR Code
9. Staff menyimpan posisi layout.
10. Staff mengajukan surat.
11. Koordinator Bidang menyetujui atau meminta revisi.
12. Pimpinan klik Setujui & Beri TTE.
13. Sistem melakukan stamping nomor surat, kotak TTE, dan QR Code ke PDF sesuai posisi yang sudah diatur.
14. PDF final dapat diunduh dan diarsipkan.

==================================================
KEPUTUSAN DESAIN
================

Hapus atau nonaktifkan alur "Buat Surat" dari tampilan utama Surat Keluar.

Yang dimaksud:

* Hilangkan tombol "Buat Surat" dari halaman Index Surat Keluar.
* Jangan tampilkan menu/form pembuatan surat berbasis isi_surat sebagai flow utama.
* Fokuskan tombol utama menjadi "Upload Surat" atau "Registrasi Surat Keluar".
* Jika kode lama masih ada, jangan dihapus agresif. Cukup jangan digunakan di UI/route utama.
* Jika route lama masih ada, boleh dipertahankan sementara agar tidak merusak project, tetapi UI utama harus mengarah ke alur upload/registrasi saja.

Alasan:

* Surat keluar memiliki format yang beragam.
* Staff lebih fleksibel membuat dokumen di Word/Excel sesuai kebutuhan bidang.
* Sistem tetap mengontrol nomor surat, approval, TTE, QR Code, dan arsip final.
* Menghindari masalah TTE/QR turun ke halaman berikutnya jika isi surat dari form terlalu panjang.
* Menghindari kebingungan user karena ada dua alur yang tujuannya sama.

==================================================
FITUR PENGATURAN POSISI STAMP
=============================

Tambahkan fitur untuk mengatur posisi elemen pada PDF upload.

Frontend:
Gunakan React/Inertia.
Gunakan library jika diperlukan:

* react-pdf untuk preview PDF
* react-rnd untuk drag/resize elemen

Elemen yang bisa diatur:

1. Nomor Surat
2. Kotak TTE
3. QR Code

Posisi sebaiknya disimpan dalam bentuk JSON di tabel surat_keluar, misalnya:
stamp_positions

Contoh struktur:
{
"nomor": {
"page": 1,
"x_percent": 10,
"y_percent": 12,
"width_percent": 35,
"height_percent": 4
},
"tte": {
"page": 1,
"x_percent": 58,
"y_percent": 72,
"width_percent": 35,
"height_percent": 12
},
"qr": {
"page": 1,
"x_percent": 10,
"y_percent": 84,
"width_percent": 10,
"height_percent": 10
}
}

Gunakan persentase agar posisi lebih stabil terhadap ukuran preview PDF yang berbeda.

Tambahkan field jika belum ada:

* stamp_mode string nullable/default 'manual'
* stamp_positions json nullable

==================================================
PENOMORAN SURAT
===============

Sistem sudah memakai konsep reserve nomor surat.

Format nomor:
{kode_klasifikasi}/{no_urut tiga digit}/{kode_bidang}

Contoh:
800.1.11.1/001/Pendas

Aturan:

* kode_klasifikasi dari tabel klasifikasi_surat.kode
* kode_bidang dari tabel bidang.kode_bidang
* tahun_nomor tetap disimpan internal untuk reset nomor tahunan
* tahun_nomor tidak ditampilkan pada nomor surat
* nomor yang sudah diambil tidak boleh digunakan ulang walaupun surat dibatalkan
* jangan membuat tabel nomor_surat_counters
* gunakan tabel surat_keluar sebagai sumber penomoran
* gunakan transaction, lockForUpdate, unique composite, dan retry untuk mencegah nomor ganda

==================================================
BACKEND STAMPING PDF
====================

Saat Pimpinan klik Setujui & Beri TTE:

* Jangan menambah halaman validasi baru sebagai default utama.
* Sistem harus stamp nomor surat, kotak TTE, dan QR Code langsung ke PDF upload sesuai stamp_positions.
* Gunakan FPDI/FPDF untuk membaca PDF upload dan menempelkan elemen.
* Gunakan QR Code dari tte_code.
* Simpan hasil akhir ke file_final.
* Jangan mengubah file upload asli.
* Jangan generate ulang no_surat_resmi.
* Generate tte_code sebelum PDF final dibuat.
* Simpan pimpinan_id, approved_pimpinan_at, status = resmi.

Jika stamp_positions belum ada, tampilkan error:
"Posisi TTE/QR belum diatur. Silakan atur posisi terlebih dahulu sebelum diajukan/disetujui."

Atau jika ingin fallback, boleh tetap gunakan halaman validasi, tetapi flow utama harus manual stamp.

==================================================
HALAMAN REACT YANG PERLU DISESUAIKAN
====================================

Sesuaikan halaman:
resources/js/Pages/Bidang/SuratKeluar/Index.jsx
resources/js/Pages/Bidang/SuratKeluar/CreateUpload.jsx
resources/js/Pages/Bidang/SuratKeluar/EditUpload.jsx
resources/js/Pages/Bidang/SuratKeluar/Show.jsx

Tambahkan jika diperlukan:
resources/js/Pages/Bidang/SuratKeluar/StampLayout.jsx

Index:

* Hapus/sembunyikan tombol Buat Surat.
* Jadikan tombol utama "Upload Surat" atau "Registrasi Surat Keluar".
* Tampilkan daftar surat keluar seperti biasa.
* Tampilkan status dan aksi sesuai role.

EditUpload:

* Tampilkan nomor surat resmi.
* Tampilkan instruksi agar staff memasukkan nomor ke dokumen eksternal.
* Upload PDF surat.
* Setelah PDF diupload, tampilkan tombol "Atur Posisi TTE/QR".

StampLayout:

* Tampilkan preview PDF.
* Tampilkan elemen draggable/resizable:

  * Nomor Surat
  * Kotak TTE
  * QR Code
* Simpan posisi ke backend.
* Jangan izinkan ajukan jika posisi belum disimpan.

==================================================
ROUTE YANG DIBUTUHKAN
=====================

Gunakan prefix /surat-keluar-bidang.

Pertahankan route upload yang sudah ada:
GET /surat-keluar-bidang/upload/create
POST /surat-keluar-bidang/upload/reserve-number
GET /surat-keluar-bidang/{id}/upload/edit
PUT /surat-keluar-bidang/{id}/upload
POST /surat-keluar-bidang/{id}/ajukan
POST /surat-keluar-bidang/{id}/setujui-koordinator
POST /surat-keluar-bidang/{id}/setujui-tte
GET /surat-keluar-bidang/{id}/download-final
POST /surat-keluar-bidang/{id}/batal

Tambahkan route:
GET /surat-keluar-bidang/{id}/stamp-layout
PUT /surat-keluar-bidang/{id}/stamp-layout

Pastikan route statis seperti upload/create diletakkan sebelum route dinamis /{id} agar tidak konflik.

==================================================
VALIDASI
========

Sebelum surat upload diajukan:

* no_surat_resmi wajib ada
* file_surat_upload wajib ada
* stamp_positions wajib ada
* stamp_mode = manual

Jika belum ada posisi stamp, tampilkan error:
"Atur posisi nomor surat, TTE, dan QR Code terlebih dahulu."

Sebelum Pimpinan approve:

* status harus disetujui_koordinator
* file_surat_upload wajib ada
* no_surat_resmi wajib ada
* stamp_positions wajib ada
* tte_code harus dibuat sebelum render/stamp PDF

==================================================
HAL YANG TIDAK BOLEH DILAKUKAN
==============================

Jangan:

* Mengubah fitur surat masuk
* Mengubah fitur dashboard
* Mengubah route /bidang
* Menggunakan tabel bidangs
* Membuat tabel nomor_surat_counters
* Menggunakan file_draft untuk flow baru
* Menampilkan tombol Buat Surat sebagai alur utama
* Generate ulang nomor surat saat Pimpinan approve
* Menghapus nomor ketika revisi
* Mengubah file upload asli
* Menambah halaman validasi sebagai default utama jika manual stamp sudah tersedia

==================================================
OUTPUT YANG SAYA MAU
====================

Kerjakan secara bertahap dan hati-hati.

Urutan pengerjaan:

1. Cek struktur project surat keluar yang sudah ada.
2. Cek route, controller, model, service PDF, dan halaman React yang sudah ada.
3. Nonaktifkan/hapus tombol Buat Surat dari UI utama Surat Keluar.
4. Tambahkan field stamp_mode dan stamp_positions jika belum ada.
5. Tambahkan route dan method untuk halaman pengaturan posisi stamp.
6. Buat/update halaman React untuk preview PDF dan drag/resize posisi.
7. Simpan posisi ke database.
8. Update proses ajukan agar wajib ada file upload dan posisi stamp.
9. Update proses Setujui & Beri TTE agar stamp PDF sesuai posisi.
10. Pastikan PDF final bisa didownload.
11. Jelaskan file apa saja yang dibuat/diubah.
12. Berikan command yang perlu dijalankan.
13. Berikan langkah testing manual.

Jika struktur project berbeda dari asumsi, sesuaikan dengan struktur yang ada dan jelaskan alasannya.


Saya ingin merevisi logic penomoran pada fitur Surat Keluar SimSurat.

Fokus tugas ini HANYA fitur Surat Keluar. Jangan mengubah fitur surat masuk, dashboard, bidang, user, atau fitur lain yang tidak berkaitan langsung.

==================================================
KONTEKS REVISI
==============

Sebelumnya format nomor surat adalah:

{kode_klasifikasi}/{no_urut tiga digit}/{kode_bidang}

Contoh:
800.1.11.1/001/Pendas

Namun ternyata kode bidang pada bagian akhir nomor surat harus menyesuaikan kegunaan/asal surat.

Aturan baru:

1. Jika surat digunakan untuk komunikasi di lingkup bidang/dinas internal tertentu, maka bagian akhir nomor surat boleh menggunakan kode bidang asal surat.

Contoh:
800.1.11.1/001/Pendas

Artinya surat tersebut dibuat/berasal dari bidang Pendas.

2. Jika surat akan didistribusikan untuk umum atau membawa nama Dinas Pendidikan dan Kebudayaan, maka bagian akhir nomor surat harus menggunakan kode:

Disdikbud

Contoh:
800.1.11.1/001/Disdikbud

Artinya surat tersebut berasal dari Dinas Pendidikan dan Kebudayaan dan telah disetujui oleh Kepala Dinas.

Jadi bagian akhir nomor surat tidak boleh selalu otomatis memakai kode bidang user. Bagian akhir nomor surat harus berasal dari pilihan "Asal Surat".

==================================================
PERUBAHAN YANG DIINGINKAN
=========================

Pada form metadata Upload Surat / Registrasi Surat Keluar, tambahkan dropdown:

Asal Surat

Isi dropdown hanya boleh menampilkan:

1. Kode bidang asal user / bidang yang sedang membuat surat
2. Kode Disdikbud

Contoh:
Jika user berasal dari bidang Pendas, dropdown hanya berisi:

* Pendas
* Disdikbud

Jika user berasal dari bidang GTK, dropdown hanya berisi:

* GTK
* Disdikbud

JANGAN tampilkan kode bidang dari bidang lain.

Untuk Admin/Super Admin:

* Jika Admin/Super Admin memilih bidang_id pada form, maka dropdown Asal Surat mengikuti bidang yang dipilih.
* Contoh Admin memilih bidang Pendas, maka pilihan asal surat:

  * Pendas
  * Disdikbud
* Jangan tampilkan semua bidang sebagai asal surat.

==================================================
DATABASE
========

Tambahkan field ke tabel surat_keluar jika belum ada:

* asal_surat_kode string nullable
* asal_surat_nama string nullable
* asal_surat_tipe string nullable

Contoh nilai:

Jika asal surat bidang:

* asal_surat_kode = Pendas
* asal_surat_nama = Pendidikan Dasar
* asal_surat_tipe = bidang

Jika asal surat dinas:

* asal_surat_kode = Disdikbud
* asal_surat_nama = Dinas Pendidikan dan Kebudayaan
* asal_surat_tipe = dinas

Tambahkan field tersebut ke fillable model SuratKeluar:

* asal_surat_kode
* asal_surat_nama
* asal_surat_tipe

Jangan menghapus field bidang_id, karena bidang_id tetap digunakan untuk mengetahui bidang pembuat/pemilik surat.

==================================================
PENOMORAN SURAT
===============

Format nomor tetap:

{kode_klasifikasi}/{no_urut tiga digit}/{asal_surat_kode}

Contoh:
800.1.11.1/001/Pendas
800.1.11.1/001/Disdikbud

PENTING:
Bagian akhir nomor surat sekarang menggunakan:
asal_surat_kode

Bukan lagi selalu:
bidang.kode_bidang

Jadi ubah logic di NomorSuratService.

Sebelumnya mungkin menggunakan:
$surat->bidang->kode_bidang

Sekarang harus menggunakan:
$surat->asal_surat_kode

Jika asal_surat_kode kosong, fallback boleh memakai:
$surat->bidang->kode_bidang

Tetapi pada flow baru, asal_surat_kode wajib diisi saat reserve nomor.

==================================================
SCOPE NOMOR URUT
================

Karena kode akhir nomor surat sekarang bisa Pendas atau Disdikbud, maka scope penomoran harus mengikuti asal_surat_kode.

No urut harus digenerate berdasarkan kombinasi:

* tahun_nomor
* klasifikasi_surat_id
* asal_surat_kode

Bukan hanya berdasarkan:

* tahun_nomor
* klasifikasi_surat_id
* bidang_id

Alasan:
Jika dua bidang berbeda sama-sama memilih asal surat Disdikbud, nomor surat tidak boleh bentrok.

Contoh:
Bidang Pendas membuat surat umum dengan asal Disdikbud:
800.1.11.1/001/Disdikbud

Bidang GTK membuat surat umum dengan asal Disdikbud:
800.1.11.1/002/Disdikbud

Jangan sampai keduanya mendapat:
800.1.11.1/001/Disdikbud

Jadi unique composite index yang lebih tepat adalah:
tahun_nomor + klasifikasi_surat_id + asal_surat_kode + no_urut

Jika sebelumnya sudah ada unique index:
tahun_nomor + klasifikasi_surat_id + bidang_id + no_urut

Jangan langsung hapus secara agresif jika berisiko merusak migration. Buat migration baru yang aman:

* cek index lama
* tambahkan index baru jika belum ada
* beri catatan jika index lama perlu dilepas setelah data aman

Nama index baru:
surat_keluar_nomor_asal_unique

==================================================
FORM CREATE UPLOAD / RESERVE NUMBER
===================================

Update halaman:
resources/js/Pages/Bidang/SuratKeluar/CreateUpload.jsx

Tambahkan dropdown:
Asal Surat

Pilihan dropdown:

* kode bidang asal surat
* Disdikbud

Contoh jika bidang user adalah Pendas:
[
{ label: "Pendas", value: "Pendas", tipe: "bidang" },
{ label: "Disdikbud", value: "Disdikbud", tipe: "dinas" }
]

Saat submit reserve number, kirim:

* asal_surat_kode
* asal_surat_nama
* asal_surat_tipe

Validasi:

* asal_surat_kode required string
* asal_surat_tipe required string in:bidang,dinas

Jika asal_surat_tipe = bidang:

* asal_surat_kode harus sama dengan kode_bidang bidang pembuat surat
* jangan izinkan user memilih kode bidang lain

Jika asal_surat_tipe = dinas:

* asal_surat_kode harus Disdikbud

==================================================
CONTROLLER
==========

Update method createUpload():

* Kirim data bidang user / bidang yang dipilih.
* Kirim opsi asal surat:

  1. kode bidang pembuat surat
  2. Disdikbud

Untuk Staff/Koordinator:

* bidang berasal dari auth()->user()->bidang_id
* opsi asal surat hanya:

  * bidang user
  * Disdikbud

Untuk Admin/Super Admin:

* jika bidang dipilih di form, opsi asal surat harus menyesuaikan bidang pilihan tersebut.
* Jika lebih mudah, di React bisa generate pilihan asal surat setelah user memilih bidang.

Update method reserveUploadNumber():

* Validasi asal_surat_kode dan asal_surat_tipe.
* Simpan asal_surat_kode, asal_surat_nama, dan asal_surat_tipe ke surat_keluar.
* Panggil NomorSuratService setelah asal_surat_kode tersimpan.
* Jangan generate nomor sebelum asal_surat_kode ada.

==================================================
NOMORSURATSERVICE
=================

Update app/Services/NomorSuratService.php

Aturan baru:

1. Jika surat sudah punya no_surat_resmi dan no_urut, jangan generate ulang.
2. Pastikan tahun_nomor ada.
3. Pastikan klasifikasi_surat_id ada.
4. Pastikan asal_surat_kode ada.
5. Ambil kode klasifikasi dari klasifikasiSurat.kode.
6. Ambil kode asal dari surat.asal_surat_kode.
7. Cari nomor terakhir berdasarkan:

   * tahun_nomor
   * klasifikasi_surat_id
   * asal_surat_kode
8. Gunakan lockForUpdate().
9. Nomor batal tetap dihitung.
10. Generate no_surat_resmi:
    {kode_klasifikasi}/{no_urut tiga digit}/{asal_surat_kode}

Contoh:
400.1/001/Pendas
400.1/002/Disdikbud

Jangan lagi menjadikan bidang_id sebagai scope utama penomoran, karena jika asal_surat_kode = Disdikbud, nomor harus global untuk Disdikbud.

==================================================
EDIT UPLOAD / SHOW / INDEX
==========================

Update tampilan agar menampilkan Asal Surat.

Index:

* Tambahkan kolom atau detail kecil:
  Asal Surat: Pendas / Disdikbud

Show:

* Tampilkan:
  Asal Surat
  No Surat Resmi
  Bidang Pembuat

EditUpload:

* Setelah nomor di-reserve, asal surat tidak boleh diubah.
* Jika salah memilih asal surat, user harus membatalkan surat dan membuat ulang.

==================================================
HAL YANG TIDAK BOLEH DILAKUKAN
==============================

Jangan:

* Mengubah fitur surat masuk
* Mengubah route /bidang
* Menggunakan tabel bidangs
* Menampilkan semua kode bidang di dropdown asal surat
* Mengizinkan Staff memilih kode bidang lain
* Generate ulang nomor surat setelah nomor di-reserve
* Menghapus nomor surat saat revisi
* Membuat tabel nomor_surat_counters
* Menghapus flow upload surat yang sudah dibuat
* Mengaktifkan kembali flow Buat Surat dari form sistem sebagai alur utama

==================================================
OUTPUT YANG SAYA MAU
====================

Tolong kerjakan bertahap dan hati-hati.

Urutan:

1. Cek struktur tabel surat_keluar dan model SuratKeluar.
2. Buat migration aman untuk menambah asal_surat_kode, asal_surat_nama, asal_surat_tipe.
3. Tambahkan unique composite index baru:
   tahun_nomor + klasifikasi_surat_id + asal_surat_kode + no_urut
   jika aman.
4. Update model SuratKeluar.
5. Update CreateUpload.jsx agar ada dropdown Asal Surat.
6. Update controller createUpload/reserveUploadNumber.
7. Update NomorSuratService.
8. Update Index/Show/EditUpload agar menampilkan asal surat.
9. Pastikan nomor surat menggunakan asal_surat_kode.
10. Jelaskan file apa saja yang diubah.
11. Berikan command yang perlu dijalankan.
12. Berikan langkah testing manual.

Testing manual:

1. Login sebagai Staff bidang Pendas.
2. Buat upload surat.
3. Pastikan dropdown asal surat hanya berisi Pendas dan Disdikbud.
4. Pilih Pendas, ambil nomor.
5. Pastikan nomor menjadi contoh: 800.1.11.1/001/Pendas.
6. Buat surat upload lain.
7. Pilih Disdikbud, ambil nomor.
8. Pastikan nomor menjadi contoh: 800.1.11.1/001/Disdikbud.
9. Login sebagai Staff bidang lain.
10. Pilih Disdikbud.
11. Pastikan nomor Disdikbud lanjut, bukan mulai ulang jika klasifikasi dan tahun sama.
