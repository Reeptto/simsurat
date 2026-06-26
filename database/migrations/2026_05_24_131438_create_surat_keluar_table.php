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
        Schema::create('surat_keluar', function (Blueprint $table) {
            $table->id();
                $table->foreignId('creator_id')
                    ->constrained('users')
                    ->cascadeOnDelete();
                $table->string('tujuan_surat');
                $table->string('perihal');
                $table->string('file_draft')->nullable();
                $table->string('no_surat_resmi')->nullable();
                $table->text('catatan_revisi')->nullable();
                $table->enum('status', [
                    'Draft',
                    'Diajukan',
                    'Disetujui PIC',
                    'Revisi',
                    'disetujui',
                    'diterbitkan'
                ])->default('draft');
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('surat_keluar');
    }
};
