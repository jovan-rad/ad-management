<?php

namespace Database\Factories;

use App\Models\Ad;
use Illuminate\Database\Eloquent\Factories\Factory;

class AdFactory extends Factory
{
    protected $model = Ad::class;

    public function definition(): array
    {
        return [
            'text' => $this->faker->sentence(3),
            'image_path' => 'ads/' . $this->faker->uuid . '.jpg',
            'displays' => $this->faker->numberBetween(0, 1000),
            'clicks' => $this->faker->numberBetween(0, 100),
        ];
    }
} 