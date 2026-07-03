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
            $columns = [
                'isi_surat',
                'salam_pembuka',
                'salam_penutup',
                'tembusan',
                'alamat_tujuan',
                'nomor_lampiran',
                'metadata_surat',
                'asal_surat',
            ];
            foreach ($columns as $column) {
                if (Schema::hasColumn('surat_keluar', $column)) {
                    $table->dropColumn($column);
                }
            }
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('surat_keluar', function (Blueprint $table) {
            $table->text('isi_surat')->nullable();
            $table->text('salam_pembuka')->nullable();
            $table->text('salam_penutup')->nullable();
            $table->text('tembusan')->nullable();
            $table->text('alamat_tujuan')->nullable();
            $table->string('nomor_lampiran')->nullable();
            $table->json('metadata_surat')->nullable();
            $table->string('asal_surat')->nullable();
        });
    }
};
