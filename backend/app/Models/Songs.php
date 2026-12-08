<?php

namespace App\Models;

use Database\Factories\SongFactory;
use Illuminate\Database\Eloquent\Casts\Attribute;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\BelongsToMany;

class Songs extends Model
{
    use HasFactory;

    protected $table = 'songs';

    protected $fillable = [
        'album_id',
        'title',
        'duration_seconds',
        'is_explicit',
        'track_number',
        'audio_path',
    ];

    protected $casts = [
        'is_explicit' => 'boolean',
        'duration_seconds' => 'integer',
        'track_number' => 'integer',
    ];

    protected $appends = ['duration_formatted'];

    public function album(): BelongsTo
    {
        return $this->belongsTo(Albums::class, 'album_id');
    }

    public function playlists(): BelongsToMany
    {
        return $this->belongsToMany(Playlist::class, 'playlist_song', 'song_id', 'playlist_id')
            ->withTimestamps();
    }

    protected function durationFormatted(): Attribute
    {
        return Attribute::get(function (): string {
            $seconds = max(0, (int) $this->duration_seconds);

            return sprintf('%02d:%02d', intdiv($seconds, 60), $seconds % 60);
        });
    }

    protected static function newFactory(): SongFactory
    {
        return SongFactory::new();
    }
}
