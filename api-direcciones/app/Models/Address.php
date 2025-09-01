<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Address extends Model
{
    protected $table = 'addresses';

    // Campos que se pueden llenar desde el frontend
    protected $fillable = [
        'Calle',
        'Ciudad',
        'Colonia',
        'CodigoPosta',
    ];
}
