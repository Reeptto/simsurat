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
        Schema::create('tindak_lanjut', function (Blueprint $table) {
            $table->id();
             $table->foreignId('surat_masuk_id')
                ->constrained('surat_masuk')
                ->cascadeOnDelete();
            $table->foreignId('executor_id')
                ->constrained('users')
                ->cascadeOnDelete();
            $table->text('laporan_hasil');
            $table->string('file_lampiran')->nullable();
            $table->dateTime('tgl_selesai')->nullable();
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('tindak_lanjut');
    }
};
