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
        Schema::table('users', function (Blueprint $table) {
            $table->string('nip')->after('id')->unique();
            $table->foreignId('bidang_id')->constrained('bidang')->cascadeOnDelete();
            $table->string('jabatan');
            $table->enum('role', ['Staff', 'Pimpinan', 'Koordinator Bidang', 'Admin']);
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('users', function (Blueprint $table) {
            //
        });
    }
};
