import React, { useMemo, useState } from 'react'
import Layout from '../components/Layout'
import { useData } from '../context/DataContext'
import { CATEGORIES } from '../utils/carbon'
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  PieChart,
  Pie,
  Cell,
  LineChart,
  Line,
} from 'recharts'

function startOfWeek(d) {
  const date = new Date(d)
  const day = date.getDay()
  const diff = date.getDate() - day + (day === 0 ? -6 : 1)
  return new Date(date.setDate(diff))
}

const RANGES = ['Daily', 'Weekly', 'Monthly', 'Yearly']

export default function Analytics() {
  const { entries } = useData()
  const [range, setRange] = useState('Weekly')

  const groupedData = useMemo(() => {
    const map = {}
    entries.forEach((e) => {
      const d = new Date(e.date)
      let key
      if (range === 'Daily') key = e.date
      else if (range === 'Weekly') key = startOfWeek(d).toISOString().slice(0, 10)
      else if (range === 'Monthly') key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`
      else key = `${d.getFullYear()}`
      map[key] = (map[key] || 0) + e.co2
    })
    return Object.entries(map)
      .sort((a, b) => (a[0] > b[0] ? 1 : -1))
      .slice(-12)
      .map(([period, co2]) => ({ period, co2: +co2.toFixed(2) }))
  }, [entries, range])

  const categoryBar = useMemo(() => {
    const totals = {}
    entries.forEach((e) => (totals[e.category] = (totals[e.category] || 0) + e.co2))
    return Object.entries(CATEGORIES).map(([key, c]) => ({
      name: c.label,
      co2: +(totals[key] || 0).toFixed(2),
      fill: c.color,
    }))
  }, [entries])

  const pieData = useMemo(() => {
    const totals = {}
    entries.forEach((e) => (totals[e.category] = (totals[e.category] || 0) + e.co2))
    return Object.entries(totals).map(([cat, val]) => ({
      name: CATEGORIES[cat].label,
      value: +val.toFixed(2),
      color: CATEGORIES[cat].color,
    }))
  }, [entries])

  const modeBreakdown = useMemo(() => {
    const totals = {}
    entries.forEach((e) => {
      const label = `${CATEGORIES[e.category].icon} ${CATEGORIES[e.category].modes[e.mode]?.label || e.mode}`
      totals[label] = (totals[label] || 0) + e.co2
    })
    return Object.entries(totals)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 8)
      .map(([name, co2]) => ({ name, co2: +co2.toFixed(2) }))
  }, [entries])

  return (
    <Layout title="Analytics">
      <div className="flex gap-2 mb-6 flex-wrap">
        {RANGES.map((r) => (
          <button
            key={r}
            onClick={() => setRange(r)}
            className={`px-4 py-2 rounded-xl text-sm font-semibold transition ${
              range === r ? 'bg-eco-600 text-white' : 'bg-white dark:bg-eco-900 text-gray-500 dark:text-gray-300 border border-gray-100 dark:border-eco-800'
            }`}
          >
            {r}
          </button>
        ))}
      </div>

      <div className="card p-5 mb-6">
        <h3 className="font-bold text-gray-800 dark:text-gray-50 mb-1">{range} Emissions Trend</h3>
        <p className="text-xs text-gray-400 mb-4">CO₂e output grouped by {range.toLowerCase()} period</p>
        {groupedData.length === 0 ? (
          <p className="text-sm text-gray-400 py-16 text-center">No data available for this range yet.</p>
        ) : (
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={groupedData}>
              <CartesianGrid strokeDasharray="3 3" className="stroke-gray-100 dark:stroke-eco-900" />
              <XAxis dataKey="period" tick={{ fontSize: 11 }} stroke="#9ca3af" />
              <YAxis tick={{ fontSize: 11 }} stroke="#9ca3af" />
              <Tooltip contentStyle={{ borderRadius: 12, border: 'none', fontSize: 12 }} />
              <Line type="monotone" dataKey="co2" stroke="#16a256" strokeWidth={2.5} dot={{ r: 3 }} name="kg CO2e" />
            </LineChart>
          </ResponsiveContainer>
        )}
      </div>

      <div className="grid lg:grid-cols-2 gap-6 mb-6">
        <div className="card p-5">
          <h3 className="font-bold text-gray-800 dark:text-gray-50 mb-4">Emissions by Category</h3>
          <ResponsiveContainer width="100%" height={280}>
            <BarChart data={categoryBar}>
              <CartesianGrid strokeDasharray="3 3" className="stroke-gray-100 dark:stroke-eco-900" />
              <XAxis dataKey="name" tick={{ fontSize: 11 }} stroke="#9ca3af" />
              <YAxis tick={{ fontSize: 11 }} stroke="#9ca3af" />
              <Tooltip contentStyle={{ borderRadius: 12, border: 'none', fontSize: 12 }} />
              <Bar dataKey="co2" radius={[8, 8, 0, 0]}>
                {categoryBar.map((entry, i) => (
                  <Cell key={i} fill={entry.fill} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="card p-5">
          <h3 className="font-bold text-gray-800 dark:text-gray-50 mb-4">Category Share</h3>
          {pieData.length === 0 ? (
            <p className="text-sm text-gray-400 py-16 text-center">No data yet.</p>
          ) : (
            <ResponsiveContainer width="100%" height={280}>
              <PieChart>
                <Pie data={pieData} dataKey="value" nameKey="name" outerRadius={95} label>
                  {pieData.map((entry, i) => (
                    <Cell key={i} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip contentStyle={{ borderRadius: 12, border: 'none', fontSize: 12 }} />
                <Legend wrapperStyle={{ fontSize: 11 }} />
              </PieChart>
            </ResponsiveContainer>
          )}
        </div>
      </div>

      <div className="card p-5">
        <h3 className="font-bold text-gray-800 dark:text-gray-50 mb-4">Top Emission Sources</h3>
        {modeBreakdown.length === 0 ? (
          <p className="text-sm text-gray-400 py-8 text-center">No data yet.</p>
        ) : (
          <ResponsiveContainer width="100%" height={Math.max(220, modeBreakdown.length * 38)}>
            <BarChart data={modeBreakdown} layout="vertical" margin={{ left: 40 }}>
              <CartesianGrid strokeDasharray="3 3" className="stroke-gray-100 dark:stroke-eco-900" />
              <XAxis type="number" tick={{ fontSize: 11 }} stroke="#9ca3af" />
              <YAxis type="category" dataKey="name" tick={{ fontSize: 11 }} width={160} stroke="#9ca3af" />
              <Tooltip contentStyle={{ borderRadius: 12, border: 'none', fontSize: 12 }} />
              <Bar dataKey="co2" fill="#16a256" radius={[0, 8, 8, 0]} />
            </BarChart>
          </ResponsiveContainer>
        )}
      </div>
    </Layout>
  )
}
