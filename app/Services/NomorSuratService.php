<?php

namespace App\Services;

use App\Models\SuratKeluar;
use Illuminate\Support\Facades\DB;
use Exception;

class NomorSuratService
{
    /**
     * Menugaskan nomor surat keluar.
     *
     * @param SuratKeluar $surat
     * @return SuratKeluar
     * @throws Exception
     */
    public function assignNomorSurat(SuratKeluar $surat): SuratKeluar
    {
        // 1. Jika surat sudah punya no_surat_resmi dan no_urut, jangan generate ulang.
        if ($surat->no_surat_resmi && $surat->no_urut) {
            return $surat;
        }

        // 2. Jika tahun_nomor belum ada, isi dengan tahun saat ini.
        if (!$surat->tahun_nomor) {
            $surat->tahun_nomor = date('Y');
        }

        // 3. Pastikan surat punya klasifikasi_surat_id.
        if (!$surat->klasifikasi_surat_id) {
            throw new Exception("Klasifikasi surat harus diisi untuk generate nomor.");
        }

        // 4. Ambil asal_surat_kode, fallback ke kode_bidang jika kosong
        $asalSuratKode = $surat->asal_surat_kode;
        if (!$asalSuratKode) {
            $surat->load('bidang');
            $asalSuratKode = $surat->bidang ? $surat->bidang->kode_bidang : null;
        }

        if (!$asalSuratKode) {
            throw new Exception("Asal surat kode atau Bidang harus diisi untuk generate nomor.");
        }

        $maxRetries = 3;
        $attempt = 0;

        while ($attempt < $maxRetries) {
            try {
                return DB::transaction(function () use ($surat, $asalSuratKode) {
                    // 4 & 5. Load relasi untuk ambil kode
                    $surat->load(['klasifikasiSurat', 'bidang']);

                    // 8. Gunakan lockForUpdate() saat mengambil data terakhir.
                    // 9. Query nomor terakhir harus tetap menghitung semua status, termasuk batal.
                    $lastSurat = SuratKeluar::where('tahun_nomor', $surat->tahun_nomor)
                        ->where('klasifikasi_surat_id', $surat->klasifikasi_surat_id)
                        ->where(function ($q) use ($asalSuratKode, $surat) {
                            $q->where('asal_surat_kode', $asalSuratKode);
                            if ($surat->bidang && $asalSuratKode === $surat->bidang->kode_bidang) {
                                $q->orWhere(function ($sq) use ($surat) {
                                    $sq->whereNull('asal_surat_kode')
                                       ->where('bidang_id', $surat->bidang_id);
                                });
                            }
                        })
                        ->lockForUpdate()
                        ->orderBy('no_urut', 'desc')
                        ->first();

                    $nextNoUrut = $lastSurat ? ($lastSurat->no_urut + 1) : 1;

                    // 6. Generate no_surat_resmi
                    $kodeKlasifikasi = $surat->klasifikasiSurat->kode;
                    $noUrutFormatted = str_pad($nextNoUrut, 3, '0', STR_PAD_LEFT);

                    $noSuratResmi = "{$kodeKlasifikasi}/{$noUrutFormatted}/{$asalSuratKode}";

                    // 10. Simpan
                    $surat->no_urut = $nextNoUrut;
                    $surat->no_surat_resmi = $noSuratResmi;
                    $surat->asal_surat_kode = $asalSuratKode;
                    $surat->save();

                    return $surat;
                });
            } catch (\Illuminate\Database\QueryException $e) {
                // 11. Tangani duplicate entry
                if ($e->errorInfo[0] == '23000') {
                    $attempt++;
                    continue;
                }
                throw $e;
            }
        }

        // 12. Jika tetap gagal
        throw new Exception("Gagal membuat nomor surat karena terjadi konflik penomoran. Silakan coba lagi.");
    }
}
