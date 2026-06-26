<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class TindakLanjut extends Model
{
    protected $table = 'tindak_lanjut';
    protected $fillable = [
        'surat_masuk_id',
        'executor_id',
        'laporan_hasil',
        'file_lampiran',
        'tgl_selesai',
    ];

    public function suratMasuk()
    {
        return $this->belongsTo(
            SuratMasuk::class
        );
    }

    public function executor()
    {
        return $this->belongsTo(
            User::class,
            'executor_id'
        );
    }
}
