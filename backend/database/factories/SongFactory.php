<?php

namespace Database\Factories;

use App\Models\Albums;
use App\Models\Songs;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<Songs>
 */
class SongFactory extends Factory
{
    protected $model = Songs::class;

    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        return [
            'title' => fake()->words(4, true),
            'duration_seconds' => fake()->numberBetween(120, 300),
            'is_explicit' => fake()->boolean(),
            'track_number' => fake()->numberBetween(1, 12),
            // Garante FK válida gerando o Álbum correspondente!
            'album_id' => Albums::factory(),
        ];
    }
}
