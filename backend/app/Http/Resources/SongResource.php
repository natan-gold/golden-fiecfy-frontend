<?php

namespace App\Http\Resources;

use App\Http\Resources\Concerns\FormatsMediaUrl;
use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class SongResource extends JsonResource
{
    use FormatsMediaUrl;

    public function toArray(Request $request): array
    {
        return [
            'id' => $this->id,
            'title' => $this->title,
            'duration_seconds' => $this->duration_seconds,
            'duration_formatted' => $this->duration_formatted,
            'is_explicit' => (bool) $this->is_explicit,
            'track_number' => $this->track_number,
            'audio_path' => $this->resolveMediaUrl($this->audio_path),
            'album_id' => $this->album_id,
            'album' => new AlbumResource($this->whenLoaded('album')),
        ];
    }
}
