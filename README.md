# Funnel Analytics Mini App

A small Vue 3 application for analyzing step-level funnel performance in popup campaigns.

The goal of the app is to help marketers quickly understand where users drop off inside a multi-step popup campaign funnel.

## Features

- Campaign cards with basic metrics
- Overall conversion rate per campaign
- Step-by-step funnel view for the selected campaign
- Visitors, continued users, conversion rate, drop-off rate, and lost users per step
- Biggest drop-off step highlighted
- Simple recommendation based on the weakest funnel step
- Responsive layout for smaller screens

## Tech stack

- Vue 3
- Vite
- JavaScript
- Plain CSS
- Static campaign data

## Project structure

```text
src/
  components/
    CampaignCard.vue
    FunnelDetails.vue

  data/
    campaigns.js

  styles/
    base.css
    layout.css
    campaign-card.css
    funnel-details.css

  utils/
    funnelMetrics.js

  App.vue
  main.js
```
## How to run

### Prerequisites

- Node.js
- npm

### Install dependencies

```bash
npm install
```
### Start development server
```bash
npm run dev
```
Open the local URL shown in the terminal, usually:
```text
http://localhost:5173/
```
## Screenshots

### Campaign overview

![Campaign overview](screenshots/campaign-list.png)

### Funnel details

![Funnel details](screenshots/funnel-details.png)