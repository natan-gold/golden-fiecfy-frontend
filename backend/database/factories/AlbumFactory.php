<?php

namespace Database\Factories;

use App\Models\Albums;
use App\Models\Artist;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<Albums>
 */
class AlbumFactory extends Factory
{
    protected $model = Albums::class;

    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        return [
            'title' => fake()->sentence(3),
            'release_year' => (int) fake()->year(),
            'artist_id' => Artist::factory(),
        ];
    }
}
