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
        Schema::create("vitalsign", function (Blueprint $table) {
            $table->id();
            $table->integer("pendaftaran_id")->nullable();
            $table->integer("sistole")->nullable();
            $table->integer("diastole")->nullable();
            $table->integer("hr")->nullable();
            $table->integer("rr")->nullable();
            $table->integer("temp")->nullable();
            $table->integer("tb")->nullable();
            $table->integer("bb")->nullable();
            $table->integer("lp")->nullable();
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
