<?php

namespace App\Http\Controllers;

use App\Models\Admin;
use App\Models\Aspirasi;
use App\Models\Siswa;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class AspirasiController extends Controller
{
    public function store(Request $request): JsonResponse
    {
        if (! $request->user() instanceof Siswa) {
            return response()->json([
                'message' => 'Akses ditolak. Hanya siswa yang dapat mengirim aspirasi.',
            ], 403);
        }

        $data = $request->validate([
            'kategori_id' => ['required', 'exists:kategoris,id'],
            'lokasi' => ['required', 'string', 'max:50'],
            'keterangan' => ['required', 'string'],
            'foto' => ['nullable', 'image', 'mimes:jpg,jpeg,png', 'max:2048'],
        ], [
            'kategori_id.required' => 'Kategori wajib dipilih.',
            'kategori_id.exists' => 'Kategori tidak valid.',
            'lokasi.required' => 'Lokasi wajib diisi.',
            'lokasi.max' => 'Lokasi maksimal 50 karakter.',
            'keterangan.required' => 'Keterangan wajib diisi.',
            'foto.image' => 'File foto harus berupa gambar.',
            'foto.mimes' => 'Foto harus berformat JPG atau PNG.',
            'foto.max' => 'Ukuran foto maksimal 2MB.',
        ]);

        if ($request->hasFile('foto')) {
            $data['foto'] = $request->file('foto')->store('aspirasi', 'public');
        }

        $data['nis'] = $request->user()->nis;

        $aspirasi = Aspirasi::create($data)->load(['kategori', 'siswa']);

        return response()->json($aspirasi, 201);
    }

    public function myAspirations(Request $request): JsonResponse
    {
        if (! $request->user() instanceof Siswa) {
            return response()->json([
                'message' => 'Akses ditolak. Hanya siswa yang dapat melihat daftar aspirasi pribadi.',
            ], 403);
        }

        $aspirasis = Aspirasi::query()
            ->with('kategori')
            ->where('nis', $request->user()->nis)
            ->when($request->filled('status'), function ($query) use ($request) {
                $query->where('status', $request->string('status'));
            })
            ->when($request->filled('kategori_id'), function ($query) use ($request) {
                $query->where('kategori_id', $request->integer('kategori_id'));
            })
            ->latest()
            ->get();

        return response()->json($aspirasis);
    }

    public function show(Request $request, Aspirasi $aspirasi): JsonResponse
    {
        $aspirasi->load(['kategori', 'siswa']);

        if (! ($request->user() instanceof Admin) && $aspirasi->nis !== $request->user()?->nis) {
            return response()->json([
                'message' => 'Anda tidak memiliki akses ke aspirasi ini.',
            ], 403);
        }

        return response()->json($aspirasi);
    }
}
