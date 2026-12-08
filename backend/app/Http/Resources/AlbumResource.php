<?php

namespace App\Http\Resources;

use App\Http\Resources\Concerns\FormatsMediaUrl;
use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class AlbumResource extends JsonResource
{
    use FormatsMediaUrl;

    public function toArray(Request $request): array
    {
        return [
            'id' => $this->id,
            'title' => $this->title,
            'release_year' => $this->release_year,
            'cover_img' => $this->resolveMediaUrl($this->cover_img),
            'artist_id' => $this->artist_id,
            'artist' => new ArtistResource($this->whenLoaded('artist')),
            'songs_count' => $this->whenLoaded('songs', fn () => $this->songs->count()),
            'songs' => SongResource::collection($this->whenLoaded('songs')),
            'created_at' => $this->created_at?->toISOString(),
        ];
    }
}
