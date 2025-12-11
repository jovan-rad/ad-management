<template>
  <div class="ad-display">
    <div v-if="ad" class="ad-content">
      <h2 class="ad-title">{{ ad.text }}</h2>
      <div class="ad-image-container">
        <img
          :src="ad.image_url"
          :alt="ad.text"
          class="ad-image"
          @click="handleImageClick"
          @load="trackImpression"
        />
        <button class="download-button" @click="handleDownload" :disabled="isDownloading">
          <svg
            v-if="isDownloading"
            class="loading-icon"
            fill="none"
            viewBox="0 0 24 24"
          >
            <circle
              class="loading-circle"
              cx="12"
              cy="12"
              r="10"
              stroke="currentColor"
              stroke-width="4"
            ></circle>
            <path
              class="loading-path"
              fill="currentColor"
              d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
            ></path>
          </svg>
          {{ isDownloading ? 'Downloading...' : 'Download' }}
        </button>
      </div>
    </div>
    <div v-else class="ad-loading">
      Loading advertisement...
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue';
import { useRoute } from 'vue-router';
import { AdService } from '../services/ad';
import type { Ad } from '../types';


const route = useRoute();
const ad = ref<Ad | null>(null);
const isDownloading = ref(false);

const fetchAd = async () => {
  try {
    const data = await AdService.getAd(parseInt(route.params.id as string));
    ad.value = data;
  } catch (error) {
    console.error('Error fetching ad:', error);
  }
};

const trackImpression = async () => {
  try {
    await AdService.trackImpression(ad.value!.id);
  } catch (error) {
    console.error('Error tracking impression:', error);
  }
};

const handleImageClick = async () => {
  try {
    await AdService.trackClick(ad.value!.id);
  } catch (error) {
    console.error('Error tracking click:', error);
  }
};

const handleDownload = async () => {
  try {
    isDownloading.value = true;
    const data = await AdService.downloadAd(ad.value!.id);
    
    const url = window.URL.createObjectURL(new Blob([data]));
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', `ad-${ad.value!.id}.zip`);
    document.body.appendChild(link);
    link.click();
    link.remove();
    window.URL.revokeObjectURL(url);
  } catch (error) {
    console.error('Error downloading files:', error);
  } finally {
    isDownloading.value = false;
  }
};

onMounted(fetchAd);
</script>

<style scoped>
.ad-display {
  max-width: 42rem;
  margin: 0 auto;
  background-color: white;
  border-radius: 8px;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
  overflow: hidden;
}

.ad-content {
  padding: 1.5rem;
}

.ad-title {
  font-size: 1.5rem;
  font-weight: 700;
  color: #111827;
  margin-bottom: 1rem;
}

.ad-image-container {
  position: relative;
  margin-bottom: 1rem;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 1rem;
}

.ad-image {
  width: 100%;
  height: auto;
  border-radius: 6px;
  cursor: pointer;
  transition: transform 0.2s;
}

.ad-image:hover {
  transform: scale(1.01);
}

.ad-description {
  color: #4b5563;
  line-height: 1.5;
}

.ad-loading {
  padding: 1.5rem;
  text-align: center;
  color: #6b7280;
}

.download-button {
  padding: 0.5rem 1rem;
  background-color: #2563eb;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  font-weight: 500;
  transition: background-color 0.2s;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  min-width: 120px;
  justify-content: center;
}

.download-button:disabled {
  background-color: #93c5fd;
  cursor: not-allowed;
}

.download-button:hover:not(:disabled) {
  background-color: #1d4ed8;
}

.loading-icon {
  width: 1.25rem;
  height: 1.25rem;
  animation: spin 1s linear infinite;
}

.loading-circle {
  opacity: 0.25;
}

.loading-path {
  opacity: 0.75;
}

@keyframes spin {
  from {
    transform: rotate(0deg);
  }
  to {
    transform: rotate(360deg);
  }
}
</style> 