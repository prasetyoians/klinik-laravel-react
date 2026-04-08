<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

class Pendaftaran extends Model
{
    //
    use SoftDeletes;
    protected $table = "pendaftaran";
    protected $fillable = ["pasien_id","kodedaftar","keluhan","keterangan","tgldaftar","created_at","updated_at","deleted_at",];
}
