<?php

namespace Database\Factories;

use App\Models\Artist;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<Artist>
 */
class ArtistFactory extends Factory
{
    protected $model = Artist::class;

    public function definition(): array
    {
        return [
            'name' => fake()->name(),
            'genre' => fake()->randomElement(['Pop', 'Rock', 'Hip-Hop', 'R&B', 'Eletrônica', 'MPB', 'Jazz']),
            'profile_pic_url' => 'default.jpg',
        ];
    }
}
