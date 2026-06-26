<?php

namespace App\Http\Controllers;

use App\Models\TindakLanjut;
use App\Models\SuratMasuk;
use Illuminate\Http\Request;

class TindakLanjutController extends Controller
{
    public function store(Request $request)
    {
        $request->validate([
            'surat_masuk_id' => 'required',
            'laporan_hasil' => 'required',
            'file_lampiran' => 'nullable|file|mimes:pdf,jpg,jpeg,png|max:2048',
        ]);

        $file = null;

        if ($request->hasFile('file_lampiran')) {

            $file = $request
                ->file('file_lampiran')
                ->store(
                    'tindak_lanjut',
                    'public'
                );
        }

        TindakLanjut::create([
            'surat_masuk_id' => $request->surat_masuk_id,
            'executor_id' => auth()->id(),
            'laporan_hasil' => $request->laporan_hasil,
            'file_lampiran' => $file,
            'tgl_selesai' => now(),
        ]);

        SuratMasuk::where(
            'id',
            $request->surat_masuk_id
        )->update([
            'status' => 'selesai',
        ]);

        return back()->with(
            'success',
            'Laporan tindak lanjut berhasil disimpan.'
        );
    }
}