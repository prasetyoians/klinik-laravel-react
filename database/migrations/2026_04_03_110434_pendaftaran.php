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
        //
        Schema::create("pendaftaran", function (Blueprint $table) { 
            $table->bigIncrements("id");
            $table->unsignedBigInteger("pasien_id");
            $table->string("tgldaftar")->nulable(false);
            $table->string("keluhan")->nulable(false);
            $table->string("keterangan")->nulable(false);
            $table->timestamps();
            $table->softDeletes();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        //
    }
};
