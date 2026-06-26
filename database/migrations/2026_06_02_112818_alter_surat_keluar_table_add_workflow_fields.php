<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;
use Illuminate\Support\Facades\DB;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('surat_keluar', function (Blueprint $table) {

            if (!Schema::hasColumn('surat_keluar', 'bidang_id')) {
                $table->foreignId('bidang_id')
                    ->nullable()
                    ->after('creator_id')
                    ->constrained('bidang')
                    ->nullOnDelete();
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

            if (!Schema::hasColumn('surat_keluar', 'file_final')) {
                $table->string('file_final')
                    ->nullable()
                    ->after('file_draft');
            }

            if (!Schema::hasColumn('surat_keluar', 'catatan_pic')) {
                $table->text('catatan_pic')
                    ->nullable()
                    ->after('no_surat_resmi');
            }

            if (!Schema::hasColumn('surat_keluar', 'catatan_pimpinan')) {
                $table->text('catatan_pimpinan')
                    ->nullable()
                    ->after('catatan_pic');
            }
        });

        /*
         * Ubah status menjadi VARCHAR dulu.
         * Ini untuk menghindari error duplicate enum Draft/draft.
         */
        DB::statement("
            ALTER TABLE surat_keluar 
            MODIFY status VARCHAR(50) DEFAULT 'draft'
        ");

        /*
         * Ubah status lama ke format baru.
         */
        DB::table('surat_keluar')
            ->where('status', 'Draft')
            ->update(['status' => 'draft']);

        DB::table('surat_keluar')
            ->where('status', 'Diajukan')
            ->update(['status' => 'diajukan']);

        DB::table('surat_keluar')
            ->where('status', 'Disetujui PIC')
            ->update(['status' => 'disetujui_pic']);

        DB::table('surat_keluar')
            ->where('status', 'Revisi')
            ->update(['status' => 'revisi_pic']);

        DB::table('surat_keluar')
            ->where('status', 'disetujui')
            ->update(['status' => 'disetujui_pimpinan']);

        DB::table('surat_keluar')
            ->where('status', 'diterbitkan')
            ->update(['status' => 'diterbitkan']);

        /*
         * Setelah data aman, baru ubah ke enum baru.
         */
        DB::statement("
            ALTER TABLE surat_keluar 
            MODIFY status ENUM(
                'draft',
                'diajukan',
                'proses_pic',
                'revisi_pic',
                'disetujui_pic',
                'proses_pimpinan',
                'revisi_pimpinan',
                'disetujui_pimpinan',
                'ditandatangani',
                'dikembalikan',
                'diarsipkan',
                'diterbitkan'
            ) DEFAULT 'draft'
        ");
    }

    public function down(): void
    {
        /*
         * Ubah ke VARCHAR dulu supaya aman saat rollback.
         */
        DB::statement("
            ALTER TABLE surat_keluar 
            MODIFY status VARCHAR(50) DEFAULT 'Draft'
        ");

        DB::table('surat_keluar')
            ->where('status', 'draft')
            ->update(['status' => 'Draft']);

        DB::table('surat_keluar')
            ->where('status', 'diajukan')
            ->update(['status' => 'Diajukan']);

        DB::table('surat_keluar')
            ->where('status', 'disetujui_pic')
            ->update(['status' => 'Disetujui PIC']);

        DB::table('surat_keluar')
            ->where('status', 'revisi_pic')
            ->update(['status' => 'Revisi']);

        DB::table('surat_keluar')
            ->where('status', 'disetujui_pimpinan')
            ->update(['status' => 'disetujui']);

        DB::table('surat_keluar')
            ->where('status', 'diterbitkan')
            ->update(['status' => 'diterbitkan']);

        DB::statement("
            ALTER TABLE surat_keluar 
            MODIFY status ENUM(
                'Draft',
                'Diajukan',
                'Disetujui PIC',
                'Revisi',
                'disetujui',
                'diterbitkan'
            ) DEFAULT 'Draft'
        ");

        Schema::table('surat_keluar', function (Blueprint $table) {

            if (Schema::hasColumn('surat_keluar', 'bidang_id')) {
                $table->dropForeign(['bidang_id']);
                $table->dropColumn('bidang_id');
            }

            if (Schema::hasColumn('surat_keluar', 'pic_user_id')) {
                $table->dropForeign(['pic_user_id']);
                $table->dropColumn('pic_user_id');
            }

            if (Schema::hasColumn('surat_keluar', 'pimpinan_id')) {
                $table->dropForeign(['pimpinan_id']);
                $table->dropColumn('pimpinan_id');
            }

            if (Schema::hasColumn('surat_keluar', 'file_final')) {
                $table->dropColumn('file_final');
            }

            if (Schema::hasColumn('surat_keluar', 'catatan_pic')) {
                $table->dropColumn('catatan_pic');
            }

            if (Schema::hasColumn('surat_keluar', 'catatan_pimpinan')) {
                $table->dropColumn('catatan_pimpinan');
            }
        });
    }
};