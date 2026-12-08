<?php

namespace App\Http\Controllers;

use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Http;

class DeezerController extends Controller
{
    public function chart(): JsonResponse
    {
        try {
            $response = Http::timeout(8)->get('https://api.deezer.com/chart/0/tracks', [
                'limit' => 12,
            ]);

            if ($response->failed()) {
                return response()->json(['data' => [], 'message' => 'Falha ao consultar a Deezer.'], 502);
            }

            $tracks = $this->mapTracks($response->json('data', []));

            return response()->json(['data' => $tracks], 200);
        } catch (\Throwable $e) {
            return response()->json(['data' => [], 'message' => 'Erro de conexão com a Deezer.'], 502);
        }
    }

    public function search(Request $request): JsonResponse
    {
        $query = trim((string) ($request->query('q') ?? $request->query('search') ?? ''));

        if ($query === '') {
            return $this->chart();
        }

        try {
            $response = Http::timeout(8)->get('https://api.deezer.com/search', [
                'q' => $query,
                'limit' => 15,
            ]);

            if ($response->failed()) {
                return response()->json(['data' => [], 'message' => 'Falha ao buscar na Deezer.'], 502);
            }

            $tracks = $this->mapTracks($response->json('data', []));

            return response()->json(['data' => $tracks], 200);
        } catch (\Throwable $e) {
            return response()->json(['data' => [], 'message' => 'Erro de conexão com a Deezer.'], 502);
        }
    }

    private function mapTracks(array $items): array
    {
        return array_values(array_map(function (array $track): array {
            $seconds = (int) ($track['duration'] ?? 30);

            return [
                'id' => 'deezer-'.($track['id'] ?? uniqid()),
                'deezer_id' => $track['id'] ?? null,
                'source' => 'deezer',
                'title' => $track['title'] ?? 'Faixa sem título',
                'duration_seconds' => $seconds,
                'duration_formatted' => sprintf('%02d:%02d', intdiv($seconds, 60), $seconds % 60),
                'is_explicit' => (bool) ($track['explicit_lyrics'] ?? false),
                'audio_path' => $track['preview'] ?? null,
                'album' => [
                    'id' => $track['album']['id'] ?? null,
                    'title' => $track['album']['title'] ?? '',
                    'cover_img' => $track['album']['cover_medium'] ?? $track['album']['cover'] ?? null,
                    'artist' => [
                        'id' => $track['artist']['id'] ?? null,
                        'name' => $track['artist']['name'] ?? 'Artista Deezer',
                    ],
                ],
            ];
        }, $items));
    }
}
