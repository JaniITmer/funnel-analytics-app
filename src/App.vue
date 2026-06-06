<script setup>
import { ref } from "vue";
import { campaigns } from "./data/campaigns";
import CampaignCard from "./components/CampaignCard.vue";
import FunnelDetails from "./components/FunnelDetails.vue";

const selectedCampaign = ref(campaigns[0]);

function selectCampaign(campaign) {
  selectedCampaign.value = campaign;
}
</script>

<template>
  <main class="app">
    <section class="hero">
      <p class="eyebrow">Funnel analytics mini-app</p>
      <h1>Popup campaign performance</h1>
      <p>
        Select a campaign to see step-level conversion, drop-off rates,
        and the biggest problem area in the funnel.
      </p>
    </section>

    <section class="campaign-section">
      <h2>Campaigns</h2>

      <div class="campaign-grid">
        <CampaignCard
          v-for="campaign in campaigns"
          :key="campaign.id"
          :campaign="campaign"
          :selected="selectedCampaign.id === campaign.id"
          @click="selectCampaign(campaign)"
        />
      </div>
    </section>

    <FunnelDetails :campaign="selectedCampaign" />
  </main>
</template>