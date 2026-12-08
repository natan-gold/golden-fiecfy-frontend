<?php

use App\Http\Controllers\AlbumsController;
use App\Http\Controllers\ArtisaController;
use App\Http\Controllers\AuthController;
use App\Http\Controllers\DeezerController;
use App\Http\Controllers\MusicaController;
use App\Http\Controllers\PlaylistController;
use Illuminate\Support\Facades\Route;

// ===================== PÚBLICAS (sem token) =====================

Route::post('/register', [AuthController::class, 'register']);
Route::post('/login', [AuthController::class, 'login']);

Route::prefix('musicas')->group(function () {
    Route::get('/', [MusicaController::class, 'index']);
    Route::get('/{id}', [MusicaController::class, 'show']);
});

Route::prefix('artistas')->group(function () {
    Route::get('/', [ArtisaController::class, 'index']);
    Route::get('/{id}', [ArtisaController::class, 'show']);
});

Route::prefix('albums')->group(function () {
    Route::get('/', [AlbumsController::class, 'index']);
    Route::get('/{id}', [AlbumsController::class, 'show']);
});

Route::prefix('deezer')->group(function () {
    Route::get('/chart', [DeezerController::class, 'chart']);
    Route::get('/search', [DeezerController::class, 'search']);
});

// ===================== PROTEGIDAS (exigem Bearer token) =====================

Route::middleware('auth:sanctum')->group(function () {
    Route::get('/me', [AuthController::class, 'me']);
    Route::post('/logout', [AuthController::class, 'logout']);

    Route::prefix('musicas')->group(function () {
        Route::post('/', [MusicaController::class, 'store']);
        Route::put('/{id}', [MusicaController::class, 'update']);
        Route::delete('/{id}', [MusicaController::class, 'destroy']);
    });

    Route::prefix('artistas')->group(function () {
        Route::post('/', [ArtisaController::class, 'store']);
        Route::put('/{id}', [ArtisaController::class, 'update']);
        Route::delete('/{id}', [ArtisaController::class, 'destroy']);
    });

    Route::prefix('albums')->group(function () {
        Route::post('/', [AlbumsController::class, 'store']);
        Route::put('/{id}', [AlbumsController::class, 'update']);
        Route::delete('/{id}', [AlbumsController::class, 'destroy']);
    });

    Route::prefix('playlists')->group(function () {
        Route::get('/', [PlaylistController::class, 'index']);
        Route::get('/trash', [PlaylistController::class, 'trash']);
        Route::post('/', [PlaylistController::class, 'store']);
        Route::get('/{id}', [PlaylistController::class, 'show']);
        Route::put('/{id}', [PlaylistController::class, 'update']);
        Route::delete('/{id}', [PlaylistController::class, 'destroy']);
        Route::post('/{id}/restore', [PlaylistController::class, 'restore']);
        Route::post('/{id}/songs', [PlaylistController::class, 'addSong']);
        Route::delete('/{id}/songs/{songId}', [PlaylistController::class, 'removeSong']);
    });
});
