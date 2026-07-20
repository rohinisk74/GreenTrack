import { CATEGORIES, calcEmission } from './carbon'

function randInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min
}
function pick(arr) {
  return arr[randInt(0, arr.length - 1)]
}

export function generateSeedEntries(days = 60) {
  const entries = []
  const categories = Object.keys(CATEGORIES)
  const now = new Date()
  for (let d = days; d >= 0; d--) {
    const date = new Date(now)
    date.setDate(date.getDate() - d)
    const numEntries = randInt(1, 4)
    for (let i = 0; i < numEntries; i++) {
      const category = pick(categories)
      const modes = Object.keys(CATEGORIES[category].modes)
      const mode = pick(modes)
      let quantity
      if (category === 'transport') quantity = randInt(2, 40)
      else if (category === 'electricity') quantity = randInt(1, 15)
      else if (category === 'water') quantity = randInt(20, 300)
      else if (category === 'waste') quantity = +(Math.random() * 3).toFixed(1)
      else quantity = randInt(1, 3)

      entries.push({
        id: 'e_' + date.getTime() + '_' + i + '_' + randInt(1000, 9999),
        category,
        mode,
        quantity,
        co2: calcEmission(category, mode, quantity),
        date: date.toISOString().slice(0, 10),
        note: '',
        createdAt: date.toISOString(),
      })
    }
  }
  return entries
}
