<?php

namespace App\Http\Controllers;

use App\Models\Kategori;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Validation\Rule;

class KategoriController extends Controller
{
    public function index(): JsonResponse
    {
        return response()->json(Kategori::query()->orderBy('ket_kategori')->get());
    }

    public function store(Request $request): JsonResponse
    {
        $data = $request->validate([
            'ket_kategori' => ['required', 'string', 'max:30', 'unique:kategoris,ket_kategori'],
        ], [
            'ket_kategori.required' => 'Nama kategori wajib diisi.',
            'ket_kategori.max' => 'Nama kategori maksimal 30 karakter.',
            'ket_kategori.unique' => 'Kategori sudah ada.',
        ]);

        $kategori = Kategori::create($data);

        return response()->json($kategori, 201);
    }

    public function update(Request $request, Kategori $kategori): JsonResponse
    {
        $data = $request->validate([
            'ket_kategori' => [
                'required',
                'string',
                'max:30',
                Rule::unique('kategoris', 'ket_kategori')->ignore($kategori->id),
            ],
        ], [
            'ket_kategori.required' => 'Nama kategori wajib diisi.',
            'ket_kategori.max' => 'Nama kategori maksimal 30 karakter.',
            'ket_kategori.unique' => 'Kategori sudah ada.',
        ]);

        $kategori->update($data);

        return response()->json($kategori);
    }

    public function destroy(Kategori $kategori): JsonResponse
    {
        if ($kategori->aspirasis()->exists()) {
            return response()->json([
                'message' => 'Kategori tidak bisa dihapus karena masih digunakan oleh aspirasi.',
            ], 409);
        }

        $kategori->delete();

        return response()->json([
            'message' => 'Kategori berhasil dihapus.',
        ]);
    }
}
