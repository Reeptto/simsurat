<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use App\Models\User;
use App\Models\Bidang;

class AdminSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $bidang = Bidang::first();

        User::create([
            'nip' => '2020123124',
            'name' => 'Admin',
            'bidang_id' => $bidang ? $bidang->id : null,
            'email' => 'admin@example.com',
            'password' => bcrypt('password'),
            'jabatan' => 'Administrator Sistem',
            'role' => 'Admin',
        ]);
    }
}
