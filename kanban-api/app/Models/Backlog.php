<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Backlog extends Model
{
    protected $fillable = [
        'board_id',
        'titulo',
        'descricao',
        'ordem',
        'status'
    ];

    public function Board()
    {
        return $this->belongsTo(Board::class);
    }
}
