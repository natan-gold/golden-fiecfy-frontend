<?php

namespace Database\Seeders;

use App\Models\Albums;
use App\Models\Artist;
use App\Models\Playlist;
use App\Models\Songs;
use App\Models\User;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    use WithoutModelEvents;

    /**
     * Seed the application's database.
     */
    public function run(): void
    {
        $testUser = User::factory()->create([
            'name' => 'Test User',
            'email' => 'test@example.com',
        ]);

        $artists = Artist::factory(5)->create();

        $albums = Albums::factory(10)->recycle($artists)->create();

        $songs = Songs::factory(30)->recycle($albums)->create();

        $playlists = Playlist::factory(4)->for($testUser)->create();

        foreach ($playlists as $playlist) {
            $playlist->songs()->attach($songs->random(5)->pluck('id'));
        }
    }
}
