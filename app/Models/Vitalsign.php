<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Vitalsign extends Model
{
    //
    protected $table = "vitalsign";
    protected $fillable = ['sistole','diastole','hr','rr','td','tb','bb','temp','lp','pendaftaran_id'];
}
