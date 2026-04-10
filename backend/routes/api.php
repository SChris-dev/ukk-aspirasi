<?php

use App\Http\Controllers\AdminAspirasiController;
use App\Http\Controllers\AspirasiController;
use App\Http\Controllers\AuthController;
use App\Http\Controllers\KategoriController;
use Illuminate\Support\Facades\Route;

Route::post('/login', [AuthController::class, 'login']);
Route::post('/register-siswa', [AuthController::class, 'registerSiswa']);
Route::get('/kategori', [KategoriController::class, 'index']);

Route::middleware('auth:sanctum')->group(function () {
    Route::post('/logout', [AuthController::class, 'logout']);
    Route::get('/user', [AuthController::class, 'user']);

    Route::post('/aspirasi', [AspirasiController::class, 'store']);
    Route::get('/aspirasi/me', [AspirasiController::class, 'myAspirations']);
    Route::get('/aspirasi/{aspirasi}', [AspirasiController::class, 'show']);

    Route::middleware('admin')->prefix('admin')->group(function () {
        Route::get('/aspirasi', [AdminAspirasiController::class, 'index']);
        Route::put('/aspirasi/{aspirasi}', [AdminAspirasiController::class, 'update']);
        Route::post('/kategori', [KategoriController::class, 'store']);
        Route::put('/kategori/{kategori}', [KategoriController::class, 'update']);
        Route::delete('/kategori/{kategori}', [KategoriController::class, 'destroy']);
    });
});
