<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\SuratMasuk;

class ArsipController extends Controller
{
    public function store($id)
    {
        $surat = SuratMasuk::findOrFail($id);
        
        // Pastikan hanya bisa diarsip jika sudah selesai tindak lanjut
        if ($surat->status !== 'selesai') {
            return back()->withErrors(['error' => 'Surat harus diselesaikan tindak lanjutnya terlebih dahulu sebelum diarsip.']);
        }

        $surat->update([
            'status' => 'diarsipkan',
        ]);

        return back()->with(
            'success',
            'Surat berhasil dipindahkan ke riwayat arsip.'
        );
    }
}
