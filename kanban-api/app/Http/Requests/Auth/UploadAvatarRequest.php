<?php

namespace App\Http\Requests\Auth;

use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;
use App\Enums\UserRole;

class UploadAvatarRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        return [
            'avatar' => ['required', 'image', 'mimes:jpeg,png,jpg', 'max:2048'],
        ];
    }

    public function messages(): array
    {
        return [
            'avatar.required' => 'Foto é obrigatória',
            'avatar.image' => 'Foto deve ser uma imagem',
            'avatar.mimes' => 'Foto deve ser um arquivo do tipo: jpeg, png, jpg',
            'avatar.max' => 'Foto deve ter no máximo 2MB',
        ];
    }
}
