<?php

namespace Tests\Feature;

use App\Models\Ad;
use Tests\TestCase;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\Storage;
use Illuminate\Foundation\Testing\RefreshDatabase;

class AdControllerTest extends TestCase
{
    use RefreshDatabase;

    public function test_can_create_ad(): void
    {
        Storage::fake('public');

        $response = $this->postJson('/api/ads', [
            'text' => 'Test Ad',
            'image' => UploadedFile::fake()->image('test.jpg'),
        ]);

        $response->assertStatus(201)
            ->assertJsonStructure([
                'ad' => [
                    'id',
                    'text',
                    'image_path',
                    'created_at',
                    'updated_at'
                ],
                'html_url'
            ]);

        $adId = $response->json('ad.id');
        $this->assertTrue(Storage::disk('public')->exists("ads/{$adId}/index.html"));
        $this->assertTrue(Storage::disk('public')->exists("ads/{$adId}/scripts.js"));
    }

    public function test_can_track_impression(): void
    {
        $ad = Ad::factory()->create(['displays' => 0]);

        $response = $this->postJson("/api/ads/{$ad->id}/track/impression");

        $response->assertStatus(200)
            ->assertJson(['success' => true]);

        $this->assertEquals(1, $ad->fresh()->displays);
    }

    public function test_can_track_click(): void
    {
        $ad = Ad::factory()->create(['clicks' => 0]);

        $response = $this->postJson("/api/ads/{$ad->id}/track/click");

        $response->assertStatus(200)
            ->assertJson(['success' => true]);

        $this->assertEquals(1, $ad->fresh()->clicks);
    }

    public function test_invalid_tracking_type(): void
    {
        $ad = Ad::factory()->create();

        $response = $this->postJson("/api/ads/{$ad->id}/track/invalid");

        $response->assertStatus(400)
            ->assertJson(['error' => 'Invalid tracking type']);
    }

    public function test_can_get_ad(): void
    {
        $ad = Ad::factory()->create();

        $response = $this->getJson("/api/ads/{$ad->id}");

        $response->assertStatus(200)
            ->assertJsonStructure([
                'id',
                'text',
                'image_url'
            ]);
    }

    public function test_can_download_ad_files(): void
    {
        Storage::fake('public');
        $ad = Ad::factory()->create(['displays' => 0]);

        Storage::disk('public')->put("ads/{$ad->id}/index.html", '<html>Test</html>');
        Storage::disk('public')->put("ads/{$ad->id}/scripts.js", 'console.log("test");');

        $response = $this->get("/api/ads/{$ad->id}/download");

        $response->assertStatus(200)
            ->assertHeader('Content-Type', 'application/zip')
            ->assertHeader('Content-Disposition', "attachment; filename=ad-{$ad->id}.zip");
    }
} 