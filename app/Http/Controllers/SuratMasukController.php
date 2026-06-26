<?php

namespace App\Http\Controllers;

use App\Models\SuratMasuk;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Inertia\Inertia;

class SuratMasukController extends Controller
{

    public function index(Request $request)
    {
        $tab = $request->get('tab', 'aktif');
        $query = SuratMasuk::with('currentHandler');

        // Tab-based visibility
        if ($tab === 'arsip') {
            $query->where('status', 'diarsipkan');
        } else {
            $query->where('status', '!=', 'diarsipkan');
        }

        // Filters
        if ($request->filled('start_date')) {
            $query->whereDate('created_at', '>=', $request->start_date);
        }
        if ($request->filled('end_date')) {
            $query->whereDate('created_at', '<=', $request->end_date);
        }

        $suratMasuk = $query->latest()->get();

        return Inertia::render(
            'SuratMasuk/Index',
            [
                'suratMasuk' => $suratMasuk,
                'filters' => $request->only(['start_date', 'end_date', 'tab']),
            ]
        );
    }

    public function create()
    {
        return Inertia::render(
            'SuratMasuk/Create',
            [
                'users' => User::where(
                    'role',
                    'pimpinan'
                )->select(
                    'id',
                    'name',
                    'role',
                )->get(),
            ]
        );
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            // 'current_handler_id' => 'required',
            'nama_pengirim' => 'required|max:100',
            'asal_pengirim' => 'required|max:150',
            'tgl_pengirim' => 'required|date',
            'no_surat' => 'required',
            'perihal' => 'required',
            'file_surat' => 'required|mimes:pdf|max:2048',
        ]);

        if ($request->hasFile('file_surat')) {

            $validated['file_surat'] =
                $request->file('file_surat')
                ->store('surat_masuk', 'public');
        }

        SuratMasuk::create($validated);
        // dd($request->all());

        return back()->with(
            'success',
            'Surat masuk berhasil ditambahkan'
        );
    }

    public function show($id)
    {
        $suratMasuk = SuratMasuk::with('currentHandler')->findOrFail($id);
        return Inertia::render('SuratMasuk/Show', [
            'suratMasuk' => $suratMasuk
        ]);
    }

    /**
     * UPDATE
     */
    public function update(
        Request $request,
        SuratMasuk $suratMasuk
    ) {

        $validated = $request->validate([
            'current_handler_id' => 'required',
            'nama_pengirim' => 'required|max:100',
            'asal_pengirim' => 'required|max:150',
            'tgl_pengirim' => 'required|date',
            'no_surat' => 'required',
            'perihal' => 'required',
            'file_surat' => 'nullable|mimes:pdf|max:2048',
            'status' => 'required',
        ]);

        /*
        |--------------------------------------------------------------------------
        | UPDATE FILE
        |--------------------------------------------------------------------------
        */

        if ($request->hasFile('file_surat')) {

            /*
            | DELETE FILE LAMA
            */

            if (
                $suratMasuk->file_surat &&
                Storage::disk('public')->exists(
                    $suratMasuk->file_surat
                )
            ) {
                Storage::disk('public')->delete(
                    $suratMasuk->file_surat
                );
            }

            /*
            | STORE FILE BARU
            */

            $validated['file_surat'] =
                $request->file('file_surat')
                ->store('surat_masuk', 'public');
        }

        $suratMasuk->update($validated);

        return back()->with(
            'success',
            'Surat berhasil diupdate'
        );
    }

    /**
     * DELETE
     */
    public function destroy(
        SuratMasuk $suratMasuk
    ) {

        /*
        |--------------------------------------------------------------------------
        | DELETE FILE
        |--------------------------------------------------------------------------
        */

        if ( $suratMasuk->file_surat && Storage::disk('public')->exists(
                $suratMasuk->file_surat )) {
                Storage::disk('public')->delete(
                $suratMasuk->file_surat
            );
        }

        $suratMasuk->delete();

        return back()->with(
            'success',
            'Surat berhasil dihapus'
        );
    }
}