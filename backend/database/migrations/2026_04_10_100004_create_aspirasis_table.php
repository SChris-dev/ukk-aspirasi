<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('aspirasis', function (Blueprint $table) {
            $table->id();
            $table->string('nis', 10);
            $table->foreignId('kategori_id')->constrained('kategoris');
            $table->string('lokasi', 50);
            $table->text('keterangan');
            $table->string('foto', 255)->nullable();
            $table->enum('status', ['Menunggu', 'Proses', 'Selesai'])->default('Menunggu');
            $table->text('feedback')->nullable();
            $table->timestamps();

            $table->foreign('nis')->references('nis')->on('siswas')->cascadeOnDelete();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('aspirasis');
    }
};
