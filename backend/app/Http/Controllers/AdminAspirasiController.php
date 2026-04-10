<?php

namespace App\Http\Controllers;

use App\Models\Aspirasi;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class AdminAspirasiController extends Controller
{
    public function index(Request $request): JsonResponse
    {
        $aspirasis = Aspirasi::query()
            ->with(['kategori', 'siswa'])
            ->when($request->filled('status'), function ($query) use ($request) {
                $query->where('status', $request->string('status'));
            })
            ->when($request->filled('kategori_id'), function ($query) use ($request) {
                $query->where('kategori_id', $request->integer('kategori_id'));
            })
            ->when($request->filled('nis'), function ($query) use ($request) {
                $query->where('nis', $request->string('nis'));
            })
            ->when($request->filled('siswa'), function ($query) use ($request) {
                $keyword = trim((string) $request->input('siswa'));

                $query->whereHas('siswa', function ($siswaQuery) use ($keyword) {
                    $siswaQuery
                        ->where('nis', 'like', "%{$keyword}%")
                        ->orWhere('nama', 'like', "%{$keyword}%");
                });
            })
            ->when($request->filled('tanggal'), function ($query) use ($request) {
                $query->whereDate('created_at', $request->string('tanggal'));
            })
            ->when($request->filled('bulan'), function ($query) use ($request) {
                $query->whereMonth('created_at', $request->integer('bulan'));
            })
            ->when($request->filled('tahun'), function ($query) use ($request) {
                $query->whereYear('created_at', $request->integer('tahun'));
            })
            ->latest()
            ->get();

        return response()->json($aspirasis);
    }

    public function update(Request $request, Aspirasi $aspirasi): JsonResponse
    {
        $data = $request->validate([
            'status' => ['required', 'in:Menunggu,Proses,Selesai'],
            'feedback' => ['nullable', 'string'],
        ], [
            'status.required' => 'Status wajib dipilih.',
            'status.in' => 'Status tidak valid.',
            'feedback.string' => 'Feedback harus berupa teks.',
        ]);

        $aspirasi->update($data);
        $aspirasi->load(['kategori', 'siswa']);

        return response()->json($aspirasi);
    }
}
