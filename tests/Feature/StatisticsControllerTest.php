<?php

namespace Tests\Feature;

use App\Models\Ad;
use Tests\TestCase;
use Illuminate\Foundation\Testing\RefreshDatabase;

class StatisticsControllerTest extends TestCase
{
    use RefreshDatabase;

    public function test_can_get_statistics(): void
    {
        Ad::factory()->count(3)->create();

        $response = $this->getJson('/api/statistics');

        $response->assertStatus(200)
            ->assertJsonStructure([
                '*' => [
                    'id',
                    'text',
                    'displays',
                    'clicks',
                    'ctr',
                ],
            ]);

        $this->assertCount(3, $response->json());
    }

    public function test_statistics_include_ctr(): void
    {
        $ad = Ad::factory()->create([
            'displays' => 100,
            'clicks' => 25,
        ]);

        $response = $this->getJson('/api/statistics');

        $response->assertStatus(200);
        $this->assertEquals(25.0, $response->json()[0]['ctr']);
    }
} 