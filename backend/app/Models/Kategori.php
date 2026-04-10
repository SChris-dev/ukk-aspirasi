<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Kategori extends Model
{
    use HasFactory;

    protected $fillable = [
        'ket_kategori',
    ];

    public function aspirasis(): HasMany
    {
        return $this->hasMany(Aspirasi::class);
    }
}
