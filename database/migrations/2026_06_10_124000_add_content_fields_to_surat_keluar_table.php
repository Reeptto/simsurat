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
            // New columns for content-based surat
            if (!Schema::hasColumn('surat_keluar', 'alamat_tujuan')) {
                $table->text('alamat_tujuan')->nullable()->after('tujuan_surat');
            }
            if (!Schema::hasColumn('surat_keluar', 'nomor_lampiran')) {
                $table->string('nomor_lampiran')->nullable()->after('perihal');
            }
            if (!Schema::hasColumn('surat_keluar', 'sifat_surat')) {
                $table->string('sifat_surat')->nullable()->after('nomor_lampiran');
            }
            if (!Schema::hasColumn('surat_keluar', 'salam_pembuka')) {
                $table->string('salam_pembuka')->nullable()->after('sifat_surat');
            }
            if (!Schema::hasColumn('surat_keluar', 'isi_surat')) {
                $table->longText('isi_surat')->nullable()->after('salam_pembuka');
            }
            if (!Schema::hasColumn('surat_keluar', 'salam_penutup')) {
                $table->text('salam_penutup')->nullable()->after('isi_surat');
            }
            if (!Schema::hasColumn('surat_keluar', 'tembusan')) {
                $table->longText('tembusan')->nullable()->after('salam_penutup');
            }
            if (!Schema::hasColumn('surat_keluar', 'metadata_surat')) {
                $table->json('metadata_surat')->nullable()->after('tembusan');
            }

            // Drop columns that are no longer needed
            if (Schema::hasColumn('surat_keluar', 'file_draft')) {
                $table->dropColumn('file_draft');
            }
            if (Schema::hasColumn('surat_keluar', 'no_surat')) {
                $table->dropColumn('no_surat');
            }
            if (Schema::hasColumn('surat_keluar', 'tipe_nomor')) {
                $table->dropColumn('tipe_nomor');
            }
            if (Schema::hasColumn('surat_keluar', 'catatan_pic')) {
                $table->dropColumn('catatan_pic');
            }
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('surat_keluar', function (Blueprint $table) {
            $table->string('file_draft')->nullable();
            $table->string('no_surat')->nullable();
            $table->string('tipe_nomor')->default('bidang');
            $table->text('catatan_pic')->nullable();

            $table->dropColumn([
                'alamat_tujuan',
                'nomor_lampiran',
                'sifat_surat',
                'salam_pembuka',
                'isi_surat',
                'salam_penutup',
                'tembusan',
                'metadata_surat'
            ]);
        });
    }
};
