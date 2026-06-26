<?php

namespace App\Http\Controllers;

use App\Models\Bidang;
use Inertia\Inertia;
use Illuminate\Http\Request;

class BidangController extends Controller
{
    public function index()
    {
        return Inertia::render('Bidang/Index', [
            'bidangs' => Bidang::latest()->get(),
        ]);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'kode_bidang' => 'required',
            'nama_bidang' => 'required',
        ]);

        Bidang::create($validated);

        return back();
    }

    public function update(Request $request, Bidang $bidang)
    {
        $validated = $request->validate([
            'kode_bidang' => 'required',
            'nama_bidang' => 'required',
        ]);

        $bidang->update($validated);

        return back();
    }

    public function destroy(Bidang $bidang)
    {
        $bidang->delete();

        return back();
    }
}
