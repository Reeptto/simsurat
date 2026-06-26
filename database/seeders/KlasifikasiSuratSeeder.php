<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;

class KlasifikasiSuratSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $data = [
            ['kode' => '400.1', 'nama_klasifikasi' => 'Pendidikan', 'keterangan' => 'Urusan Pendidikan'],
            ['kode' => '400.10', 'nama_klasifikasi' => 'Hubungan Masyarakat', 'keterangan' => 'Urusan Hubungan Masyarakat'],
            ['kode' => '000.6.3', 'nama_klasifikasi' => 'Pengelolaan Arsip Dinamis', 'keterangan' => 'Urusan Pengelolaan Arsip Dinamis'],
            ['kode' => '000.2.5', 'nama_klasifikasi' => 'Rapat Pimpinan', 'keterangan' => 'Urusan Rapat Pimpinan'],
            ['kode' => '800', 'nama_klasifikasi' => 'Kepegawaian', 'keterangan' => 'Urusan Kepegawaian'],
            ['kode' => '800.1.11.1', 'nama_klasifikasi' => 'Administrasi Kepegawaian', 'keterangan' => 'Urusan Administrasi Kepegawaian'],
            ['kode' => '900', 'nama_klasifikasi' => 'Keuangan', 'keterangan' => 'Urusan Keuangan'],
        ];

        foreach ($data as $item) {
            DB::table('klasifikasi_surat')->updateOrInsert(
                ['kode' => $item['kode']],
                [
                    'nama_klasifikasi' => $item['nama_klasifikasi'],
                    'keterangan' => $item['keterangan'],
                    'is_active' => true,
                    'created_at' => now(),
                    'updated_at' => now(),
                ]
            );
        }
    }
}
