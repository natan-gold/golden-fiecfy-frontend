<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class PlaylistResource extends JsonResource
{
    public function toArray(Request $request): array
    {
        $totalSeconds = $this->relationLoaded('songs')
            ? (int) $this->songs->sum('duration_seconds')
            : 0;

        return [
            'id' => $this->id,
            'name' => $this->name,
            'songs_count' => $this->whenLoaded('songs', fn () => $this->songs->count()),
            'total_duration_seconds' => $this->whenLoaded('songs', fn () => $totalSeconds),
            'total_duration_formatted' => $this->whenLoaded(
                'songs',
                fn () => sprintf('%02d:%02d', intdiv($totalSeconds, 60), $totalSeconds % 60)
            ),
            'songs' => SongResource::collection($this->whenLoaded('songs')),
            'created_at' => $this->created_at?->toISOString(),
            'deleted_at' => $this->whenNotNull($this->deleted_at?->toISOString()),
        ];
    }
}
