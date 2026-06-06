<script setup>
import { computed } from "vue";

import {
  calculateCampaignMetrics,
  formatNumber,
  formatPercent
} from "../utils/funnelMetrics";

const props = defineProps({
  campaign: {
    type: Object,
    required: true
  },
  selected: {
    type: Boolean,
    default: false
  }
});

const metrics = computed(() => {
  return calculateCampaignMetrics(props.campaign);
});
</script>

<template>
  <button class="campaign-card" :class="{ selected: selected }">
    <div class="campaign-card-header">
      <h3>{{ campaign.name }}</h3>
      <span class="device-badge">{{ campaign.device }}</span>
    </div>

    <div class="campaign-metrics">
      <div>
        <span class="metric-label">Overall conversion</span>
        <strong>{{ formatPercent(metrics.overallConversionRate) }}</strong>
      </div>

      <div>
        <span class="metric-label">Visitors</span>
        <strong>{{ formatNumber(metrics.totalVisitors) }}</strong>
      </div>

      <div>
        <span class="metric-label">Completed</span>
        <strong>{{ formatNumber(metrics.completedUsers) }}</strong>
      </div>
    </div>
  </button>
</template>