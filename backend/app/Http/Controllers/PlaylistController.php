<?php

namespace App\Http\Controllers;

use App\Http\Requests\PlaylistSongRequest;
use App\Http\Requests\StorePlaylistRequest;
use App\Http\Requests\UpdatePlaylistRequest;
use App\Http\Resources\PlaylistResource;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\AnonymousResourceCollection;

class PlaylistController extends Controller
{
    // GET /api/playlists: só as playlists do usuário logado
    public function index(Request $request): AnonymousResourceCollection
    {
        $search = $request->query('search') ?? $request->query('q');

        $playlists = $request->user()
            ->playlists()
            ->with('songs.album.artist')
            ->when($search, fn ($query) => $query->where('name', 'like', "%{$search}%"))
            ->paginate(15);

        return PlaylistResource::collection($playlists);
    }

    // GET /api/playlists/trash: playlists na lixeira virtual (SoftDeletes)
    public function trash(Request $request): AnonymousResourceCollection
    {
        $playlists = $request->user()
            ->playlists()
            ->onlyTrashed()
            ->with('songs.album.artist')
            ->paginate(15);

        return PlaylistResource::collection($playlists);
    }

    public function show(Request $request, int $id): PlaylistResource
    {
        $playlist = $request->user()
            ->playlists()
            ->with('songs.album.artist')
            ->findOrFail($id);

        return new PlaylistResource($playlist);
    }

    // POST /api/playlists: cria a playlist já com o user_id do dono do token
    public function store(StorePlaylistRequest $request): JsonResponse
    {
        $playlist = $request->user()->playlists()->create($request->validated());

        return (new PlaylistResource($playlist))
            ->response()
            ->setStatusCode(201);
    }

    public function update(UpdatePlaylistRequest $request, int $id): PlaylistResource
    {
        $playlist = $request->user()
            ->playlists()
            ->findOrFail($id);

        $playlist->update($request->validated());
        $playlist->load('songs.album.artist');

        return new PlaylistResource($playlist);
    }

    // DELETE /api/playlists/{id}
    public function destroy(Request $request, int $id): JsonResponse
    {
        // Busca SÓ entre as playlists do usuário logado. De outro dono = 404.
        $playlist = $request->user()
            ->playlists()
            ->findOrFail($id);

        $playlist->delete();

        return response()->json(['message' => "Playlist {$id} movida para a lixeira!"], 200);
    }

    // POST /api/playlists/{id}/restore: restaura playlist da lixeira virtual
    public function restore(Request $request, int $id): PlaylistResource
    {
        $playlist = $request->user()
            ->playlists()
            ->onlyTrashed()
            ->findOrFail($id);

        $playlist->restore();
        $playlist->load('songs.album.artist');

        return new PlaylistResource($playlist);
    }

    // POST /api/playlists/{id}/songs
    public function addSong(PlaylistSongRequest $request, int $id): PlaylistResource
    {
        $playlist = $request->user()
            ->playlists()
            ->findOrFail($id);

        $playlist->songs()->syncWithoutDetaching([$request->validated('song_id')]);
        $playlist->load('songs.album.artist');

        return new PlaylistResource($playlist);
    }

    // DELETE /api/playlists/{id}/songs/{songId}
    public function removeSong(Request $request, int $id, int $songId): PlaylistResource
    {
        $playlist = $request->user()
            ->playlists()
            ->findOrFail($id);

        $playlist->songs()->detach($songId);
        $playlist->load('songs.album.artist');

        return new PlaylistResource($playlist);
    }
}
