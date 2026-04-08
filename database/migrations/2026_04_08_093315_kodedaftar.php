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
        Schema::table('pendaftaran', function (Blueprint $table) {
            //
            $table->string('kodedaftar')->nullable(false)->after('pasien_id');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
         Schema::table('pendaftaran', function (Blueprint $table) {
            //
            $table->dropColumn(['kodedaftar']);
        });
    }
};
