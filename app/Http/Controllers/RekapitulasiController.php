<?php

namespace App\Http\Controllers;

use App\Models\SuratMasuk;
use App\Models\SuratKeluar;
use App\Models\Bidang;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Barryvdh\DomPDF\Facade\Pdf;
use Maatwebsite\Excel\Facades\Excel;
use App\Exports\SuratExport;

class RekapitulasiController extends Controller
{
    public function index(Request $request)
    {
        $tipe = $request->input('tipe_surat', 'masuk');
        $startDate = $request->input('start_date');
        $endDate = $request->input('end_date');
        $bidangId = $request->input('bidang_id');
        $user = auth()->user();
        $isAdmin = in_array($user->role, ['Admin', 'Super Admin']);

        $data = [];
        if ($startDate && $endDate) {
            if ($tipe === 'masuk') {
                $query = SuratMasuk::with(['pic.bidang'])
                    ->where('status', 'diarsipkan'); // Hanya yang sudah diarsip

                if (!$isAdmin) {
                    // Filter: Hanya surat yang PIC-nya berasal dari bidang user tersebut
                    $query->whereHas('pic', function($q) use ($user) {
                        $q->where('bidang_id', $user->bidang_id);
                    });
                } elseif ($bidangId) {
                    $query->whereHas('pic', function($q) use ($bidangId) {
                        $q->where('bidang_id', $bidangId);
                    });
                }

                $data = $query->whereBetween('tgl_pengirim', [$startDate, $endDate])
                    ->latest()
                    ->get();
            } else {
                $query = SuratKeluar::with(['bidang']);
                
                if (!$isAdmin) {
                    $query->where('bidang_id', $user->bidang_id);
                } elseif ($bidangId) {
                    $query->where('bidang_id', $bidangId);
                }
                
                $data = $query->whereBetween('created_at', [$startDate . ' 00:00:00', $endDate . ' 23:59:59'])
                    ->latest()
                    ->get();
            }
        }

        return Inertia::render('Rekapitulasi/Index', [
            'initialData' => $data,
            'filters' => [
                'tipe_surat' => $tipe,
                'start_date' => $startDate,
                'end_date' => $endDate,
                'bidang_id' => $bidangId,
            ],
            'bidangs' => $isAdmin ? Bidang::all() : []
        ]);
    }

    public function export(Request $request)
    {
        $request->validate([
            'tipe_surat' => 'required|in:masuk,keluar',
            'format' => 'required|in:pdf,excel',
            'start_date' => 'required|date',
            'end_date' => 'required|date|after_or_equal:start_date',
        ]);

        $user = auth()->user();
        $isAdmin = in_array($user->role, ['Admin', 'Super Admin']);
        $tipe = $request->tipe_surat;
        $format = $request->format;
        $startDate = $request->start_date;
        $endDate = $request->end_date;
        $bidangId = $request->bidang_id;

        if ($tipe === 'masuk') {
            $query = SuratMasuk::with(['pic.bidang'])
                ->where('status', 'diarsipkan'); // Hanya yang sudah diarsip
            
            if (!$isAdmin) {
                $query->whereHas('pic', function($q) use ($user) {
                    $q->where('bidang_id', $user->bidang_id);
                });
            } elseif ($bidangId) {
                $query->whereHas('pic', function($q) use ($bidangId) {
                    $q->where('bidang_id', $bidangId);
                });
            }
            
            $data = $query->whereBetween('tgl_pengirim', [$startDate, $endDate])
                ->latest()
                ->get();
            $title = "Rekapitulasi Surat Masuk";
        } else {
            $query = SuratKeluar::with(['bidang', 'pic', 'pimpinan']);

            if (!$isAdmin) {
                $query->where('bidang_id', $user->bidang_id);
            } elseif ($bidangId) {
                $query->where('bidang_id', $bidangId);
            }

            $data = $query->whereBetween('created_at', [$startDate . ' 00:00:00', $endDate . ' 23:59:59'])
                ->latest()
                ->get();
            $title = "Rekapitulasi Surat Keluar";
        }

        $namaBidang = 'Semua Bidang';
        if ($bidangId) {
            $b = Bidang::find($bidangId);
            $namaBidang = $b ? $b->nama_bidang : 'Semua Bidang';
        } elseif (!$isAdmin) {
            $namaBidang = $user->bidang->nama_bidang ?? 'Bidang Terkait';
        }

        if ($format === 'pdf') {
            $pdf = Pdf::loadView('pdf.rekapitulasi', [
                'data' => $data,
                'tipe' => $tipe,
                'title' => $title,
                'startDate' => $startDate,
                'endDate' => $endDate,
                'bidang' => $namaBidang
            ]);

            return $pdf->download('rekapitulasi-' . $tipe . '-' . now()->format('YmdHis') . '.pdf');
        } else {
            return Excel::download(new SuratExport($data, $tipe), 'rekapitulasi-' . $tipe . '-' . now()->format('YmdHis') . '.xlsx');
        }
    }
}
