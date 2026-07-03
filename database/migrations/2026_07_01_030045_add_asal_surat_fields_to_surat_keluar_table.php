<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::table('surat_keluar', function (Blueprint $table) {
            if (!Schema::hasColumn('surat_keluar', 'asal_surat_kode')) {
                $table->string('asal_surat_kode')->nullable()->after('bidang_id');
            }
            if (!Schema::hasColumn('surat_keluar', 'asal_surat_nama')) {
                $table->string('asal_surat_nama')->nullable()->after('asal_surat_kode');
            }
            if (!Schema::hasColumn('surat_keluar', 'asal_surat_tipe')) {
                $table->string('asal_surat_tipe')->nullable()->after('asal_surat_nama');
            }
        });

        // Safe index addition
        try {
            $indexes = \Illuminate\Support\Facades\DB::select("SHOW INDEX FROM surat_keluar WHERE Key_name = 'surat_keluar_nomor_asal_unique'");
            if (empty($indexes)) {
                Schema::table('surat_keluar', function (Blueprint $table) {
                    $table->unique(['tahun_nomor', 'klasifikasi_surat_id', 'asal_surat_kode', 'no_urut'], 'surat_keluar_nomor_asal_unique');
                });
            }
        } catch (\Exception $e) {
            \Illuminate\Support\Facades\Log::error("Failed to add unique index: " . $e->getMessage());
        }
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('surat_keluar', function (Blueprint $table) {
            try {
                $indexes = \Illuminate\Support\Facades\DB::select("SHOW INDEX FROM surat_keluar WHERE Key_name = 'surat_keluar_nomor_asal_unique'");
                if (!empty($indexes)) {
                    $table->dropUnique('surat_keluar_nomor_asal_unique');
                }
            } catch (\Exception $e) {
                // Ignore
            }

            $columns = ['asal_surat_kode', 'asal_surat_nama', 'asal_surat_tipe'];
            foreach ($columns as $column) {
                if (Schema::hasColumn('surat_keluar', $column)) {
                    $table->dropColumn($column);
                }
            }
        });
    }
};
