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
            if (!Schema::hasColumn('surat_keluar', 'tanggal_surat')) {
                $table->date('tanggal_surat')->nullable()->after('perihal');
            }
            if (!Schema::hasColumn('surat_keluar', 'tipe_nomor')) {
                $table->string('tipe_nomor')->default('bidang')->after('tanggal_surat'); // 'bidang' or 'dinas'
            }
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('surat_keluar', function (Blueprint $table) {
            $table->dropColumn(['tanggal_surat', 'tipe_nomor']);
        });
    }
};
