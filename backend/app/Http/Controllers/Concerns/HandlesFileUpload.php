<?php

namespace App\Http\Controllers\Concerns;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;

trait HandlesFileUpload
{
    protected function resolveUploadedPath(
        Request $request,
        string $field,
        string $directory,
        ?string $currentPath = null
    ): ?string {
        if (! $request->hasFile($field)) {
            return $currentPath;
        }

        $this->deletePublicFile($currentPath);

        return $request->file($field)->store($directory, 'public');
    }

    protected function deletePublicFile(?string $path): void
    {
        if (! $path || $path === 'default.jpg' || str_starts_with($path, 'http://') || str_starts_with($path, 'https://')) {
            return;
        }

        Storage::disk('public')->delete($path);
    }
}
