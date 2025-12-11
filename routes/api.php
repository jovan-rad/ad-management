<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\AdController;
use App\Http\Controllers\StatisticsController;

Route::prefix('ads')->group(function () {
    Route::post('/', [AdController::class, 'store']);
    Route::get('/{ad}', [AdController::class, 'getAd']);
    Route::post('/{ad}/track/{type}', [AdController::class, 'track']);
    Route::get('/{ad}/download', [AdController::class, 'download']);
});

Route::get('/statistics', [StatisticsController::class, 'index']);