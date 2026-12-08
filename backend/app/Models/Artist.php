<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Artist extends Model
{
    use HasFactory;

    protected $fillable = [
        'name',
        'genre',
        'profile_pic_url',
    ];

    public function albums(): HasMany
    {
        return $this->hasMany(Albums::class, 'artist_id');
    }
}
