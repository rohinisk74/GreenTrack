import React, { useState } from 'react'
import Layout from '../components/Layout'
import { useData } from '../context/DataContext'
import { CATEGORIES, calcEmission } from '../utils/carbon'
import { CheckCircle2 } from 'lucide-react'

const todayISO = () => new Date().toISOString().slice(0, 10)

export default function Tracker() {
  const { addEntry } = useData()
  const [category, setCategory] = useState('transport')
  const [mode, setMode] = useState(Object.keys(CATEGORIES.transport.modes)[0])
  const [quantity, setQuantity] = useState('')
  const [date, setDate] = useState(todayISO())
  const [note, setNote] = useState('')
  const [success, setSuccess] = useState(false)

  const cat = CATEGORIES[category]
  const preview = quantity ? calcEmission(category, mode, quantity) : 0

  const selectCategory = (key) => {
    setCategory(key)
    setMode(Object.keys(CATEGORIES[key].modes)[0])
  }

  const submit = (e) => {
    e.preventDefault()
    if (!quantity || Number(quantity) <= 0) return
    addEntry({ category, mode, quantity: Number(quantity), date, note })
    setQuantity('')
    setNote('')
    setSuccess(true)
    setTimeout(() => setSuccess(false), 2500)
  }

  return (
    <Layout title="Log Activity">
      <div className="grid lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 card p-6">
          <h3 className="font-bold text-gray-800 dark:text-gray-50 mb-4">Choose a Category</h3>
          <div className="grid grid-cols-3 sm:grid-cols-5 gap-3 mb-6">
            {Object.entries(CATEGORIES).map(([key, c]) => (
              <button
                key={key}
                onClick={() => selectCategory(key)}
                className={`flex flex-col items-center gap-1.5 rounded-2xl py-4 border-2 transition-all ${
                  category === key
                    ? 'border-eco-600 bg-eco-50 dark:bg-eco-900'
                    : 'border-gray-100 dark:border-eco-800 hover:border-eco-300'
                }`}
              >
                <span className="text-2xl">{c.icon}</span>
                <span className="text-xs font-semibold text-gray-600 dark:text-gray-300">{c.label}</span>
              </button>
            ))}
          </div>

          <form onSubmit={submit} className="space-y-4">
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="label">Activity Type</label>
                <select className="input" value={mode} onChange={(e) => setMode(e.target.value)}>
                  {Object.entries(cat.modes).map(([key, m]) => (
                    <option key={key} value={key}>
                      {m.label}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="label">Quantity ({cat.unit})</label>
                <input
                  type="number"
                  min="0"
                  step="any"
                  required
                  className="input"
                  placeholder={`e.g. 10`}
                  value={quantity}
                  onChange={(e) => setQuantity(e.target.value)}
                />
              </div>
            </div>
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="label">Date</label>
                <input type="date" className="input" max={todayISO()} value={date} onChange={(e) => setDate(e.target.value)} />
              </div>
              <div>
                <label className="label">Note (optional)</label>
                <input className="input" placeholder="e.g. Commute to office" value={note} onChange={(e) => setNote(e.target.value)} />
              </div>
            </div>

            <div className="flex items-center justify-between rounded-xl bg-eco-50 dark:bg-eco-900 px-4 py-3">
              <span className="text-sm text-gray-500 dark:text-gray-300">Estimated Emission</span>
              <span className="font-bold text-eco-700 dark:text-eco-300 text-lg">{preview} kg CO₂e</span>
            </div>

            <button type="submit" className="btn-primary w-full">
              {success ? <><CheckCircle2 size={18} /> Logged!</> : 'Log Activity'}
            </button>
          </form>
        </div>

        <div className="card p-6 h-fit">
          <h3 className="font-bold text-gray-800 dark:text-gray-50 mb-3">Emission Factor Reference</h3>
          <p className="text-xs text-gray-400 mb-4">Approximate kg CO₂e per {cat.unit} for {cat.label.toLowerCase()}</p>
          <div className="space-y-2">
            {Object.entries(cat.modes).map(([key, m]) => (
              <div key={key} className="flex justify-between text-sm py-1.5 border-b border-gray-50 dark:border-eco-900 last:border-0">
                <span className="text-gray-600 dark:text-gray-300">{m.label}</span>
                <span className="font-semibold text-gray-800 dark:text-gray-100">{m.factor}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Layout>
  )
}
