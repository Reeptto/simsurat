<?php

namespace App\Http\Controllers\Bidang;

use App\Http\Controllers\Controller;
use App\Models\Bidang;
use App\Models\KlasifikasiSurat;
use App\Models\SuratKeluar;
use App\Services\SuratPdfService;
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
        ];
        if (in_array(auth()->user()->role, ['Admin', 'Super Admin'])) {
            $rules['bidang_id'] = 'required|exists:bidang,id';
        }
        $request->validate($rules);

        $bidangId = auth()->user()->bidang_id;
        if (in_array(auth()->user()->role, ['Admin', 'Super Admin'])) {
            $bidangId = $request->bidang_id;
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


    public function create()
    {
        // Only Staff can create
        if (auth()->user()->role !== 'Staff' && !in_array(auth()->user()->role, ['Admin', 'Super Admin'])) {
            abort(403, 'Hanya Staff yang dapat membuat surat baru.');
        }

        $klasifikasiSurat = KlasifikasiSurat::where('is_active', true)->orderBy('kode')->get();
        $bidang = null;
        
        if (in_array(auth()->user()->role, ['Admin', 'Super Admin'])) {
            $bidang = Bidang::all();
        }

        return Inertia::render('Bidang/SuratKeluar/Create', [
            'klasifikasiSurat' => $klasifikasiSurat,
            'bidangList' => $bidang,
        ]);
    }

    public function store(Request $request)
    {
        $request->validate([
            'klasifikasi_surat_id' => 'required|exists:klasifikasi_surat,id',
            'bidang_id' => 'nullable|exists:bidang,id',
            'asal_surat' => 'required|string',
            'tujuan_surat' => 'required|string|max:255',
            'alamat_tujuan' => 'nullable|string',
            'perihal' => 'required|string|max:255',
            'tanggal_surat' => 'nullable|date',
            'sifat_surat' => 'nullable|string',
            'nomor_lampiran' => 'nullable|string',
            'salam_pembuka' => 'nullable|string',
            'isi_surat' => 'required|string',
            'salam_penutup' => 'nullable|string',
            'tembusan' => 'nullable|string',
        ]);

        $user = auth()->user();
        $bidangId = $user->bidang_id;

        if (in_array($user->role, ['Admin', 'Super Admin']) && $request->bidang_id) {
            $bidangId = $request->bidang_id;
        }

        SuratKeluar::create([
            'creator_id' => $user->id,
            'bidang_id' => $bidangId,
            'asal_surat' => $request->asal_surat,
            'klasifikasi_surat_id' => $request->klasifikasi_surat_id,
            'tujuan_surat' => $request->tujuan_surat,
            'alamat_tujuan' => $request->alamat_tujuan,
            'perihal' => $request->perihal,
            'tanggal_surat' => $request->tanggal_surat,
            'sifat_surat' => $request->sifat_surat,
            'nomor_lampiran' => $request->nomor_lampiran,
            'salam_pembuka' => $request->salam_pembuka ?? 'Assalamualaikum Wr. Wb,',
            'isi_surat' => $request->isi_surat,
            'salam_penutup' => $request->salam_penutup ?? 'Demikian surat ini disampaikan, atas perhatian dan kerja samanya kami ucapkan terima kasih.',
            'tembusan' => $request->tembusan,
            'status' => 'draft',
        ]);

        return redirect()->route('surat-keluar-bidang.index')->with('success', 'Draft surat keluar berhasil dibuat.');
    }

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

    public function edit($id)
    {
        $surat = SuratKeluar::findOrFail($id);

        if (!in_array($surat->status, ['draft', 'revisi'])) {
            return back()->withErrors(['error' => 'Surat yang sudah diproses tidak dapat diedit.']);
        }

        if (auth()->user()->role === 'Staff' && $surat->creator_id !== auth()->id()) {
            abort(403);
        }

        $klasifikasiSurat = KlasifikasiSurat::where('is_active', true)->orderBy('kode')->get();
        $bidang = null;
        
        if (in_array(auth()->user()->role, ['Admin', 'Super Admin'])) {
            $bidang = Bidang::all();
        }

        return Inertia::render('Bidang/SuratKeluar/Edit', [
            'surat' => $surat,
            'klasifikasiSurat' => $klasifikasiSurat,
            'bidangList' => $bidang,
        ]);
    }

    public function update(Request $request, $id)
    {
        $surat = SuratKeluar::findOrFail($id);

        if (!in_array($surat->status, ['draft', 'revisi'])) {
            return back()->withErrors(['error' => 'Surat yang sudah diproses tidak dapat diupdate.']);
        }

        $request->validate([
            'klasifikasi_surat_id' => 'required|exists:klasifikasi_surat,id',
            'bidang_id' => 'nullable|exists:bidang,id',
            'asal_surat' => 'required|string',
            'tujuan_surat' => 'required|string|max:255',
            'alamat_tujuan' => 'nullable|string',
            'perihal' => 'required|string|max:255',
            'tanggal_surat' => 'nullable|date',
            'sifat_surat' => 'nullable|string',
            'nomor_lampiran' => 'nullable|string',
            'salam_pembuka' => 'nullable|string',
            'isi_surat' => 'required|string',
            'salam_penutup' => 'nullable|string',
            'tembusan' => 'nullable|string',
        ]);

        $data = $request->only([
            'klasifikasi_surat_id',
            'asal_surat',
            'tujuan_surat',
            'alamat_tujuan',
            'perihal',
            'tanggal_surat',
            'sifat_surat',
            'nomor_lampiran',
            'salam_pembuka',
            'isi_surat',
            'salam_penutup',
            'tembusan',
        ]);

        if (in_array(auth()->user()->role, ['Admin', 'Super Admin']) && $request->bidang_id) {
            $data['bidang_id'] = $request->bidang_id;
        }

        if ($surat->status === 'revisi') {
            $data['status'] = 'draft';
        }

        $surat->update($data);

        return redirect()->route('surat-keluar-bidang.index')->with('success', 'Surat keluar berhasil diperbarui.');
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
            if (!$surat->no_surat_resmi || !$surat->file_surat_upload) {
                return back()->withErrors(['error' => 'File surat wajib diupload sebelum diajukan.']);
            }
        }

        $surat->update(['status' => 'diajukan']);

        return back()->with('success', 'Surat berhasil diajukan.');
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

    public function setujuiDanTTE(Request $request, $id, \App\Services\SuratPdfService $pdfService)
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

        try {
            DB::transaction(function () use ($surat, $pdfService, $request) {
                \Illuminate\Support\Facades\Log::info('Memulai transaksi TTE');
                // Generate TTE Code terlebih dahulu agar tersedia untuk PDF
                $tteCode = 'TTE-SIMSURAT-' . now()->format('Ymd') . '-' . strtoupper(bin2hex(random_bytes(4)));
                $surat->tte_code = $tteCode; // Assign sementara ke object untuk dipakai service

                if ($surat->metode_pembuatan === 'form') {
                    if ($surat->no_surat_resmi) {
                        throw new \Exception('Nomor surat sudah dibuat.');
                    }
                    
                    // Logic form: Generate nomor & PDF dari template
                    $year = now()->year;
                    $count = SuratKeluar::where('tahun_nomor', $year)
                        ->whereNotNull('no_surat_resmi')
                        ->count();
                    $noUrut = $count + 1;
                    $noUrutFormat = str_pad($noUrut, 3, '0', STR_PAD_LEFT);
                    
                    $suffix = $surat->bidang->kode_bidang;
                    $noSuratResmi = $surat->klasifikasiSurat->kode . '/' . $noUrutFormat . '/' . $suffix;
                    
                    $surat->no_urut = $noUrut;
                    $surat->no_surat_resmi = $noSuratResmi;
                    
                    $finalPath = $pdfService->generateFormPdf($surat);
                } else {
                    // Logic upload: Cek file & append halaman TTE
                    if (!$surat->no_surat_resmi || !$surat->file_surat_upload) {
                        throw new \Exception('File surat atau nomor surat tidak ditemukan.');
                    }
                    
                    $finalPath = $pdfService->generateUploadFinalPdf($surat);
                }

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
