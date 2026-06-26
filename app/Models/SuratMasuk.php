<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class SuratMasuk extends Model
{
    protected $table = 'surat_masuk';
    protected $fillable = [
        'pic_user_id',
        'current_handler_id',
        'nama_pengirim',
        'asal_pengirim',
        'tgl_pengirim',
        'no_surat',
        'perihal',
        'file_surat',
        'status',
    ];

    public function currentHandler()
    {
        return $this->belongsTo(User::class, 'current_handler_id');
    }

    public function disposisi()
    {
        return $this->hasMany(Disposisi::class);
    }

    public function tindakLanjut()
    {
        return $this->hasOne(
            TindakLanjut::class
        );
    }

    public function pic()
    {
        return $this->belongsTo(
            User::class,
            'pic_user_id'
        );
    }
}
