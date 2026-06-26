<?php

namespace App\Http\Controllers\Bidang;

use App\Http\Controllers\Controller;
use App\Models\Disposisi;
use App\Models\SuratMasuk;
use App\Models\User;
use Illuminate\Http\Request;
use Inertia\Inertia;

class SuratMasukController extends Controller
{
    public function index(Request $request)
    {
        $user = auth()->user();
        $tab = $request->get('tab', 'aktif'); // aktif, arsip

        // Query unik SuratMasuk yang didisposisikan ke bidang user
        $query = SuratMasuk::with([
            'pic',
            'tindakLanjut',
            'disposisi' => function($q) use ($user) {
                $q->where('bidang_id', $user->bidang_id)->latest();
            }
        ])
        ->whereHas('disposisi', function ($q) use ($user) {
            $q->where('bidang_id', $user->bidang_id);
        });

        // Tab-based visibility
        if ($tab === 'arsip') {
            $query->where('status', 'diarsipkan');
        } else {
            // Surat Masuk Aktif: baru, didisposisi, diproses, selesai (belum diarsip)
            $query->where('status', '!=', 'diarsipkan');
        }

        // Filters
        if ($request->filled('start_date')) {
            $query->whereDate('tgl_pengirim', '>=', $request->start_date);
        }
        if ($request->filled('end_date')) {
            $query->whereDate('tgl_pengirim', '<=', $request->end_date);
        }

        $surats = $query->latest()->get();

        $kasi = User::where('bidang_id', $user->bidang_id)
            ->where('jabatan', 'like', 'Kepala Seksi%')
            ->select('id', 'name', 'jabatan')
            ->get();

        return Inertia::render(
            'Bidang/SuratMasuk/Index',
            [
                'surats' => $surats,
                'kasi' => $kasi,
                'filters' => $request->only(['start_date', 'end_date', 'tab']),
            ]
        );
    }
}
