<?php

namespace App\Http\Controllers;

use App\Models\Ad;
use App\Jobs\TrackAdEvent;
use Illuminate\Http\Request;
use Illuminate\Http\JsonResponse;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Facades\Validator;
use ZipArchive;

class AdController extends Controller
{
    public function store(Request $request): JsonResponse
    {
        $validator = Validator::make($request->all(), [
            'text' => 'required|string',
            'image' => 'required|image|max:2048',
        ]);

        if ($validator->fails()) {
            return response()->json(['errors' => $validator->errors()], 422);
        }

        $imagePath = $request->file('image')->store('ads', 'public');
        $fullImageUrl = url(Storage::url($imagePath));
        $apiBaseUrl = url('/api');

        $ad = Ad::create([
            'text' => $request->text,
            'image_path' => $fullImageUrl,
        ]);

        $html = <<<HTML
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Advertisement</title>
    <style>
        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
        }

        body {
            font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, 'Open Sans', 'Helvetica Neue', sans-serif;
            line-height: 1.6;
            color: #333;
            background-color: #f8f9fa;
            padding: 20px;
        }

        .ad-container {
            max-width: 800px;
            margin: 0 auto;
            background: white;
            border-radius: 12px;
            box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
            overflow: hidden;
            transition: transform 0.3s ease;
        }

        .ad-container:hover {
            transform: translateY(-5px);
        }

        .ad-image-container {
            position: relative;
            width: 100%;
            padding-top: 56.25%;
            overflow: hidden;
        }

        .ad-image {
            position: absolute;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            object-fit: cover;
            cursor: pointer;
            transition: transform 0.3s ease;
        }

        .ad-image:hover {
            transform: scale(1.05);
        }

        .ad-content {
            padding: 24px;
        }

        .ad-text {
            font-size: 1.1rem;
            color: #2d3748;
            margin-bottom: 16px;
        }

        .ad-footer {
            display: flex;
            justify-content: space-between;
            align-items: center;
            padding: 16px 24px;
            background-color: #f8f9fa;
            border-top: 1px solid #e2e8f0;
        }

        .ad-stats {
            display: flex;
            gap: 16px;
            color: #718096;
            font-size: 0.9rem;
        }

        .stat-item {
            display: flex;
            align-items: center;
            gap: 4px;
        }

        .stat-icon {
            width: 16px;
            height: 16px;
            fill: currentColor;
        }
    </style>
</head>
<body>
    <div class="ad-container">
        <div class="ad-image-container">
            <img src="{$fullImageUrl}" alt="{$request->text}" id="ad-image" class="ad-image">
        </div>
        <div class="ad-content">
            <p class="ad-text">{$request->text}</p>
        </div>
    </div>
    <script src="scripts.js"></script>
</body>
</html>
HTML;

        $js = <<<JS
let impressionCount = 0;
let clickCount = 0;

document.getElementById('ad-image').addEventListener('click', function() {
    fetch('{$apiBaseUrl}/ads/{$ad->id}/track/click', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        }
    });
});

window.addEventListener('load', function() {
    fetch('{$apiBaseUrl}/ads/{$ad->id}/track/impression', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        }
    });
});
JS;

        Storage::disk('public')->put("ads/{$ad->id}/index.html", $html);
        Storage::disk('public')->put("ads/{$ad->id}/scripts.js", $js);

        return response()->json([
            'ad' => $ad,
            'html_url' => Storage::url("ads/{$ad->id}/index.html")
        ], 201);
    }

    public function track(Request $request, Ad $ad, string $type): JsonResponse
    {
        if (!in_array($type, ['impression', 'click'])) {
            return response()->json(['error' => 'Invalid tracking type'], 400);
        }

        TrackAdEvent::dispatch($ad, $type);

        return response()->json(['success' => true]);
    }

    public function getAd(Ad $ad): JsonResponse
    {
        return response()->json([
            'id' => $ad->id,
            'text' => $ad->text,
            'image_url' => $ad->image_path,
        ]);
    }

    public function download(Ad $ad)
    {
        $zip = new ZipArchive();
        $zipFileName = storage_path("app/public/ads/{$ad->id}/ad.zip");
        
        if ($zip->open($zipFileName, ZipArchive::CREATE | ZipArchive::OVERWRITE) === TRUE) {
            $htmlPath = storage_path("app/public/ads/{$ad->id}/index.html");
            $jsPath = storage_path("app/public/ads/{$ad->id}/scripts.js");
            
            if (!file_exists($htmlPath) || !file_exists($jsPath)) {
                $zip->close();
                unlink($zipFileName);
                return response()->json(['error' => 'Failed to create zip file'], 500);
            }
            
            $zip->addFile($htmlPath, 'index.html');
            $zip->addFile($jsPath, 'scripts.js');
            
            $zip->close();
            
            return response()->download($zipFileName, "ad-{$ad->id}.zip")->deleteFileAfterSend(true);
        }
        
        return response()->json(['error' => 'Failed to create zip file'], 500);
    }
} 