<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Disposisi;
use App\Models\SuratMasuk;
use App\Models\User;


class DisposisiController extends Controller
{
    public function store(Request $request)
    {
        $request->validate([
            'surat_masuk_id' => 'required',
            'bidang_id' => 'required',
            'catatan_arahan' => 'required',
        ]);

        $users = User::where(
                'bidang_id',
                $request->bidang_id
            )
            ->whereIn('role', [
                'Koordinator Bidang',
                'Staff',
            ])
            ->get();

        // VALIDASI USER KOSONG
        if ($users->isEmpty()) {

            return back()->withErrors([
                'bidang_id' =>
                    'Bidang ini belum memiliki user.'
            ]);
        }

        foreach ($users as $user) {

            Disposisi::create([
                'surat_masuk_id' => $request->surat_masuk_id,
                'from_user_id' => auth()->id(),
                'to_user_id' => $user->id,
                'bidang_id' => $request->bidang_id,
                'catatan_arahan' => $request->catatan_arahan,
                'tgl_disposisi' => now(),
            ]);
        }

        SuratMasuk::where(
            'id',
            $request->surat_masuk_id
        )->update([
            'status' => 'didisposisi',
            'pic_user_id' => null,
            'current_handler_id' => null,
        ]);

        return back()->with(
            'success',
            'Disposisi berhasil dikirim.'
        );
    }

    public function setPic(Request $request, $id)
    {
        $request->validate([
            'pic_user_id' => 'required|exists:users,id',
        ]);

        $surat = SuratMasuk::findOrFail($id);

        $surat->update([
            'pic_user_id' => $request->pic_user_id,
            'current_handler_id' => $request->pic_user_id,
            'status' => 'diproses',
        ]);

        return back()->with(
            'success',
            'PIC berhasil ditentukan'
        );
    }

    
}
