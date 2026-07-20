export const BADGE_DEFS = [
  { id: 'first_log', label: 'First Step', desc: 'Logged your first activity', icon: '🌱', check: (s) => s.totalEntries >= 1 },
  { id: 'streak_3', label: '3-Day Streak', desc: 'Logged activities 3 days in a row', icon: '🔥', check: (s) => s.streak >= 3 },
  { id: 'streak_7', label: 'Weekly Warrior', desc: 'Logged activities 7 days in a row', icon: '⚡', check: (s) => s.streak >= 7 },
  { id: 'streak_30', label: 'Consistency Champion', desc: '30-day logging streak', icon: '🏆', check: (s) => s.streak >= 30 },
  { id: 'entries_25', label: 'Data Devotee', desc: 'Logged 25 activities', icon: '📊', check: (s) => s.totalEntries >= 25 },
  { id: 'entries_100', label: 'Century Club', desc: 'Logged 100 activities', icon: '💯', check: (s) => s.totalEntries >= 100 },
  { id: 'low_footprint', label: 'Light Footprint', desc: 'Average daily emissions under 8kg CO2e', icon: '🍃', check: (s) => s.avgDaily > 0 && s.avgDaily < 8 },
  { id: 'goal_achiever', label: 'Goal Achiever', desc: 'Completed a reduction goal', icon: '🎯', check: (s) => s.completedGoals >= 1 },
  { id: 'all_rounder', label: 'All-Rounder', desc: 'Logged in every category', icon: '🌍', check: (s) => s.categoriesUsed >= 5 },
  { id: 'eco_champion', label: 'Eco Champion', desc: 'Reached an Eco Score of 85+', icon: '👑', check: (s) => s.ecoScore >= 85 },
]
