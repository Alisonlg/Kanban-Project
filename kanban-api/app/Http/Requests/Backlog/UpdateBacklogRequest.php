<?php

namespace App\Http\Requests\Backlog;

use App\Enums\BacklogStatus;
use Illuminate\Contracts\Validation\ValidationRule;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class UpdateBacklogRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        return [
            'board_id' => ['exists:boards,id'],
            'titulo' => ['string'],
            'descricao' => ['nullable', 'string'],
            'ordem' => ['nullable', 'integer'],
            'status' => [Rule::in(BacklogStatus::values())],
        ];
    }
}
