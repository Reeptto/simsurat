<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class UserSeeder extends Seeder
{
    public function run(): void
    {
        $users = [
            [
                'nip' => '20240781006001',
                'name' => 'Dalip',
                'email' => 'admin@example.com',
                'password' => Hash::make('password'),
                'bidang_id' => 1,
                'jabatan' => 'Administrator',
                'jabatan_asn' => 'Pranata Komputer',
                'role' => 'Super Admin',
                'profile_photo_path' => null,
            ],
            [
                'nip' => '089100000001',
                'name' => 'Wahid',
                'email' => 'wahid@gmail.com',
                'password' => Hash::make('password'),
                'bidang_id' => 4,
                'jabatan' => 'Kepala Bidang',
                'jabatan_asn' => null,
                'role' => 'Koordinator Bidang',
                'profile_photo_path' => null,
            ],
            [
                'nip' => '456100000001',
                'name' => 'Rusdianto',
                'email' => 'rusdi@gmail.com',
                'password' => Hash::make('password'),
                'bidang_id' => 4,
                'jabatan' => 'Kepala Bidang',
                'jabatan_asn' => null,
                'role' => 'Koordinator Bidang',
                'profile_photo_path' => null,
            ],
            [
                'nip' => '091100000001',
                'name' => 'Fuad',
                'email' => 'fuad@gmail.com',
                'password' => Hash::make('password'),
                'bidang_id' => 1,
                'jabatan' => 'Kepala Dinas',
                'jabatan_asn' => null,
                'role' => 'Pimpinan',
                'profile_photo_path' => null,
            ],
            [
                'nip' => '762100000001',
                'name' => 'Feri',
                'email' => 'feri@example.com',
                'password' => Hash::make('password'),
                'bidang_id' => 1,
                'jabatan' => 'Sekretaris',
                'jabatan_asn' => null,
                'role' => 'Pimpinan',
                'profile_photo_path' => null,
            ],
            [
                'nip' => '672100000001',
                'name' => 'Bujang',
                'email' => 'bjg@example.com',
                'password' => Hash::make('password'),
                'bidang_id' => 1,
                'jabatan' => 'Staff',
                'jabatan_asn' => 'Eselon IV',
                'role' => 'Admin',
                'profile_photo_path' => null,
            ],
            [
                'nip' => '098100000001',
                'name' => 'Nasir',
                'email' => 'nasir@gmail.com',
                'password' => Hash::make('password'),
                'bidang_id' => 4,
                'jabatan' => 'Staff',
                'jabatan_asn' => 'Pranata Komputer',
                'role' => 'Staff',
                'profile_photo_path' => null,
            ],
            [
                'nip' => '468100000001',
                'name' => 'Ujang Saepudin',
                'email' => 'ujg@gmail.com',
                'password' => Hash::make('password'),
                'bidang_id' => 4,
                'jabatan' => 'Kepala Bidang',
                'jabatan_asn' => null,
                'role' => 'Koordinator Bidang',
                'profile_photo_path' => null,
            ],

        ];

        foreach ($users as $user) {
            User::updateOrCreate(
                ['email' => $user['email']],
                $user
            );
        }
    }
}