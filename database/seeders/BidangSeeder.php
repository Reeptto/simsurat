<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use App\Models\Bidang;

class BidangSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        Bidang::create([
            'nama_bidang' => 'Umum Kepegawaian',
            'kode_bidang' => 'UMPEG-001',
        ]);

        Bidang::create([
            'nama_bidang' => 'Keuangan',
            'kode_bidang' => 'KU-002',
        ]);

        Bidang::create([
            'nama_bidang' => 'Program Dan Pelaporan',
            'kode_bidang' => 'PRPL-003',
        ]);

        Bidang::create([
            'nama_bidang' => 'Pendidikan Dasar',
            'kode_bidang' => 'PENDAS-004',
        ]);
    }
}
