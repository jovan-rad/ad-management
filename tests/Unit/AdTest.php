<?php

namespace Tests\Unit;

use App\Models\Ad;
use Tests\TestCase;
use Illuminate\Foundation\Testing\RefreshDatabase;

class AdTest extends TestCase
{
    use RefreshDatabase;

    public function test_ad_creation(): void
    {
        $ad = Ad::factory()->create([
            'text' => 'Test Ad',
            'image_path' => 'test.jpg',
            'displays' => 0,
            'clicks' => 0,
        ]);

        $this->assertEquals('Test Ad', $ad->text);
        $this->assertEquals('test.jpg', $ad->image_path);
        $this->assertEquals(0, $ad->displays);
        $this->assertEquals(0, $ad->clicks);
    }

    public function test_ctr_calculation(): void
    {
        $ad = Ad::factory()->create([
            'displays' => 100,
            'clicks' => 25,
        ]);

        $this->assertEquals(25.0, $ad->ctr);

        $ad->displays = 0;
        $this->assertEquals(0.0, $ad->ctr);
    }

    public function test_increment_methods(): void
    {
        $ad = Ad::factory()->create([
            'displays' => 0,
            'clicks' => 0,
        ]);

        $ad->incrementDisplays();
        $this->assertEquals(1, $ad->displays);

        $ad->incrementClicks();
        $this->assertEquals(1, $ad->clicks);
    }
} 