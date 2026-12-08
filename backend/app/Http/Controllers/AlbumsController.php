<?php

namespace App\Http\Controllers;

use App\Http\Controllers\Concerns\HandlesFileUpload;
use App\Http\Requests\StoreAlbumRequest;
use App\Http\Requests\UpdateAlbumRequest;
use App\Http\Resources\AlbumResource;
use App\Models\Albums;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\AnonymousResourceCollection;

class AlbumsController extends Controller
{
    use HandlesFileUpload;

    public function index(Request $request): AnonymousResourceCollection
    {
        $search = $request->query('search') ?? $request->query('q');

        $albums = Albums::with(['artist', 'songs'])
            ->when($search, fn ($query) => $query->where('title', 'like', "%{$search}%"))
            ->paginate(15);

        return AlbumResource::collection($albums);
    }

    public function store(StoreAlbumRequest $request): JsonResponse
    {
        $data = $request->validated();
        if ($request->hasFile('cover_img')) {
            $data['cover_img'] = $this->resolveUploadedPath($request, 'cover_img', 'covers');
        }

        $album = Albums::create($data);
        $album->load(['artist', 'songs']);

        return (new AlbumResource($album))
            ->response()
            ->setStatusCode(201);
    }

    public function show(int $id): AlbumResource
    {
        $album = Albums::with(['artist', 'songs'])->findOrFail($id);

        return new AlbumResource($album);
    }

    public function update(UpdateAlbumRequest $request, int $id): AlbumResource
    {
        $album = Albums::findOrFail($id);
        $data = $request->validated();
        if ($request->hasFile('cover_img')) {
            $data['cover_img'] = $this->resolveUploadedPath($request, 'cover_img', 'covers', $album->cover_img);
        }

        $album->update($data);
        $album->load(['artist', 'songs']);

        return new AlbumResource($album);
    }

    public function destroy(int $id): JsonResponse
    {
        $album = Albums::findOrFail($id);
        $album->delete();

        return response()->json(['message' => 'Álbum removido com sucesso'], 200);
    }
}
