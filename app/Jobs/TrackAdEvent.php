<?php

namespace App\Jobs;

use App\Models\Ad;
use Illuminate\Bus\Queueable;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Foundation\Bus\Dispatchable;
use Illuminate\Queue\InteractsWithQueue;
use Illuminate\Queue\SerializesModels;

class TrackAdEvent implements ShouldQueue
{
    use Dispatchable, InteractsWithQueue, Queueable, SerializesModels;

    protected $ad;
    protected $eventType;

    /**
     * Create a new job instance.
     */
    public function __construct(Ad $ad, string $eventType)
    {
        $this->ad = $ad;
        $this->eventType = $eventType;
    }

    /**
     * Execute the job.
     */
    public function handle(): void
    {
        if ($this->eventType === 'impression') {
            $this->ad->incrementDisplays();
        } else {
            $this->ad->incrementClicks();
        }
    }
} 