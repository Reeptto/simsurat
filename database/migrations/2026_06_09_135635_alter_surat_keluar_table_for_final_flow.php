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
            if (!Schema::hasColumn('surat_keluar', 'klasifikasi_surat_id')) {
                $table->foreignId('klasifikasi_surat_id')
                    ->nullable()
                    ->after('bidang_id')
                    ->constrained('klasifikasi_surat')
                    ->nullOnDelete();
            }

            if (!Schema::hasColumn('surat_keluar', 'no_urut')) {
                $table->integer('no_urut')->nullable()->after('klasifikasi_surat_id');
            }

            if (!Schema::hasColumn('surat_keluar', 'no_surat_resmi')) {
                $table->string('no_surat_resmi')->nullable()->after('no_urut');
            }

            if (!Schema::hasColumn('surat_keluar', 'tte_code')) {
                $table->string('tte_code')->nullable()->after('no_surat_resmi');
            }

            if (!Schema::hasColumn('surat_keluar', 'file_final')) {
                $table->string('file_final')->nullable()->after('file_draft');
            }

            if (!Schema::hasColumn('surat_keluar', 'pic_user_id')) {
                $table->foreignId('pic_user_id')
                    ->nullable()
                    ->after('bidang_id')
                    ->constrained('users')
                    ->nullOnDelete();
            }

            if (!Schema::hasColumn('surat_keluar', 'pimpinan_id')) {
                $table->foreignId('pimpinan_id')
                    ->nullable()
                    ->after('pic_user_id')
                    ->constrained('users')
                    ->nullOnDelete();
            }

            if (!Schema::hasColumn('surat_keluar', 'catatan_koordinator')) {
                $table->text('catatan_koordinator')->nullable()->after('pimpinan_id');
            }

            if (!Schema::hasColumn('surat_keluar', 'catatan_pimpinan')) {
                $table->text('catatan_pimpinan')->nullable()->after('catatan_koordinator');
            }

            if (!Schema::hasColumn('surat_keluar', 'approved_koordinator_at')) {
                $table->timestamp('approved_koordinator_at')->nullable()->after('catatan_pimpinan');
            }

            if (!Schema::hasColumn('surat_keluar', 'approved_pimpinan_at')) {
                $table->timestamp('approved_pimpinan_at')->nullable()->after('approved_koordinator_at');
            }
        });

        // Convert status to string for flexibility
        DB::statement("ALTER TABLE surat_keluar MODIFY status VARCHAR(255) DEFAULT 'draft'");
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('surat_keluar', function (Blueprint $table) {
            if (Schema::hasColumn('surat_keluar', 'klasifikasi_surat_id')) {
                $table->dropForeign(['klasifikasi_surat_id']);
                $table->dropColumn('klasifikasi_surat_id');
            }

            $columnsToDrop = [
                'no_urut',
                'no_surat_resmi',
                'tte_code',
                'file_final',
                'catatan_koordinator',
                'catatan_pimpinan',
                'approved_koordinator_at',
                'approved_pimpinan_at'
            ];

            foreach ($columnsToDrop as $column) {
                if (Schema::hasColumn('surat_keluar', $column)) {
                    $table->dropColumn($column);
                }
            }
        });
    }
};
