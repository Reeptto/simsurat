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
        Schema::create('surat_masuk', function (Blueprint $table) {
            $table->id();
            $table->foreignId('pic_user_id')->nullable()->constrained('users')->nullOnDelete();
            $table->foreignId('current_handler_id')->nullable()->constrained('users')->cascadeOnDelete();
            $table->string('nama_pengirim', 100);
            $table->string('asal_pengirim', 150);
            $table->date('tgl_pengirim');
            $table->string('no_surat');
            $table->text('perihal');
            $table->string('file_surat');
            $table->enum('status', [
                            'baru',
                            'didisposisi',
                            'diproses',
                            'ditindaklanjuti',
                            'selesai',
                            'diarsipkan'
                        ])->default('baru');
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('surat_masuk');
    }
};
