<?php

namespace App\Http\Requests\Backlog;

use App\Enums\BacklogStatus;
use Illuminate\Contracts\Validation\ValidationRule;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class StoreBacklogRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        return [
            'board_id' => ['required', 'exists:boards,id'],
            'titulo' => ['required', 'string'],
            'descricao' => ['nullable', 'string'],
            'ordem' => ['nullable', 'integer'],
            'status' => [Rule::in(BacklogStatus::values())],
        ];
    }
}
