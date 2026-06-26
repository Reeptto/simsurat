<?php
use App\Http\Controllers\Pimpinan\SuratMasukController as PimpinanSuratMasukController;
use App\Http\Controllers\Bidang\SuratMasukController as BidangSuratMasukController;
use App\Http\Controllers\Bidang\SuratKeluarController as BidangSuratKeluarController;
use App\Http\Controllers\ProfileController;
use App\Http\Controllers\DisposisiController;
use App\Http\Controllers\TindakLanjutController;
use App\Http\Controllers\SuratMasukController;
use App\Http\Controllers\UserController;
use App\Http\Controllers\BidangController;
use App\Http\Controllers\KlasifikasiSuratController;
use App\Http\Controllers\ArsipController;
use Illuminate\Foundation\Application;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

Route::get('/', function () {
    if (auth()->check()) {
        return redirect()->route('dashboard');
    }

    return redirect()->route('login');
});
// Route::put('/users/{user}', [UserController::class, 'update']);

Route::get('/dashboard', function () {
    $user = auth()->user();
    $isAdmin = in_array($user->role, ['Admin', 'Super Admin']);

    // Stats
    $suratMasukQuery = \App\Models\SuratMasuk::query();
    $suratKeluarQuery = \App\Models\SuratKeluar::query();

    if (!$isAdmin) {
        $suratMasukQuery->whereHas('disposisi', function($q) use ($user) {
            $q->where('bidang_id', $user->bidang_id);
        });
        $suratKeluarQuery->where('bidang_id', $user->bidang_id);
    }

    $totalMasuk = $suratMasukQuery->count();
    $totalKeluar = $suratKeluarQuery->count();
    $totalArsip = (clone $suratMasukQuery)->where('status', 'diarsipkan')->count() + (clone $suratKeluarQuery)->where('status', 'diarsipkan')->count();
    $totalPending = (clone $suratMasukQuery)->whereIn('status', ['baru', 'didisposisi', 'diproses'])->count();

    // Chart Data (Last 7 days)
    $chartData = [];
    for ($i = 6; $i >= 0; $i--) {
        $date = now()->subDays($i)->format('Y-m-d');
        $label = now()->subDays($i)->format('d M');
        
        $countMasuk = (clone $suratMasukQuery)->whereDate('created_at', $date)->count();
        $countKeluar = (clone $suratKeluarQuery)->whereDate('created_at', $date)->count();
        
        $chartData[] = [
            'name' => $label,
            'masuk' => $countMasuk,
            'keluar' => $countKeluar,
        ];
    }

    return Inertia::render('Dashboard', [
        'stats' => [
            'totalMasuk' => $totalMasuk,
            'totalKeluar' => $totalKeluar,
            'totalArsip' => $totalArsip,
            'totalPending' => $totalPending,
        ],
        'chartData' => $chartData
    ]);
})->middleware(['auth', 'verified'])->name('dashboard');

Route::middleware('auth')->group(function () {
    Route::get('/profile', [ProfileController::class, 'edit'])->name('profile.edit');
    Route::patch('/profile', [ProfileController::class, 'update'])->name('profile.update');
    Route::delete('/profile', [ProfileController::class, 'destroy'])->name('profile.destroy');
    Route::get('/pimpinan/surat_masuk', [PimpinanSuratMasukController::class, 'index']);
    Route::resource('users', UserController::class);
    Route::resource('surat_masuk', SuratMasukController::class);
    Route::post('/disposisi', [DisposisiController::class, 'store']);
    Route::post('/surat_masuk/{id}/pic', [DisposisiController::class, 'setPic'])->name('surat.pic');
    Route::post('/surat-masuk/{id}/set-pic', [DisposisiController::class, 'setPic'])->name('surat.setPic');
    Route::get('/surat_bidang', [BidangSuratMasukController::class, 'index'])->name('bidang.surat-masuk.index');
    Route::post('/tindak_lanjut', [TindakLanjutController::class, 'store']);
    Route::post('/arsip/{id}', [ArsipController::class, 'store']);
    Route::get('/rekapitulasi', [\App\Http\Controllers\RekapitulasiController::class, 'index'])->name('rekapitulasi.index');
    Route::get('/rekapitulasi/export', [\App\Http\Controllers\RekapitulasiController::class, 'export'])->name('rekapitulasi.export');
    
    // Surat Keluar Bidang
    Route::prefix('surat-keluar-bidang')->name('surat-keluar-bidang.')->group(function () {
        Route::get('/', [BidangSuratKeluarController::class, 'index'])->name('index');
        Route::get('/create', [BidangSuratKeluarController::class, 'create'])->name('create');
        Route::post('/', [BidangSuratKeluarController::class, 'store'])->name('store');
        
        // Route baru untuk mode upload
        Route::get('/upload/create', [BidangSuratKeluarController::class, 'createUpload'])->name('upload.create');
        Route::post('/upload/reserve-number', [BidangSuratKeluarController::class, 'reserveUploadNumber'])->name('upload.reserve-number');
        Route::get('/{id}/upload/edit', [BidangSuratKeluarController::class, 'editUpload'])->name('upload.edit');
        Route::put('/{id}/upload', [BidangSuratKeluarController::class, 'updateUpload'])->name('upload.update');
        Route::post('/{id}/batal', [BidangSuratKeluarController::class, 'batal'])->name('batal');

        Route::get('/{id}', [BidangSuratKeluarController::class, 'show'])->name('show');
        Route::get('/{id}/edit', [BidangSuratKeluarController::class, 'edit'])->name('edit');
        Route::put('/{id}', [BidangSuratKeluarController::class, 'update'])->name('update');
        Route::post('/{id}/ajukan', [BidangSuratKeluarController::class, 'ajukan'])->name('ajukan');
        Route::post('/{id}/setujui-koordinator', [BidangSuratKeluarController::class, 'setujuiKoordinator'])->name('setujui-koordinator');
        Route::post('/{id}/revisi-koordinator', [BidangSuratKeluarController::class, 'revisiKoordinator'])->name('revisi-koordinator');
        Route::post('/{id}/setujui-tte', [BidangSuratKeluarController::class, 'setujuiDanTTE'])->name('setujui-tte');
        Route::post('/{id}/revisi-pimpinan', [BidangSuratKeluarController::class, 'revisiPimpinan'])->name('revisi-pimpinan');
        Route::post('/{id}/arsip', [BidangSuratKeluarController::class, 'arsipkan'])->name('arsip');
        Route::get('/{id}/download-final', [BidangSuratKeluarController::class, 'downloadFinal'])->name('download-final');
        Route::delete('/{id}', [BidangSuratKeluarController::class, 'destroy'])->name('destroy');
    });

    Route::resource('bidang', BidangController::class);
    Route::resource('klasifikasi-surat', KlasifikasiSuratController::class);
});

require __DIR__.'/auth.php';
