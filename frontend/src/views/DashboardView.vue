<template>
  <div class="dashboard">
    <div class="dashboard-card">
      <h2 class="dashboard-title">Advertisement Statistics</h2>

      <div class="stats-grid">
        <div class="stat-card impressions">
          <div class="stat-content">
            <div class="stat-icon">
                            <svg
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                            >
                                <path
                                    stroke-linecap="round"
                                    stroke-linejoin="round"
                                    stroke-width="2"
                                    d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                                />
                                <path
                                    stroke-linecap="round"
                                    stroke-linejoin="round"
                                    stroke-width="2"
                                    d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
                                />
              </svg>
            </div>
            <div class="stat-info">
                            <p class="stat-label">Total Displays</p>
              <p class="stat-value">{{ totalImpressions }}</p>
            </div>
          </div>
        </div>

        <div class="stat-card clicks">
          <div class="stat-content">
            <div class="stat-icon">
                            <svg
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                            >
                                <path
                                    stroke-linecap="round"
                                    stroke-linejoin="round"
                                    stroke-width="2"
                                    d="M15 15l-2 5L9 9l11 4-5 2zm0 0l5 5M7.188 2.239l.777 2.897M5.136 7.965l-2.898-.777M13.95 4.05l-2.122 2.122m-5.657 5.656l-2.12 2.122"
                                />
              </svg>
            </div>
            <div class="stat-info">
                            <p class="stat-label">Total Clicks</p>
              <p class="stat-value">{{ totalClicks }}</p>
            </div>
          </div>
        </div>

        <div class="stat-card ctr">
          <div class="stat-content">
            <div class="stat-icon">
                            <svg
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                            >
                                <path
                                    stroke-linecap="round"
                                    stroke-linejoin="round"
                                    stroke-width="2"
                                    d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"
                                />
              </svg>
            </div>
            <div class="stat-info">
                            <p class="stat-label">Average CTR</p>
              <p class="stat-value">{{ averageCTR }}%</p>
            </div>
          </div>
        </div>
      </div>

      <div class="table-container">
        <table class="stats-table">
          <thead>
            <tr>
              <th>Ad ID</th>
              <th>Displays</th>
              <th>Clicks</th>
              <th>CTR</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="stat in statistics" :key="stat.id">
              <td>#{{ stat.id }}</td>
              <td>{{ stat.displays }}</td>
              <td>{{ stat.clicks }}</td>
              <td>
                                <span
                                    class="ctr-badge"
                                    :class="getCTRClass(stat.ctr)"
                                >
                  {{ stat.ctr }}%
                </span>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from "vue";
import type { AdStatistic } from "../types";
import { StatisticsService } from "../services/statistics";

const statistics = ref<AdStatistic[]>([]);

const totalImpressions = computed(() => {
  return statistics.value.reduce((sum, stat) => sum + stat.displays, 0);
});

const totalClicks = computed(() => {
  return statistics.value.reduce((sum, stat) => sum + stat.clicks, 0);
});

const averageCTR = computed(() => {
  if (totalImpressions.value === 0) return 0;
  return ((totalClicks.value / totalImpressions.value) * 100).toFixed(2);
});

const getCTRClass = (ctr: number) => {
    if (ctr >= 5) return "good";
    if (ctr >= 2) return "medium";
    return "poor";
};

const fetchStatistics = async () => {
  try {
        const response = await StatisticsService.getStatistics();
        statistics.value = response;
  } catch (error) {
        console.error("Error fetching statistics:", error);
  }
};

onMounted(fetchStatistics);
</script>

<style scoped>
.dashboard {
  padding: 1.5rem 0;
}

.dashboard-card {
  background-color: white;
  border-radius: 0.5rem;
  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.05);
  border: 1px solid #e5e7eb;
  padding: 1.5rem;
}

.dashboard-title {
  font-size: 1.5rem;
  font-weight: bold;
  color: #111827;
  margin-bottom: 1.5rem;
}

.stats-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 1.5rem;
  margin-bottom: 2rem;
}

@media (min-width: 768px) {
  .stats-grid {
    grid-template-columns: repeat(3, 1fr);
  }
}

.stat-card {
  border-radius: 0.5rem;
  padding: 1.5rem;
}

.stat-card.impressions {
  background-color: #eef2ff;
}

.stat-card.clicks {
  background-color: #ecfdf5;
}

.stat-card.ctr {
  background-color: #f5f3ff;
}

.stat-content {
  display: flex;
  align-items: center;
}

.stat-icon {
  width: 3rem;
  height: 3rem;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 9999px;
  margin-right: 1rem;
}

.impressions .stat-icon {
  background-color: #e0e7ff;
  color: #4f46e5;
}

.clicks .stat-icon {
  background-color: #d1fae5;
  color: #059669;
}

.ctr .stat-icon {
  background-color: #ede9fe;
  color: #7c3aed;
}

.stat-icon svg {
  width: 1.5rem;
  height: 1.5rem;
}

.stat-info {
  flex: 1;
}

.stat-label {
  font-size: 0.875rem;
  font-weight: 500;
  color: #4b5563;
  margin-bottom: 0.25rem;
}

.stat-value {
  font-size: 1.5rem;
  font-weight: 600;
  color: #111827;
}

.table-container {
  overflow: hidden;
  border-radius: 0.5rem;
  border: 1px solid #e5e7eb;
}

.stats-table {
  width: 100%;
  border-collapse: collapse;
}

.stats-table th {
  background-color: #f9fafb;
  padding: 0.75rem 1rem;
  text-align: left;
  font-size: 0.75rem;
  font-weight: 500;
  color: #6b7280;
  text-transform: uppercase;
  letter-spacing: 0.05em;
}

.stats-table td {
  padding: 1rem;
  font-size: 0.875rem;
  color: #4b5563;
  border-top: 1px solid #e5e7eb;
}

.stats-table tr:hover {
  background-color: #f9fafb;
}

.ctr-badge {
  display: inline-flex;
  padding: 0.25rem 0.5rem;
  font-size: 0.75rem;
  font-weight: 600;
  border-radius: 9999px;
}

.ctr-badge.good {
  background-color: #d1fae5;
  color: #065f46;
}

.ctr-badge.medium {
  background-color: #fef3c7;
  color: #92400e;
}

.ctr-badge.poor {
  background-color: #fee2e2;
  color: #991b1b;
}
</style>
