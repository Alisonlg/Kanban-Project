<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Board extends Model
{
    protected $fillable = [
        'nome',
        'role_id'
    ];

    public function backlogs()
    {
        return $this->hasMany(Backlog::class);
    }
}
