<?php

namespace App\Http\Requests\Auth;

use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;
use App\Enums\UserRole;

class ProfileRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        return [
            'name' => ['string', 'max:255'],
            'email' => ['email', 'max:255', Rule::unique('users', 'email')->ignore($this->user()->id ?? null)],
            'password' => ['min:6'],
            'role_id' => [Rule::in(UserRole::values())],
        ];
    }

    public function messages(): array
    {
        return [
            'email.email' => 'Email inválido',
            'email.unique' => 'Email já cadastrado',
            'password.min' => 'Senha deve ter no mínimo 6 caracteres',
            'role_id.in' => 'Cargo inválido',
        ];
    }
}
