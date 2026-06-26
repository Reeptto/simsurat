<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use App\Models\User;

class Bidang extends Model
{
    protected $table = 'bidang';
    protected $fillable = [
        'nama_bidang',
        'kode_bidang',
    ];

    public function user()
    {
        return $this->hasMany(User::class);
    }
}
