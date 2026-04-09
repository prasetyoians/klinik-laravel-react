<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Pendaftaran;
use App\Models\Pasien;
use App\Models\Vitalsign;
use Illuminate\Support\Facades\DB;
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
            'pendaftaranId' => $pendaftaranId,
            'pasien' => $pasien,    
        ]);
    }

    public function storeVitalSign(Request $request){
        $data = $request->validate([
            'pendaftaran_id' => 'required',
            'sistole' => 'required',
            'diastole' => 'required',
            'hr' => 'required',
            'rr' => 'required',
            'temp' => 'required',
            'tb' => 'required',
            'bb' => 'required',
            'lp' => 'required',
        ]);

        $select = DB::table('vitalsign')
                    ->where('pendaftaran_id', $data['pendaftaran_id'])
                    ->first();
        if($select){
            $vitalsign = Vitalsign::find($select->id);
            $vitalsign->update($data);
            return redirect()->back();
        }else{
            Vitalsign::create($data);
            return redirect()->back();
        }

    }

    public function editVitalSign($id){
        $vitalsign = Vitalsign::where('pendaftaran_id', $id)->first();
        return response()->json($vitalsign);
    }
}
