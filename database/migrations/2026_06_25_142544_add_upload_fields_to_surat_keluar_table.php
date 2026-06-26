<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;
use Illuminate\Support\Facades\DB;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::table('surat_keluar', function (Blueprint $table) {
            if (!Schema::hasColumn('surat_keluar', 'metode_pembuatan')) {
                $table->string('metode_pembuatan')->default('form')->after('status');
            }

            if (!Schema::hasColumn('surat_keluar', 'tahun_nomor')) {
                $table->integer('tahun_nomor')->nullable()->after('metode_pembuatan');
            }

            if (!Schema::hasColumn('surat_keluar', 'file_surat_upload')) {
                $table->string('file_surat_upload')->nullable()->after('file_final');
            }

            if (!Schema::hasColumn('surat_keluar', 'file_upload_original_name')) {
                $table->string('file_upload_original_name')->nullable()->after('file_surat_upload');
            }

            if (!Schema::hasColumn('surat_keluar', 'nomor_reserved_at')) {
                $table->timestamp('nomor_reserved_at')->nullable()->after('approved_pimpinan_at');
            }

            if (!Schema::hasColumn('surat_keluar', 'nomor_reserved_by')) {
                $table->foreignId('nomor_reserved_by')
                    ->nullable()
                    ->after('nomor_reserved_at')
                    ->constrained('users')
                    ->nullOnDelete();
            }

            if (!Schema::hasColumn('surat_keluar', 'dibatalkan_at')) {
                $table->timestamp('dibatalkan_at')->nullable()->after('nomor_reserved_by');
            }

            if (!Schema::hasColumn('surat_keluar', 'alasan_batal')) {
                $table->text('alasan_batal')->nullable()->after('dibatalkan_at');
            }
        });

        // Safe index addition
        try {
            // 1. Populate existing records' tahun_nomor
            DB::table('surat_keluar')->whereNull('tahun_nomor')->whereNotNull('approved_pimpinan_at')->update([
                'tahun_nomor' => DB::raw('YEAR(approved_pimpinan_at)')
            ]);
            DB::table('surat_keluar')->whereNull('tahun_nomor')->whereNull('approved_pimpinan_at')->update([
                'tahun_nomor' => DB::raw('YEAR(created_at)')
            ]);

            // 2. Check for index presence
            $indexes = DB::select("SHOW INDEX FROM surat_keluar WHERE Key_name = 'surat_keluar_nomor_unique'");
            if (empty($indexes)) {
                // 3. Check for duplicates before adding unique index
                $duplicates = DB::table('surat_keluar')
                    ->select('tahun_nomor', 'klasifikasi_surat_id', 'bidang_id', 'no_urut')
                    ->whereNotNull('tahun_nomor')
                    ->whereNotNull('klasifikasi_surat_id')
                    ->whereNotNull('bidang_id')
                    ->whereNotNull('no_urut')
                    ->groupBy('tahun_nomor', 'klasifikasi_surat_id', 'bidang_id', 'no_urut')
                    ->havingRaw('COUNT(*) > 1')
                    ->exists();

                if (!$duplicates) {
                    Schema::table('surat_keluar', function (Blueprint $table) {
                        $table->unique(['tahun_nomor', 'klasifikasi_surat_id', 'bidang_id', 'no_urut'], 'surat_keluar_nomor_unique');
                    });
                } else {
                    Log::warning("Cannot add unique constraint 'surat_keluar_nomor_unique' due to duplicate rows in surat_keluar.");
                }
            }
        } catch (\Exception $e) {
            // Log or ignore if any issues occur, keeping the migration successful
            Log::error("Failed to add unique index: " . $e->getMessage());
        }
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('surat_keluar', function (Blueprint $table) {
            try {
                $indexes = DB::select("SHOW INDEX FROM surat_keluar WHERE Key_name = 'surat_keluar_nomor_unique'");
                if (!empty($indexes)) {
                    $table->dropUnique('surat_keluar_nomor_unique');
                }
            } catch (\Exception $e) {
                // Ignore index drop failure
            }

            if (Schema::hasColumn('surat_keluar', 'nomor_reserved_by')) {
                $table->dropForeign(['nomor_reserved_by']);
                $table->dropColumn('nomor_reserved_by');
            }

            $columnsToDrop = [
                'metode_pembuatan',
                'tahun_nomor',
                'file_surat_upload',
                'file_upload_original_name',
                'nomor_reserved_at',
                'dibatalkan_at',
                'alasan_batal'
            ];

            foreach ($columnsToDrop as $column) {
                if (Schema::hasColumn('surat_keluar', $column)) {
                    $table->dropColumn($column);
                }
            }
        });
    }
};
