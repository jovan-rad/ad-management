<?php

namespace App\Http\Controllers;

use App\Models\Ad;
use Illuminate\Http\JsonResponse;

class StatisticsController extends Controller
{
    public function index(): JsonResponse
    {
        $statistics = Ad::select([
            'id',
            'text',
            'displays',
            'clicks',
        ])->get()->map(function ($ad) {
            return [
                'id' => $ad->id,
                'text' => $ad->text,
                'displays' => $ad->displays,
                'clicks' => $ad->clicks,
                'ctr' => $ad->ctr,
            ];
        });

        return response()->json($statistics);
    }
}