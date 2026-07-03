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
            if (!Schema::hasColumn('surat_keluar', 'stamp_mode')) {
                $table->string('stamp_mode')->nullable()->default('manual')->after('alasan_batal');
            }
            if (!Schema::hasColumn('surat_keluar', 'stamp_positions')) {
                $table->json('stamp_positions')->nullable()->after('stamp_mode');
            }
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('surat_keluar', function (Blueprint $table) {
            if (Schema::hasColumn('surat_keluar', 'stamp_mode')) {
                $table->dropColumn('stamp_mode');
            }
            if (Schema::hasColumn('surat_keluar', 'stamp_positions')) {
                $table->dropColumn('stamp_positions');
            }
        });
    }
};
