<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Factories\HasFactory;

class Ad extends Model
{
    use HasFactory;

    protected $fillable = [
        'text',
        'image_path',
        'displays',
        'clicks',
    ];

    protected $casts = [
        'displays' => 'integer',
        'clicks' => 'integer',
    ];

    public function getCtrAttribute(): float
    {
        if ($this->displays === 0) {
            return 0.0;
        }
        return round(($this->clicks / $this->displays) * 100, 2);
    }

    public function incrementDisplays(): void
    {
        $this->increment('displays');
    }

    public function incrementClicks(): void
    {
        $this->increment('clicks');
    }
} 