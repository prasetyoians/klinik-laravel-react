<?php

namespace App\Http\Controllers;

use App\Models\Pasien;
use Illuminate\Http\Request;
use Inertia\Inertia;

class PasienController extends Controller
{
    //
    public function index(Request $request)
    {
        $query = Pasien::query();

        // 🔍 search
        if ($request->search) {
            $query->where('nama', 'like', '%' . $request->search . '%');
            $query->where('nik', 'like', '%' . $request->search . '%');
            $query->where('nobpjs', 'like', '%' . $request->search . '%');
            $query->orWhere('alamat', 'like', '%' . $request->search . '%');
        }

        $pasien = $query->paginate($request->perPage ?? 10)->withQueryString();

        return Inertia::render('Master/Pasien', [
            'pasien' => $pasien,
            'filters' => $request->only(['search', 'perPage']),
        ]);
    }

    public function store(Request $request) {
        $data = $request->validate([
            'nama' => 'required',
            'alamat' => 'required',
            'no_telp' => 'required',
            'nobpjs' => 'required',
            'nik' => 'required',
        ]);

        Pasien::create($data);

        return redirect()->back();
    }

    public function update(Request $request, $id) {
        $data = $request->validate([
            'nama' => 'required',
            'alamat' => 'required',
            'no_telp' => 'required',
            'nobpjs' => 'required',
            'nik' => 'required',
        ]);
        $pasien = Pasien::findOrFail($id);
        $pasien->update($data);

        return redirect()->back();

    }

    public function destroy($id) {
        
        $pasien = Pasien::findOrFail($id);
        $pasien->delete();

        return redirect()->back();

    }
}
