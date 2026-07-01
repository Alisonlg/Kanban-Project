<?php

namespace App\Enums;

class UserRole
{
    const SAT = 1;
    const AUXILIARES = 2;
    const ADMIN = 3;

    public static function values()
    {
        return [
            self::SAT,
            self::AUXILIARES,
            self::ADMIN,
        ];
    }
}
