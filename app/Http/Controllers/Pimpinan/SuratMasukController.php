<?php

namespace App\Http\Controllers\Pimpinan;

use Inertia\Inertia;
use App\Models\SuratMasuk;
use App\Models\Bidang;
use App\Http\Controllers\Controller;
use Illuminate\Http\Request;

class SuratMasukController extends Controller
{
    public function index(Request $request)
    {
        $tab = $request->get('tab', 'aktif'); // aktif, arsip
        $query = SuratMasuk::query();

        // Tab-based visibility for Pimpinan
        if ($tab === 'arsip') {
            $query->where('status', 'diarsipkan');
        } else {
            // Pimpinan usually sees 'baru' and 'didisposisi' (active flow)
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
        $bidangs = Bidang::all();

        return Inertia::render(
            'Pimpinan/SuratMasuk/Index',
            [
                'surats' => $surats,
                'bidangs' => $bidangs,
                'filters' => $request->only(['start_date', 'end_date', 'tab']),
            ]
        );
    }
}
