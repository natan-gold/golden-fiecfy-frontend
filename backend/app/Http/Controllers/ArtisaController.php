<?php

namespace App\Http\Controllers;

use App\Http\Controllers\Concerns\HandlesFileUpload;
use App\Http\Requests\StoreArtistRequest;
use App\Http\Requests\UpdateArtistRequest;
use App\Http\Resources\ArtistResource;
use App\Models\Artist;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\AnonymousResourceCollection;

class ArtisaController extends Controller
{
    use HandlesFileUpload;

    public function index(Request $request): AnonymousResourceCollection
    {
        $search = $request->query('search') ?? $request->query('q');

        $artists = Artist::with('albums')
            ->when($search, fn ($query) => $query->where('name', 'like', "%{$search}%"))
            ->paginate(15);

        return ArtistResource::collection($artists);
    }

    public function store(StoreArtistRequest $request): JsonResponse
    {
        $data = $request->validated();
        if ($request->hasFile('profile_pic_url')) {
            $data['profile_pic_url'] = $this->resolveUploadedPath($request, 'profile_pic_url', 'artists');
        }

        $artist = Artist::create($data);

        return (new ArtistResource($artist))
            ->response()
            ->setStatusCode(201);
    }

    public function show(int $id): ArtistResource
    {
        $artist = Artist::with('albums.songs')->findOrFail($id);

        return new ArtistResource($artist);
    }

    public function update(UpdateArtistRequest $request, int $id): ArtistResource
    {
        $artist = Artist::findOrFail($id);
        $data = $request->validated();
        if ($request->hasFile('profile_pic_url')) {
            $data['profile_pic_url'] = $this->resolveUploadedPath($request, 'profile_pic_url', 'artists', $artist->profile_pic_url);
        }

        $artist->update($data);

        return new ArtistResource($artist);
    }

    public function destroy(int $id): JsonResponse
    {
        $artist = Artist::findOrFail($id);
        $this->deletePublicFile($artist->profile_pic_url);
        $artist->delete();

        return response()->json(['message' => 'Artista removido com sucesso'], 200);
    }
}
