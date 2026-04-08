<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Pendaftaran;
use App\Models\Pasien;
class ViewController extends Controller
{
    //
    public function index($id){
        $pendaftaranId = $id;
        $pasien = Pasien::select('pasien.nama','pasien.nik','pasien.nobpjs','pasien.alamat','pasien.no_telp','pendaftaran.tgldaftar','pendaftaran.keluhan')
                    ->leftjoin('pendaftaran', 'pendaftaran.pasien_id', '=', 'pasien.id')
                    ->where('pendaftaran.id', $pendaftaranId)
                    ->first();
        return inertia('Pendaftaran/view', [
            'id' => $id,
            'pasien' => $pasien,    
        ]);
    }
}
