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
        Schema::create('disposisi', function (Blueprint $table) {
            $table->id();
            $table->foreignId('surat_masuk_id')
                ->constrained('surat_masuk')
                ->cascadeOnDelete();
            $table->foreignId('from_user_id')
                ->constrained('users')
                ->cascadeOnDelete();
            $table->foreignId('to_user_id')
                ->constrained('users')
                ->cascadeOnDelete();
            $table->text('catatan_arahan')->nullable();
            $table->dateTime('tgl_disposisi');
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('disposisi');
    }
};
