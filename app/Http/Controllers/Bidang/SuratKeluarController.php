<?php

namespace App\Http\Controllers\Bidang;

use App\Http\Controllers\Controller;
use App\Models\Bidang;
use App\Models\KlasifikasiSurat;
use App\Models\SuratKeluar;
use App\Services\SuratKeluarPdfService;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Storage;
use Inertia\Inertia;

class SuratKeluarController extends Controller
{
    public function index(Request $request)
    {
        $user = auth()->user();
        $isAdmin = in_array($user->role, ['Admin', 'Super Admin']);
        $tab = $request->get('tab', 'aktif'); // aktif, arsip, batal

        $query = SuratKeluar::with([
            'creator',
            'bidang',
            'klasifikasiSurat',
            'pic',
            'pimpinan',
        ]);

        // Role-based visibility
        if ($user->role === 'Pimpinan') {
            $query->whereIn('status', ['disetujui_koordinator', 'resmi', 'diterbitkan', 'diarsipkan']);
        } elseif ($user->role === 'Koordinator Bidang') {
            $query->where('bidang_id', $user->bidang_id);
        } elseif ($user->role === 'Staff') {
            $query->where('creator_id', $user->id);
        } elseif (!$isAdmin) {
            $query->where('bidang_id', $user->bidang_id);
        }

        // Tab-based visibility
        if ($tab === 'arsip') {
            $query->where('status', 'diarsipkan');
        } elseif ($tab === 'batal') {
            $query->where('status', 'batal');
        } else {
            $query->whereNotIn('status', ['diarsipkan', 'batal']);
        }

        // Filters
        if ($request->filled('start_date')) {
            $query->whereDate('created_at', '>=', $request->start_date);
        }
        if ($request->filled('end_date')) {
            $query->whereDate('created_at', '<=', $request->end_date);
        }

        $suratKeluar = $query->latest()->get();

        return Inertia::render('Bidang/SuratKeluar/Index', [
            'suratKeluar' => $suratKeluar,
            'filters' => $request->only(['start_date', 'end_date', 'tab']),
        ]);
    }

    // --- Baru untuk Upload Surat ---
    public function createUpload()
    {
        $klasifikasiSurat = KlasifikasiSurat::where('is_active', true)->orderBy('kode')->get();
        $bidang = null;
        
        if (in_array(auth()->user()->role, ['Admin', 'Super Admin'])) {
            $bidang = Bidang::all();
        }

        return Inertia::render('Bidang/SuratKeluar/CreateUpload', [
            'klasifikasiSurat' => $klasifikasiSurat,
            'bidangList' => $bidang,
        ]);
    }

    public function reserveUploadNumber(Request $request, \App\Services\NomorSuratService $nomorSuratService)
    {
        $rules = [
            'klasifikasi_surat_id' => 'required|exists:klasifikasi_surat,id',
            'tujuan_surat' => 'required|string',
            'perihal' => 'required|string',
            'tanggal_surat' => 'nullable|date',
            'sifat_surat' => 'nullable|string',
            'asal_surat_kode' => 'required|string',
            'asal_surat_tipe' => 'required|string|in:bidang,dinas',
        ];
        if (in_array(auth()->user()->role, ['Admin', 'Super Admin'])) {
            $rules['bidang_id'] = 'required|exists:bidang,id';
        }
        $request->validate($rules);

        $bidangId = auth()->user()->bidang_id;
        if (in_array(auth()->user()->role, ['Admin', 'Super Admin'])) {
            $bidangId = $request->bidang_id;
        }

        // Ambil data bidang pembuat surat
        $bidang = Bidang::findOrFail($bidangId);

        // Validasi kesesuaian asal_surat_kode
        if ($request->asal_surat_tipe === 'bidang') {
            if ($request->asal_surat_kode !== $bidang->kode_bidang) {
                return back()->withErrors(['asal_surat_kode' => 'Asal surat kode harus sesuai dengan kode bidang pembuat surat.']);
            }
            $asalSuratNama = $bidang->nama_bidang;
        } else {
            if ($request->asal_surat_kode !== 'Disdikbud') {
                return back()->withErrors(['asal_surat_kode' => 'Asal surat kode untuk tipe dinas harus Disdikbud.']);
            }
            $asalSuratNama = 'Dinas Pendidikan dan Kebudayaan';
        }

        $surat = SuratKeluar::create([
            'metode_pembuatan' => 'upload',
            'status' => 'draft',
            'creator_id' => auth()->id(),
            'nomor_reserved_by' => auth()->id(),
            'nomor_reserved_at' => now(),
            'tahun_nomor' => date('Y'),
            'klasifikasi_surat_id' => $request->klasifikasi_surat_id,
            'bidang_id' => $bidangId,
            'tujuan_surat' => $request->tujuan_surat,
            'perihal' => $request->perihal,
            'tanggal_surat' => $request->tanggal_surat,
            'sifat_surat' => $request->sifat_surat,
            'asal_surat_kode' => $request->asal_surat_kode,
            'asal_surat_nama' => $asalSuratNama,
            'asal_surat_tipe' => $request->asal_surat_tipe,
        ]);

        try {
            $nomorSuratService->assignNomorSurat($surat);
        } catch (\Exception $e) {
            $surat->delete();
            throw $e;
        }

        return redirect()->route('surat-keluar-bidang.upload.edit', $surat->id)
            ->with('success', 'Nomor surat berhasil dibuat: ' . $surat->no_surat_resmi);
    }

    public function editUpload($id)
    {
        $surat = SuratKeluar::findOrFail($id);
        if ($surat->metode_pembuatan !== 'upload') abort(404);
        
        $user = auth()->user();
        if (!in_array($user->role, ['Admin', 'Super Admin']) && $surat->creator_id !== $user->id) {
            abort(403);
        }

        return Inertia::render('Bidang/SuratKeluar/EditUpload', [
            'surat' => $surat,
        ]);
    }

    public function updateUpload(Request $request, $id)
    {
        $surat = SuratKeluar::findOrFail($id);
        if ($surat->metode_pembuatan !== 'upload') abort(404);
        if (!in_array($surat->status, ['draft', 'revisi'])) {
            return back()->withErrors(['error' => 'Surat tidak dapat diupdate.']);
        }
        
        $user = auth()->user();
        if (!in_array($user->role, ['Admin', 'Super Admin']) && $surat->creator_id !== $user->id) {
            abort(403);
        }

        $request->validate([
            'file_surat' => 'required|file|mimes:pdf|max:10240',
        ]);

        $path = $request->file('file_surat')->store('surat_keluar/upload', 'public');
        
        $surat->update([
            'file_surat_upload' => $path,
            'file_upload_original_name' => $request->file('file_surat')->getClientOriginalName(),
            // Status tetap draft atau jika revisi tetap revisi, agar bisa diajukan
        ]);

        return redirect()->route('surat-keluar-bidang.index')->with('success', 'File surat berhasil diupload.');
    }

    public function batal($id)
    {
        $surat = SuratKeluar::findOrFail($id);
        
        $surat->update([
            'status' => 'batal',
            'dibatalkan_at' => now(),
        ]);

        return back()->with('success', 'Surat berhasil dibatalkan.');
    }
    // --- Akhir Upload Surat ---




    public function show($id)
    {
        $surat = SuratKeluar::with(['creator', 'bidang', 'klasifikasiSurat', 'pic', 'pimpinan'])->findOrFail($id);
        
        $user = auth()->user();
        if ($user->role === 'Staff' && $surat->creator_id !== $user->id) {
            abort(403);
        }
        if ($user->role === 'Koordinator Bidang' && $surat->bidang_id !== $user->bidang_id) {
            abort(403);
        }

        return Inertia::render('Bidang/SuratKeluar/Show', [
            'surat' => $surat,
        ]);
    }

    public function ajukan($id)
    {
        $surat = SuratKeluar::findOrFail($id);

        if ($surat->creator_id !== auth()->id() && !in_array(auth()->user()->role, ['Admin', 'Super Admin'])) {
            abort(403);
        }

        if (!in_array($surat->status, ['draft', 'revisi'])) {
            return back()->withErrors(['error' => 'Hanya surat berstatus draft atau revisi yang dapat diajukan.']);
        }

        if ($surat->metode_pembuatan === 'upload') {
            if (empty($surat->no_surat_resmi)) {
                return back()->withErrors(['error' => 'Nomor surat belum di-reserve.']);
            }
            if (empty($surat->file_surat_upload)) {
                return back()->withErrors(['error' => 'File surat wajib diupload sebelum diajukan.']);
            }
            if (empty($surat->stamp_positions) || $surat->stamp_mode !== 'manual') {
                return back()->withErrors(['error' => 'Atur posisi TTE terlebih dahulu.']);
            }
        }

        $surat->update(['status' => 'diajukan']);

        return redirect()->route('surat-keluar-bidang.index')->with('success', 'surat telah diajukan');
    }

    public function setujuiKoordinator(Request $request, $id)
    {
        if (auth()->user()->role !== 'Koordinator Bidang') {
            abort(403);
        }

        $surat = SuratKeluar::findOrFail($id);

        if ($surat->bidang_id !== auth()->user()->bidang_id) {
            abort(403);
        }

        if ($surat->status !== 'diajukan') {
            return back()->withErrors(['error' => 'Hanya surat berstatus diajukan yang dapat disetujui koordinator.']);
        }

        $surat->update([
            'status' => 'disetujui_koordinator',
            'pic_user_id' => auth()->id(),
            'approved_koordinator_at' => now(),
            'catatan_koordinator' => $request->catatan_koordinator,
        ]);

        return back()->with('success', 'Surat disetujui koordinator.');
    }

    public function revisiKoordinator(Request $request, $id)
    {
        if (auth()->user()->role !== 'Koordinator Bidang') {
            abort(403);
        }

        $request->validate([
            'catatan_revisi' => 'required|string',
        ]);

        $surat = SuratKeluar::findOrFail($id);

        if ($surat->bidang_id !== auth()->user()->bidang_id) {
            abort(403);
        }

        if ($surat->status !== 'diajukan') {
            return back()->withErrors(['error' => 'Hanya surat berstatus diajukan yang dapat direvisi.']);
        }

        $surat->update([
            'status' => 'revisi',
            'catatan_revisi' => $request->catatan_revisi,
            'catatan_koordinator' => $request->catatan_revisi,
        ]);

        return back()->with('success', 'Surat dikembalikan untuk revisi.');
    }

    public function setujuiDanTTE(Request $request, $id, \App\Services\SuratKeluarPdfService $pdfService, \App\Services\NomorSuratService $nomorSuratService)
    {
        \Illuminate\Support\Facades\Log::info('Method setujuiDanTTE dipanggil untuk surat ID: ' . $id);
        
        if (auth()->user()->role !== 'Pimpinan') {
            \Illuminate\Support\Facades\Log::warning('User bukan pimpinan, ID: ' . auth()->id());
            abort(403);
        }

        $surat = SuratKeluar::with(['bidang', 'klasifikasiSurat'])->findOrFail($id);
        \Illuminate\Support\Facades\Log::info('Status surat saat ini: ' . $surat->status);

        if ($surat->status !== 'disetujui_koordinator') {
            \Illuminate\Support\Facades\Log::warning('Status bukan disetujui_koordinator');
            return back()->withErrors(['error' => 'Surat harus disetujui koordinator terlebih dahulu.']);
        }

        if (empty($surat->no_surat_resmi)) {
            return back()->withErrors(['error' => 'Nomor surat resmi kosong. Mode upload harus sudah me-reserve nomor.']);
        }
        if (empty($surat->file_surat_upload)) {
            return back()->withErrors(['error' => 'File surat upload tidak ditemukan.']);
        }
        if (empty($surat->stamp_positions)) {
            return back()->withErrors(['error' => 'Posisi TTE belum diatur. Silakan atur posisi terlebih dahulu sebelum diajukan/disetujui.']);
        }

        try {
            DB::transaction(function () use ($surat, $pdfService, $request) {
                \Illuminate\Support\Facades\Log::info('Memulai transaksi TTE');
                // Generate TTE Code jika belum ada
                $tteCode = $surat->tte_code ?: 'TTE-SIMSURAT-' . now()->format('Ymd') . '-' . strtoupper(bin2hex(random_bytes(4)));
                $surat->tte_code = $tteCode; // Assign sementara ke object untuk dipakai service

                $surat->pimpinan_id = auth()->id();
                $surat->load('pimpinan');
                $finalPath = $pdfService->generateUploadFinalPdf($surat);

                $surat->update([
                    'no_urut' => $surat->no_urut,
                    'no_surat_resmi' => $surat->no_surat_resmi,
                    'tte_code' => $tteCode,
                    'pimpinan_id' => auth()->id(),
                    'approved_pimpinan_at' => now(),
                    'catatan_pimpinan' => $request->catatan_pimpinan,
                    'status' => 'resmi',
                    'file_final' => $finalPath,
                ]);
                \Illuminate\Support\Facades\Log::info('Transaksi TTE selesai');
            });

            return back()->with('success', 'Surat disetujui dan TTE berhasil diterbitkan.');
        } catch (\Exception $e) {
            \Illuminate\Support\Facades\Log::error('Error pada setujuiDanTTE: ' . $e->getMessage());
            return back()->withErrors(['error' => 'Gagal memproses PDF: ' . $e->getMessage()]);
        }
    }

    public function stampLayout($id)
    {
        $surat = SuratKeluar::with(['bidang', 'klasifikasiSurat'])->findOrFail($id);

        if ($surat->creator_id !== auth()->id() && !in_array(auth()->user()->role, ['Admin', 'Super Admin'])) {
            abort(403);
        }

        return Inertia::render('Bidang/SuratKeluar/StampLayout', [
            'surat' => $surat
        ]);
    }

    public function updateStampLayout(Request $request, $id)
    {
        $surat = SuratKeluar::findOrFail($id);

        if ($surat->creator_id !== auth()->id() && !in_array(auth()->user()->role, ['Admin', 'Super Admin'])) {
            abort(403);
        }

        $request->validate([
            'stamp_positions' => 'required|array',
            'stamp_positions.tte' => 'required|array',
            'stamp_positions.tte.page' => 'required|integer',
            'stamp_positions.tte.x_percent' => 'required|numeric',
            'stamp_positions.tte.y_percent' => 'required|numeric',
            'stamp_positions.tte.width_percent' => 'required|numeric',
            'stamp_positions.tte.height_percent' => 'required|numeric',
        ]);

        $surat->update([
            'stamp_mode' => 'manual',
            'stamp_positions' => $request->stamp_positions
        ]);

        return redirect()->route('surat-keluar-bidang.upload.edit', $surat->id)
            ->with('success', 'Posisi stamp berhasil disimpan.');
    }

    public function revisiPimpinan(Request $request, $id)
    {
        if (auth()->user()->role !== 'Pimpinan') {
            abort(403);
        }

        $request->validate([
            'catatan_revisi' => 'required|string',
        ]);

        $surat = SuratKeluar::findOrFail($id);

        if ($surat->status !== 'disetujui_koordinator') {
            return back()->withErrors(['error' => 'Hanya surat berstatus disetujui koordinator yang dapat direvisi pimpinan.']);
        }

        $surat->update([
            'status' => 'revisi',
            'catatan_revisi' => $request->catatan_revisi,
            'catatan_pimpinan' => $request->catatan_revisi,
        ]);

        return back()->with('success', 'Surat dikembalikan untuk revisi.');
    }

    public function arsipkan($id)
    {
        $surat = SuratKeluar::findOrFail($id);

        if ($surat->status !== 'resmi') {
            return back()->withErrors(['error' => 'Hanya surat resmi yang dapat diarsipkan.']);
        }

        $surat->update(['status' => 'diarsipkan']);

        return back()->with('success', 'Surat berhasil diarsipkan.');
    }

    public function downloadFinal($id)
    {
        $surat = SuratKeluar::findOrFail($id);

        if (!in_array($surat->status, ['resmi', 'diterbitkan', 'diarsipkan'])) {
            abort(403, 'Surat belum resmi.');
        }

        if (!$surat->file_final || !Storage::disk('public')->exists($surat->file_final)) {
            abort(404, 'File final tidak ditemukan.');
        }

        return Storage::disk('public')->download($surat->file_final);
    }

    public function destroy($id)
    {
        $surat = SuratKeluar::findOrFail($id);

        $user = auth()->user();
        $isAdmin = in_array($user->role, ['Admin', 'Super Admin']);

        if (!$isAdmin && $surat->creator_id !== $user->id) {
            abort(403);
        }

        if (!in_array($surat->status, ['draft', 'revisi']) && !$isAdmin) {
            return back()->withErrors(['error' => 'Surat yang sudah diproses tidak dapat dihapus.']);
        }

        if ($surat->file_final) {
            Storage::disk('public')->delete($surat->file_final);
        }

        $surat->delete();

        return back()->with('success', 'Surat keluar berhasil dihapus.');
    }
}
