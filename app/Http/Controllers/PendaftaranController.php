<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Inertia\Inertia;
use App\Models\Pendaftaran;
use App\Models\Pasien;
use Illuminate\Support\Facades\Cache;
use Illuminate\Support\Facades\DB;


class PendaftaranController extends Controller
{
    //
    public function index(Request $request)
    {
        $query = Pendaftaran::query()
                    ->leftJoin('pasien','pendaftaran.pasien_id','=','pasien.id')
                    ->select('pendaftaran.*','pasien.nama','pasien.nobpjs');

        if ($request->search) {
            $query->where('pendaftaran.tgldaftar', 'like', '%' . $request->search . '%');
            $query->orWhere('pasien.nama', 'like', '%' . $request->search . '%');
            $query->orWhere('pasien.nobpjs', 'like', '%' . $request->search . '%');
            $query->orWhere('pendaftaran.keluhan', 'like', '%' . $request->search . '%');
        }

        if ($request->tgldaftar) {
            $query->whereDate('pendaftaran.tgldaftar', $request->tgldaftar);
        }else{
            $query->whereDate('pendaftaran.tgldaftar', date('Y-m-d'));
        }

        $pendaftaran = $query->orderBy('pendaftaran.id','desc')->paginate($request->perPage ?? 10)->withQueryString();

        return Inertia::render('Pendaftaran/index', [
            'pendaftaran' => $pendaftaran,
            'filters' => $request->only(['search', 'perPage']),
        ]);
    }

    public function selectpasien(Request $request)
    {
        $search = $request->search;

        $query = Pasien::query();

        // 🔍 kalau ada search
        if ($search) {
            $query->where('nama', 'like', "%{$search}%")
                ->orWhere('nik', 'like', "%{$search}%")
                ->orWhere('nobpjs', 'like', "%{$search}%")
                ;
        }

        // ambil 5 data saja
        $pasien = $query->limit(5)->get();

        return response()->json($pasien);
    }

    
    public function store(Request $request)
    {
        Cache::lock('generate-kode-daftar', 5)->block(3, function () use ($request) {

            DB::transaction(function () use ($request) {

                $last = Pendaftaran::latest()
                    ->lockForUpdate()
                    ->first();

                $nextId = $last ? $last->id + 1 : 1;

                $kodedaftar = 'DFT' . date('Ymd') . sprintf('%04d', $nextId);

                $data = $request->validate([
                    'pasien_id' => 'required',
                    'keluhan' => 'required',
                    'keterangan' => 'required',
                    'tgldaftar' => 'required',
                ]);

                $data['kodedaftar'] = $kodedaftar;

                Pendaftaran::create($data);
            });

        });

        return redirect()->back();
    }

    public function show($id)
    {
        $data = Pendaftaran::query()
                        ->leftJoin('pasien','pendaftaran.pasien_id','=','pasien.id')
                        ->select('pendaftaran.*','pasien.nama','pasien.nik','pasien.nobpjs')
                        ->where('pendaftaran.id', $id)
                        ->first();

        return response()->json([
            'id' => $data->id,
            'pasien_id' => $data->pasien_id,
            'nama' => $data->nama,
            'nik' => $data->nik,
            'nobpjs' => $data->nobpjs,
            'tgldaftar' => $data->tgldaftar,
            'keluhan' => $data->keluhan,
            'keterangan' => $data->keterangan,
        ]);
    }

    public function update(Request $request, $id) {
        $data = $request->validate([
            'pasien_id' => 'required',
            'keterangan' => 'required',
            'keluhan' => 'required',
            'tgldaftar' => 'required',
        ]);
        $pasien = Pendaftaran::findOrFail($id);
        $pasien->update($data);

        return redirect()->back();

    }

    public function destroy($id) {
        
        $pasien = Pendaftaran::findOrFail($id);
        $pasien->delete();

        return redirect()->back();

    }

}
