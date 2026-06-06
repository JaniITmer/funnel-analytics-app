export function calculateStepMetrics(step) {
  const conversionRate = step.views > 0 ? (step.proceeds / step.views) * 100 : 0;
  const lostUsers = step.views - step.proceeds;
  const dropOffRate = step.views > 0 ? (lostUsers / step.views) * 100 : 0;

  return {
    ...step,
    conversionRate,
    dropOffRate,
    lostUsers
  };
}

export function calculateCampaignMetrics(campaign) {
  const firstStep = campaign.steps[0];
  const lastStep = campaign.steps[campaign.steps.length - 1];

  const totalVisitors = firstStep?.views ?? 0;

  
  const completedUsers = lastStep?.proceeds ?? 0;

  const overallConversionRate =
    totalVisitors > 0 ? (completedUsers / totalVisitors) * 100 : 0;

  return {
    totalVisitors,
    completedUsers,
    overallConversionRate
  };
}

export function getFunnelStepsWithMetrics(campaign) {
  return campaign.steps.map((step) => calculateStepMetrics(step));
}

export function getBiggestDropOffStep(campaign) {
  const stepsWithMetrics = getFunnelStepsWithMetrics(campaign);

  return stepsWithMetrics.reduce((worstStep, currentStep) => {
    if (!worstStep || currentStep.dropOffRate > worstStep.dropOffRate) {
      return currentStep;
    }

    return worstStep;
  }, null);
}

export function formatPercent(value) {
  return `${value.toFixed(1)}%`;
}

export function formatNumber(value) {
  return new Intl.NumberFormat("en-US").format(value);
}

export function getRecommendationForStep(step) {
  if (step.type === "email" && step.dropOffRate > 60) {
    return "The email step has high friction. Consider reducing the number of fields or making the offer clearer.";
  }

  if (step.type === "teaser" && step.dropOffRate > 60) {
    return "The teaser loses many visitors. Consider testing a stronger message or call-to-action.";
  }

  if (step.dropOffRate > 50) {
    return "This step loses more than half of its visitors, so it should be reviewed first.";
  }

  return "This step performs relatively well compared to the rest of the funnel.";
}