<?php

namespace App\Http\Controllers;

use App\Models\Admin;
use App\Models\Siswa;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;
use Illuminate\Validation\ValidationException;

class AuthController extends Controller
{
    public function login(Request $request): JsonResponse
    {
        $credentials = $request->validate([
            'identifier' => ['required', 'string'],
            'password' => ['required', 'string'],
        ], [
            'identifier.required' => 'NIS atau username wajib diisi.',
            'password.required' => 'Password wajib diisi.',
        ]);

        $isSiswa = preg_match('/^\d+$/', $credentials['identifier']) === 1;

        if ($isSiswa) {
            $user = Siswa::find($credentials['identifier']);
            $role = 'siswa';
        } else {
            $user = Admin::where('username', $credentials['identifier'])->first();
            $role = 'admin';
        }

        if (! $user || ! Hash::check($credentials['password'], $user->password)) {
            return response()->json([
                'message' => 'Kredensial tidak valid.',
            ], 401);
        }

        $token = $user->createToken('auth-token')->plainTextToken;

        return response()->json([
            'token' => $token,
            'role' => $role,
            'user' => $user,
        ]);
    }

    public function registerSiswa(Request $request): JsonResponse
    {
        $data = $request->validate([
            'nis' => ['required', 'digits:10', 'unique:siswas,nis'],
            'nama' => ['required', 'string', 'max:100'],
            'kelas' => ['required', 'string', 'max:10'],
            'password' => ['required', 'string', 'min:6', 'confirmed'],
        ], [
            'nis.required' => 'NIS wajib diisi.',
            'nis.digits' => 'NIS harus terdiri dari 10 digit.',
            'nis.unique' => 'NIS sudah terdaftar.',
            'nama.required' => 'Nama lengkap wajib diisi.',
            'nama.max' => 'Nama lengkap maksimal 100 karakter.',
            'kelas.required' => 'Kelas wajib diisi.',
            'kelas.max' => 'Kelas maksimal 10 karakter.',
            'password.required' => 'Password wajib diisi.',
            'password.min' => 'Password minimal 6 karakter.',
            'password.confirmed' => 'Konfirmasi password tidak cocok.',
        ]);

        $siswa = Siswa::create($data);
        $token = $siswa->createToken('auth-token')->plainTextToken;

        return response()->json([
            'token' => $token,
            'role' => 'siswa',
            'user' => $siswa,
        ], 201);
    }

    public function logout(Request $request): JsonResponse
    {
        $request->user()?->currentAccessToken()?->delete();

        return response()->json([
            'message' => 'Berhasil logout.',
        ]);
    }

    public function user(Request $request): JsonResponse
    {
        $user = $request->user();

        if (! $user) {
            throw ValidationException::withMessages([
                'user' => ['Pengguna tidak ditemukan.'],
            ]);
        }

        return response()->json([
            'role' => $user instanceof Admin ? 'admin' : 'siswa',
            'user' => $user,
        ]);
    }
}
