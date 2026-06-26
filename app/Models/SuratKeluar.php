<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class SuratKeluar extends Model
{
    protected $table = 'surat_keluar';

    protected $fillable = [
        'creator_id',
        'bidang_id',
        'asal_surat',
        'klasifikasi_surat_id',
        'no_urut',
        'pic_user_id',
        'pimpinan_id',
        'tujuan_surat',
        'alamat_tujuan',
        'perihal',
        'tanggal_surat',
        'nomor_lampiran',
        'sifat_surat',
        'salam_pembuka',
        'isi_surat',
        'salam_penutup',
        'tembusan',
        'metadata_surat',
        'file_final',
        'tte_code',
        'no_surat_resmi',
        'catatan_koordinator',
        'catatan_pimpinan',
        'catatan_revisi',
        'approved_koordinator_at',
        'approved_pimpinan_at',
        'status',
        'metode_pembuatan',
        'tahun_nomor',
        'file_surat_upload',
        'file_upload_original_name',
        'nomor_reserved_at',
        'nomor_reserved_by',
        'dibatalkan_at',
        'alasan_batal',
    ];

    protected $casts = [
        'tanggal_surat' => 'date',
        'approved_koordinator_at' => 'datetime',
        'approved_pimpinan_at' => 'datetime',
        'metadata_surat' => 'array',
        'nomor_reserved_at' => 'datetime',
        'dibatalkan_at' => 'datetime',
    ];

    public function creator(): BelongsTo
    {
        return $this->belongsTo(User::class, 'creator_id');
    }

    public function bidang(): BelongsTo
    {
        return $this->belongsTo(Bidang::class, 'bidang_id');
    }

    public function klasifikasiSurat(): BelongsTo
    {
        return $this->belongsTo(KlasifikasiSurat::class, 'klasifikasi_surat_id');
    }

    public function pic(): BelongsTo
    {
        return $this->belongsTo(User::class, 'pic_user_id');
    }

    public function pimpinan(): BelongsTo
    {
        return $this->belongsTo(User::class, 'pimpinan_id');
    }
}
