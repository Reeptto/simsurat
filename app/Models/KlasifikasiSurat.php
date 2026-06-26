<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;

class KlasifikasiSurat extends Model
{
    protected $table = 'klasifikasi_surat';

    protected $fillable = [
        'kode',
        'nama_klasifikasi',
        'keterangan',
        'is_active',
    ];

    public function suratKeluar(): HasMany
    {
        return $this->hasMany(SuratKeluar::class, 'klasifikasi_surat_id');
    }
}
