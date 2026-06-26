<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;
use Illuminate\Database\Schema\Blueprint;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('surat_keluar', function (Blueprint $table) {
            if (!Schema::hasColumn('surat_keluar', 'no_surat')) {
                $table->string('no_surat')
                    ->nullable()
                    ->after('pimpinan_id');
            }

            if (!Schema::hasColumn('surat_keluar', 'tte_code')) {
                $table->string('tte_code')
                    ->nullable()
                    ->after('file_final');
            }

            if (!Schema::hasColumn('surat_keluar', 'approved_koordinator_at')) {
                $table->timestamp('approved_koordinator_at')
                    ->nullable()
                    ->after('catatan_pimpinan');
            }

            if (!Schema::hasColumn('surat_keluar', 'approved_pimpinan_at')) {
                $table->timestamp('approved_pimpinan_at')
                    ->nullable()
                    ->after('approved_koordinator_at');
            }
        });

        DB::statement("
            ALTER TABLE surat_keluar
            MODIFY status ENUM(
                'draft',
                'diajukan',
                'disetujui_koordinator',
                'resmi',
                'diterbitkan',
                'revisi_koordinator',
                'revisi_pimpinan'
            ) DEFAULT 'draft'
        ");
    }

    public function down(): void
    {
        Schema::table('surat_keluar', function (Blueprint $table) {
            if (Schema::hasColumn('surat_keluar', 'no_surat')) {
                $table->dropColumn('no_surat');
            }

            if (Schema::hasColumn('surat_keluar', 'tte_code')) {
                $table->dropColumn('tte_code');
            }

            if (Schema::hasColumn('surat_keluar', 'approved_koordinator_at')) {
                $table->dropColumn('approved_koordinator_at');
            }

            if (Schema::hasColumn('surat_keluar', 'approved_pimpinan_at')) {
                $table->dropColumn('approved_pimpinan_at');
            }
        });
    }
};