<?php

namespace Database\Seeders;

use App\Models\Admin;
use App\Models\Kategori;
use App\Models\Siswa;
use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    public function run(): void
    {
        Admin::query()->updateOrCreate([
            'username' => 'admin',
        ], [
            'password' => 'admin123',
        ]);

        foreach (['Ruang Kelas', 'Toilet', 'Laboratorium', 'Perpustakaan', 'Lapangan', 'Kantin', 'Koridor/Tangga', 'Lainnya'] as $kategori) {
            Kategori::query()->updateOrCreate([
                'ket_kategori' => $kategori,
            ]);
        }

        Siswa::query()->updateOrCreate([
            'nis' => '1234567890',
        ], [
            'nama' => 'Siswa Test',
            'kelas' => 'XII RPL 1',
            'password' => 'siswa123',
        ]);
    }
}
