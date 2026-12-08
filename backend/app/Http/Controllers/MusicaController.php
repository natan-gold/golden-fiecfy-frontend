<?php

namespace App\Http\Controllers;

use App\Http\Controllers\Concerns\HandlesFileUpload;
use App\Http\Requests\StoreSongRequest;
use App\Http\Requests\UpdateSongRequest;
use App\Http\Resources\SongResource;
use App\Models\Songs;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\AnonymousResourceCollection;

class MusicaController extends Controller
{
    use HandlesFileUpload;

    public function index(Request $request): AnonymousResourceCollection
    {
        $search = $request->query('search') ?? $request->query('q');

        $songs = Songs::with('album.artist')
            ->when($search, fn ($query) => $query->where('title', 'like', "%{$search}%"))
            ->paginate(15);

        return SongResource::collection($songs);
    }

    public function store(StoreSongRequest $request): JsonResponse
    {
        $data = $request->validated();
        if ($request->hasFile('audio_path')) {
            $data['audio_path'] = $this->resolveUploadedPath($request, 'audio_path', 'songs');
        }

        $song = Songs::create($data);
        $song->load('album.artist');

        return (new SongResource($song))
            ->response()
            ->setStatusCode(201);
    }

    public function show(int $id): SongResource
    {
        $song = Songs::with('album.artist')->findOrFail($id);

        return new SongResource($song);
    }

    public function update(UpdateSongRequest $request, int $id): SongResource
    {
        $song = Songs::findOrFail($id);
        $data = $request->validated();
        if ($request->hasFile('audio_path')) {
            $data['audio_path'] = $this->resolveUploadedPath($request, 'audio_path', 'songs', $song->audio_path);
        }

        $song->update($data);
        $song->load('album.artist');

        return new SongResource($song);
    }

    public function destroy(int $id): JsonResponse
    {
        $song = Songs::findOrFail($id);
        $this->deletePublicFile($song->audio_path);
        $song->delete();

        return response()->json(['message' => 'Música removida com sucesso'], 200);
    }
}
