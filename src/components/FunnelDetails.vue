<script setup>
import { computed } from "vue";

import {
  calculateCampaignMetrics,
  getBiggestDropOffStep,
  getFunnelStepsWithMetrics,
  formatNumber,
  formatPercent,
  getRecommendationForStep
} from "../utils/funnelMetrics";

const props = defineProps({
  campaign: {
    type: Object,
    required: true
  }
});

const campaignMetrics = computed(() => {
  return calculateCampaignMetrics(props.campaign);
});

const stepsWithMetrics = computed(() => {
  return getFunnelStepsWithMetrics(props.campaign);
});

const biggestDropOffStep = computed(() => {
  return getBiggestDropOffStep(props.campaign);
});
</script>

<template>
  <section class="funnel-details">
    <div class="details-header">
      <div>
        <p class="eyebrow">Selected campaign</p>
        <h2>{{ campaign.name }}</h2>
      </div>

      <div class="summary-pill">
        Overall conversion:
        <strong>{{ formatPercent(campaignMetrics.overallConversionRate) }}</strong>
      </div>
    </div>

    <div class="problem-box">
      <p class="eyebrow">Biggest drop-off</p>
      <h3>{{ biggestDropOffStep.name }}</h3>
      <p>
        <strong class="metric-value danger">
            {{ formatPercent(biggestDropOffStep.dropOffRate) }}
        </strong>
        drop-off,
        <strong class="metric-value warning">
            {{ formatNumber(biggestDropOffStep.lostUsers) }}
        </strong>
        users lost at this step.
    </p>
    </div>
    <div class="insight-box">
    <p class="eyebrow">Recommendation</p>
    <p>{{ getRecommendationForStep(biggestDropOffStep) }}</p>
    </div>

    <div class="steps-list">
      <article
        v-for="(step, index) in stepsWithMetrics"
        :key="step.id"
        class="step-card"
        :class="{ worst: step.id === biggestDropOffStep.id }"
      >
        <div class="step-header">
          <div>
            <span class="step-number">Step {{ index + 1 }}</span>
            <h3>{{ step.name }}</h3>
          </div>

          <span
            v-if="step.id === biggestDropOffStep.id"
            class="worst-badge"
          >
            Biggest drop-off
          </span>
        </div>

        <p class="step-description">
          {{ step.description }}
        </p>

        <div class="step-metrics">
          <div>
            <span class="metric-label">Visitors</span>
            <strong>{{ formatNumber(step.views) }}</strong>
          </div>

          <div>
            <span class="metric-label">Continued</span>
            <strong>{{ formatNumber(step.proceeds) }}</strong>
          </div>

          <div>
            <span class="metric-label">Conversion</span>
            <strong>{{ formatPercent(step.conversionRate) }}</strong>
          </div>

          <div>
            <span class="metric-label">Drop-off</span>
            <strong class="metric-value danger">
                {{ formatPercent(step.dropOffRate) }}
            </strong>
            </div>

            <div>
            <span class="metric-label">Lost users</span>
            <strong class="metric-value warning">
                {{ formatNumber(step.lostUsers) }}
            </strong>
            </div>
        </div>

        <div class="bar-wrapper">
          <div
            class="bar-fill"
            :style="{ width: `${step.conversionRate}%` }"
          ></div>
        </div>
      </article>
    </div>
  </section>
</template>