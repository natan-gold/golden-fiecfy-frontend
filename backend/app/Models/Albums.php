<?php

namespace App\Models;

use Database\Factories\AlbumFactory;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Database\Eloquent\SoftDeletes;

class Albums extends Model
{
    use HasFactory, SoftDeletes;

    // Força o Laravel a usar a tabela 'albums'
    protected $table = 'albums';

    protected $fillable = [
        'artist_id',
        'title',
        'release_year',
        'cover_img',
    ];

    public function artist(): BelongsTo
    {
        return $this->belongsTo(Artist::class, 'artist_id');
    }

    public function songs(): HasMany
    {
        return $this->hasMany(Songs::class, 'album_id');
    }

    protected static function newFactory(): AlbumFactory
    {
        return AlbumFactory::new();
    }
}
