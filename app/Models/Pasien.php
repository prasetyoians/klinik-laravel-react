<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

class Pasien extends Model
{
    //
    use SoftDeletes;
    protected $table = "pasien";
    protected $fillable = [
        'nama',
        'nik',
        'nobpjs',
        'alamat',
        'no_telp',
        'created_at',
        'updated_at',
        'deleted_at',
    ];
}
