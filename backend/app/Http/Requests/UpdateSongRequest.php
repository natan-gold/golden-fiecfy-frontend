<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class UpdateSongRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        return [
            'album_id' => ['sometimes', 'required', 'integer', 'exists:albums,id'],
            'title' => ['sometimes', 'required', 'string', 'max:255'],
            'duration_seconds' => ['sometimes', 'required', 'integer', 'min:1'],
            'is_explicit' => ['sometimes', 'boolean'],
            'track_number' => ['sometimes', 'integer', 'min:1'],
            'audio_path' => $this->hasFile('audio_path')
                ? ['nullable', 'file', 'mimes:mp3,wav,ogg,m4a', 'max:15360']
                : ['nullable', 'string', 'max:255'],
        ];
    }
}
