// Emission factors (kg CO2e per unit) — approximate averages used for demo calculations.
export const CATEGORIES = {
  transport: {
    label: 'Transport',
    icon: '🚗',
    color: '#22c56b',
    unit: 'km',
    modes: {
      car_petrol: { label: 'Car (Petrol)', factor: 0.192 },
      car_diesel: { label: 'Car (Diesel)', factor: 0.171 },
      car_electric: { label: 'Car (Electric)', factor: 0.053 },
      bus: { label: 'Bus', factor: 0.105 },
      train: { label: 'Train', factor: 0.041 },
      flight_domestic: { label: 'Flight (Domestic)', factor: 0.255 },
      flight_intl: { label: 'Flight (International)', factor: 0.195 },
      bike: { label: 'Bicycle', factor: 0 },
      walk: { label: 'Walking', factor: 0 },
      motorbike: { label: 'Motorbike', factor: 0.113 },
    },
  },
  electricity: {
    label: 'Electricity',
    icon: '⚡',
    color: '#eab308',
    unit: 'kWh',
    modes: {
      grid: { label: 'Grid Electricity', factor: 0.475 },
      solar: { label: 'Solar (Own)', factor: 0.041 },
      renewable_plan: { label: 'Renewable Plan', factor: 0.02 },
    },
  },
  water: {
    label: 'Water',
    icon: '💧',
    color: '#38bdf8',
    unit: 'liters',
    modes: {
      municipal: { label: 'Municipal Supply', factor: 0.000344 },
      heated: { label: 'Heated Water', factor: 0.002 },
    },
  },
  waste: {
    label: 'Waste',
    icon: '🗑️',
    color: '#f97316',
    unit: 'kg',
    modes: {
      landfill: { label: 'Landfill (Mixed)', factor: 0.58 },
      recycled: { label: 'Recycled', factor: 0.11 },
      composted: { label: 'Composted (Organic)', factor: 0.06 },
    },
  },
  food: {
    label: 'Food',
    icon: '🍽️',
    color: '#a855f7',
    unit: 'meals/servings',
    modes: {
      beef: { label: 'Beef', factor: 27 },
      lamb: { label: 'Lamb', factor: 22 },
      pork: { label: 'Pork', factor: 7.6 },
      chicken: { label: 'Chicken/Poultry', factor: 4.6 },
      fish: { label: 'Fish/Seafood', factor: 5.4 },
      dairy: { label: 'Dairy', factor: 3.2 },
      vegetarian: { label: 'Vegetarian Meal', factor: 1.5 },
      vegan: { label: 'Vegan Meal', factor: 0.9 },
    },
  },
}

export function calcEmission(category, mode, quantity) {
  const cat = CATEGORIES[category]
  if (!cat) return 0
  const modeInfo = cat.modes[mode]
  if (!modeInfo) return 0
  return +(modeInfo.factor * Number(quantity || 0)).toFixed(3)
}

// National average daily footprint benchmark (kg CO2e/day) used for scoring
export const DAILY_BENCHMARK_KG = 12.3

export function computeEcoScore(avgDailyKg) {
  // Lower emissions -> higher score (0-100)
  const ratio = avgDailyKg / DAILY_BENCHMARK_KG
  let score = Math.round(100 - Math.min(ratio, 2) * 50)
  score = Math.max(0, Math.min(100, score))
  return score
}

export function ecoLevel(score) {
  if (score >= 85) return { label: 'Eco Champion', color: 'text-eco-600', icon: '🏆' }
  if (score >= 65) return { label: 'Green Guardian', color: 'text-eco-500', icon: '🌳' }
  if (score >= 45) return { label: 'Eco Learner', color: 'text-yellow-600', icon: '🌱' }
  if (score >= 25) return { label: 'Getting Started', color: 'text-orange-500', icon: '🍂' }
  return { label: 'High Impact', color: 'text-red-500', icon: '🔥' }
}

export const TIPS_BANK = {
  transport: [
    'Try carpooling twice a week — it can cut your commute emissions by up to 40%.',
    'Consider public transit or cycling for trips under 5 km to shrink your footprint.',
    'Combine errands into a single trip to reduce total distance driven.',
    'If buying a new vehicle, an EV can lower per-km emissions by over 70%.',
  ],
  electricity: [
    'Switch to LED bulbs — they use ~75% less energy than incandescent bulbs.',
    'Unplug idle electronics; phantom load can be 5-10% of home energy use.',
    'Set your AC 1-2°C higher in summer to cut cooling energy significantly.',
    'Consider a renewable energy plan or rooftop solar if available in your area.',
  ],
  water: [
    'Fix leaky taps — a small drip can waste over 11,000 liters a year.',
    'Shorter showers (under 5 minutes) can cut water heating emissions notably.',
    'Install low-flow showerheads and faucet aerators to reduce consumption.',
  ],
  waste: [
    'Compost food scraps — it cuts landfill methane and creates useful soil.',
    'Recycling paper, glass, and plastics can lower waste emissions by ~80% vs landfill.',
    'Try a "zero-waste" grocery week — bring reusable bags and containers.',
  ],
  food: [
    'Swap one beef meal a week for a plant-based option to save ~25 kg CO2e/week.',
    'Buying local, seasonal produce reduces transport-related emissions.',
    'Reduce food waste — plan meals to avoid over-purchasing perishables.',
  ],
  general: [
    'Small consistent changes beat big one-time efforts — track daily for best results.',
    'Set a weekly reduction goal of 5% to build sustainable habits gradually.',
    'Share your progress with friends — accountability boosts long-term impact.',
  ],
}

// Simple AI-like tip generator based on which category dominates the user's footprint
export function generateSmartTips(entries) {
  if (!entries || entries.length === 0) {
    return [
      'Start logging your daily activities to get personalized sustainability tips!',
      ...TIPS_BANK.general.slice(0, 2),
    ]
  }
  const totals = {}
  entries.forEach((e) => {
    totals[e.category] = (totals[e.category] || 0) + e.co2
  })
  const sorted = Object.entries(totals).sort((a, b) => b[1] - a[1])
  const tips = []
  sorted.slice(0, 2).forEach(([cat]) => {
    const bank = TIPS_BANK[cat] || []
    if (bank.length) tips.push(bank[Math.floor(Math.random() * bank.length)])
  })
  tips.push(TIPS_BANK.general[Math.floor(Math.random() * TIPS_BANK.general.length)])
  return tips
}
