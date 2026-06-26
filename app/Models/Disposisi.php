<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Disposisi extends Model
{
    protected $table = 'disposisi';
    protected $fillable = [
        'surat_masuk_id',
        'from_user_id',
        'to_user_id',
        'pic_user_id',
        'bidang_id',
        'catatan_arahan',
        'tgl_disposisi',
        'is_read',
    ];

    public function suratMasuk()
    {
        return $this->belongsTo(SuratMasuk::class);
    }

    public function fromUser()
    {
        return $this->belongsTo(User::class, 'from_user_id');
    }

    public function toUser()
    {
        return $this->belongsTo(User::class, 'to_user_id');
    }

    public function bidang()
    {
        return $this->belongsTo(Bidang::class);
    }

    public function pic()
    {
        return $this->belongsTo(User::class, 'pic_user_id');
    }   
}
