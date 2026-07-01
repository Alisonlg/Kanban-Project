<?php

namespace App\Enums;

class BacklogStatus
{
    const BACKLOG = 1;
    const IN_PROGRESS = 2;
    const DONE = 3;

    public static function values()
    {
        return [
            self::BACKLOG,
            self::IN_PROGRESS,
            self::DONE,
        ];
    }
}
