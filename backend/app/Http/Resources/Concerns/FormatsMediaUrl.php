<?php

namespace App\Http\Resources\Concerns;

use Illuminate\Support\Facades\Storage;

trait FormatsMediaUrl
{
    protected function resolveMediaUrl(?string $path): ?string
    {
        if (! $path) {
            return null;
        }

        if ($path === 'default.jpg' || str_starts_with($path, 'http://') || str_starts_with($path, 'https://') || str_starts_with($path, '/')) {
            return $path;
        }

        return Storage::disk('public')->url($path);
    }
}
