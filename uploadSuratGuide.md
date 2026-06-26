TAHAP 5 — UPDATE AJUKAN, APPROVAL, DAN GENERATE FINAL PDF MODE UPLOAD

Sekarang lanjut update proses ajukan dan approval agar mendukung dua metode surat keluar:

1. form
2. upload

Fokus hanya fitur surat keluar.

Jangan ubah fitur surat masuk, disposisi, tindak lanjut, arsip, dashboard, user, atau bidang.

Konteks progress:

* Model SuratKeluar sudah ditambah field mode upload.
* NomorSuratService sudah dibuat dan memakai kode_bidang.
* Route mode upload sudah ditambahkan.
* Controller sudah punya method createUpload, reserveUploadNumber, editUpload, updateUpload, dan batal.
* Path React yang digunakan controller adalah:
  Bidang/SuratKeluar/CreateUpload
  Bidang/SuratKeluar/EditUpload

Sekarang update proses ajukan dan approval.

==================================================

1. UPDATE METHOD ajukan($id)
   ==================================================

Update method ajukan($id) agar mendukung dua metode:

Jika metode_pembuatan = form:

* Gunakan validasi yang sudah ada.
* Pastikan isi_surat ada jika flow form memang membutuhkan isi_surat.
* Status draft/revisi menjadi diajukan.
* Jangan mengubah flow lama secara agresif.

Jika metode_pembuatan = upload:

* Pastikan no_surat_resmi sudah ada.
* Pastikan file_surat_upload sudah ada.
* Jika file_surat_upload belum ada, redirect back dengan error:
  "File surat wajib diupload sebelum diajukan."
* Status draft/revisi menjadi diajukan.
* Jangan generate ulang nomor surat.
* Jangan mengubah file upload.
* Jangan membuat PDF final di tahap ajukan.

Pastikan hanya creator/staff pemilik surat yang bisa mengajukan, kecuali Admin/Super Admin jika flow project memang mengizinkan.

==================================================
2. UPDATE METHOD setujuiKoordinator
===================================

Update method setujuiKoordinator agar tetap bisa digunakan untuk metode form dan upload.

Aturan:

* Hanya role Koordinator Bidang.
* Hanya surat dari bidang yang sama dengan koordinator.
* Hanya status diajukan.
* Status menjadi disetujui_koordinator.
* Simpan pic_user_id = auth user id.
* Simpan approved_koordinator_at = now().
* Simpan catatan_koordinator jika ada.
* Jangan generate nomor surat di proses koordinator.
* Jangan generate PDF final di proses koordinator.

==================================================
3. UPDATE METHOD revisiKoordinator
==================================

Pastikan revisiKoordinator bisa dipakai untuk metode form dan upload.

Aturan:

* Hanya role Koordinator Bidang.
* Hanya status diajukan.
* Simpan catatan_revisi atau catatan_koordinator sesuai struktur project yang sudah ada.
* Status menjadi revisi.
* Untuk mode upload, file_surat_upload dan no_surat_resmi tetap dipertahankan.
* Jangan hapus nomor surat yang sudah di-reserve.

==================================================
4. UPDATE METHOD setujuiTte(Request $request, $id)
==================================================

Update method setujuiTte agar mendukung dua metode.

Jika metode_pembuatan = form:

* Pertahankan alur lama.
* Jika no_surat_resmi belum ada, generate nomor menggunakan NomorSuratService.
* Generate tte_code jika belum ada.
* Generate QR Code.
* Generate PDF final dari Blade template surat keluar yang sudah ada.
* Simpan file_final.
* Simpan pimpinan_id = auth user id.
* Simpan approved_pimpinan_at = now().
* Status menjadi resmi.

Jika metode_pembuatan = upload:

* Hanya boleh jika status disetujui_koordinator.
* Jangan generate ulang no_urut dan no_surat_resmi.
* Jika no_surat_resmi kosong, redirect back dengan error karena mode upload harus sudah reserve nomor.
* Pastikan file_surat_upload ada.
* Jika file_surat_upload kosong, redirect back dengan error:
  "File surat upload tidak ditemukan."
* Generate tte_code jika belum ada.
* Generate QR Code.
* Generate halaman validasi/TTE dari Blade.
* Gabungkan file PDF upload staff + halaman validasi/TTE menjadi file_final.
* Simpan file_final.
* Simpan pimpinan_id = auth user id.
* Simpan approved_pimpinan_at = now().
* Status menjadi resmi.

PENTING untuk mode upload:

* Jangan stamping/overlay ke file upload.
* Jangan menempel TTE ke halaman pertama.
* Jangan mengubah layout PDF upload.
* Cukup append/tambahkan halaman validasi/TTE di akhir PDF.

==================================================
5. UPDATE METHOD revisiPimpinan
===============================

Pastikan revisiPimpinan bisa dipakai untuk metode form dan upload.

Aturan:

* Hanya role Pimpinan.
* Hanya status disetujui_koordinator.
* Simpan catatan_pimpinan atau catatan_revisi sesuai struktur project.
* Status menjadi revisi.
* Untuk mode upload, no_surat_resmi tetap dipertahankan.
* Untuk mode upload, file_surat_upload tetap dipertahankan.
* Jangan generate ulang nomor surat setelah revisi.

==================================================
6. BUAT/UPDATE SERVICE PDF
==========================

Buat atau update service:
app/Services/SuratKeluarPdfService.php

Service ini harus punya method:

1. generateFormPdf(SuratKeluar $surat)

* Untuk metode form.
* Gunakan Blade PDF surat keluar yang sudah ada.
* Jangan merusak flow PDF form lama.

2. generateUploadFinalPdf(SuratKeluar $surat)

* Untuk metode upload.
* Ambil file_surat_upload dari storage.
* Generate halaman validasi upload dari Blade.
* Merge file_surat_upload + halaman validasi.
* Simpan hasil final ke:
  storage/app/public/surat_keluar/final
* Return path file_final.

Pastikan:

* file upload harus PDF.
* Jika file tidak ditemukan, throw exception dengan pesan jelas.
* Jika merge gagal, jangan ubah status menjadi resmi.
* Gunakan try-catch dan transaction jika diperlukan.

==================================================
7. PACKAGE PDF
==============

Cek apakah project sudah memiliki package:

* barryvdh/laravel-dompdf
* setasign/fpdi
* setasign/fpdf
* simplesoftwareio/simple-qrcode atau QR package lain

Jika belum ada, jangan langsung memaksa install, tapi berikan daftar command yang perlu saya jalankan:
composer require barryvdh/laravel-dompdf
composer require setasign/fpdi setasign/fpdf
composer require simplesoftwareio/simple-qrcode

Jika project sudah punya package PDF/QR sendiri, gunakan yang sudah ada dan jangan duplikasi package tanpa perlu.

==================================================
8. BLADE VALIDASI UPLOAD
========================

Buat Blade:
resources/views/pdf/surat-keluar-validasi-upload.blade.php

Isi halaman validasi upload:

* Kop sederhana Dinas Pendidikan dan Kebudayaan Kabupaten Karawang
* Judul: LEMBAR VALIDASI ELEKTRONIK
* Nomor Surat: no_surat_resmi
* Perihal: perihal
* Tujuan: tujuan_surat
* Tanggal Surat: tanggal_surat
* Kode TTE: tte_code
* QR Code
* Disetujui oleh:
  KEPALA DINAS PENDIDIKAN DAN KEBUDAYAAN KABUPATEN KARAWANG
* Teks validasi singkat:
  "Dokumen ini telah disetujui dan ditandatangani secara elektronik melalui Sistem Informasi Manajemen Surat (SimSurat). Keaslian dokumen dapat diverifikasi dengan memindai QR Code."

Visual PDF tetap menampilkan:
KEPALA DINAS PENDIDIKAN DAN KEBUDAYAAN KABUPATEN KARAWANG

Walaupun user yang approve di sistem adalah Sekretaris, visual PDF tetap Kepala Dinas.
Database tetap menyimpan user asli di pimpinan_id.

==================================================
9. HAL YANG TIDAK BOLEH DILAKUKAN
=================================

Jangan:

* Mengubah fitur surat masuk.
* Membuat tabel nomor_surat_counters.
* Membuat model NomorSuratCounter.
* Menggunakan tabel bidangs.
* Menggunakan file_draft untuk mode upload baru.
* Stamping/overlay file upload.
* Generate ulang nomor upload saat Pimpinan approve.
* Menghapus no_surat_resmi ketika revisi.
* Mengubah layout PDF upload.

==================================================
OUTPUT YANG SAYA MAU
====================

Setelah selesai:

1. Jelaskan method controller yang diubah.
2. Jelaskan service PDF yang dibuat/diubah.
3. Jelaskan Blade validasi upload yang dibuat.
4. Jelaskan package composer yang perlu saya install jika ada.
5. Jangan buat React page dulu.
6. Tunggu instruksi tahap berikutnya.
