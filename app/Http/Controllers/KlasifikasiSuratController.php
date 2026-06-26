<?php

namespace App\Http\Controllers;

use App\Models\KlasifikasiSurat;
use Illuminate\Http\Request;
use Inertia\Inertia;

class KlasifikasiSuratController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        if (auth()->user()->role !== 'Super Admin') {
            abort(403, 'Akses ditolak.');
        }

        $klasifikasiSurat = KlasifikasiSurat::orderBy('kode')->get();

        return Inertia::render('Admin/KlasifikasiSurat/Index', [
            'klasifikasiSurat' => $klasifikasiSurat
        ]);
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        if (auth()->user()->role !== 'Super Admin') {
            abort(403, 'Akses ditolak.');
        }

        $validated = $request->validate([
            'kode' => 'required|string|max:50|unique:klasifikasi_surat,kode',
            'nama_klasifikasi' => 'required|string|max:255',
            'keterangan' => 'nullable|string',
            'is_active' => 'boolean',
        ]);

        KlasifikasiSurat::create([
            'kode' => $validated['kode'],
            'nama_klasifikasi' => $validated['nama_klasifikasi'],
            'keterangan' => $validated['keterangan'] ?? null,
            'is_active' => $request->has('is_active') ? $request->is_active : true,
        ]);

        return back()->with('success', 'Klasifikasi Surat berhasil ditambahkan.');
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, $id)
    {
        if (auth()->user()->role !== 'Super Admin') {
            abort(403, 'Akses ditolak.');
        }

        $klasifikasiSurat = KlasifikasiSurat::findOrFail($id);

        $validated = $request->validate([
            'kode' => 'required|string|max:50|unique:klasifikasi_surat,kode,' . $id,
            'nama_klasifikasi' => 'required|string|max:255',
            'keterangan' => 'nullable|string',
            'is_active' => 'boolean',
        ]);

        $klasifikasiSurat->update([
            'kode' => $validated['kode'],
            'nama_klasifikasi' => $validated['nama_klasifikasi'],
            'keterangan' => $validated['keterangan'] ?? null,
            'is_active' => $request->has('is_active') ? $request->is_active : true,
        ]);

        return back()->with('success', 'Klasifikasi Surat berhasil diperbarui.');
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy($id)
    {
        if (auth()->user()->role !== 'Super Admin') {
            abort(403, 'Akses ditolak.');
        }

        $klasifikasiSurat = KlasifikasiSurat::findOrFail($id);

        // Optional: Check if it's being used by SuratKeluar before deleting
        if ($klasifikasiSurat->suratKeluar()->count() > 0) {
            return back()->withErrors(['error' => 'Klasifikasi ini sedang digunakan oleh surat keluar dan tidak dapat dihapus. Anda dapat menonaktifkannya sebagai gantinya.']);
        }

        $klasifikasiSurat->delete();

        return back()->with('success', 'Klasifikasi Surat berhasil dihapus.');
    }
}
