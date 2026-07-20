import React, { useMemo } from 'react'
import Layout from '../components/Layout'
import StatCard from '../components/StatCard'
import { useData } from '../context/DataContext'
import { useAuth } from '../context/AuthContext'
import { CATEGORIES, ecoLevel, generateSmartTips } from '../utils/carbon'
import { Cloud, Flame, Gauge, Leaf, Sparkles } from 'lucide-react'
import {
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Tooltip,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Legend,
} from 'recharts'
import { Link } from 'react-router-dom'

export default function Dashboard() {
  const { entries, stats, goals } = useData()
  const { user } = useAuth()
  const level = ecoLevel(stats.ecoScore)
  const tips = useMemo(() => generateSmartTips(entries), [entries])

  const pieData = useMemo(() => {
    const totals = {}
    entries.forEach((e) => (totals[e.category] = (totals[e.category] || 0) + e.co2))
    return Object.entries(totals).map(([cat, val]) => ({
      name: CATEGORIES[cat].label,
      value: +val.toFixed(2),
      color: CATEGORIES[cat].color,
    }))
  }, [entries])

  const last14 = useMemo(() => {
    const map = {}
    const now = new Date()
    for (let i = 13; i >= 0; i--) {
      const d = new Date(now)
      d.setDate(d.getDate() - i)
      const iso = d.toISOString().slice(0, 10)
      map[iso] = 0
    }
    entries.forEach((e) => {
      if (map[e.date] !== undefined) map[e.date] += e.co2
    })
    return Object.entries(map).map(([date, co2]) => ({
      date: date.slice(5),
      co2: +co2.toFixed(2),
    }))
  }, [entries])

  const activeGoals = goals.filter((g) => g.status === 'active').slice(0, 3)

  return (
    <Layout title={`Welcome back, ${user?.name?.split(' ')[0]} 👋`}>
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <StatCard label="Total CO₂e" value={`${stats.totalCo2} kg`} sub="All-time logged emissions" icon={Cloud} accent="eco" />
        <StatCard label="Daily Average" value={`${stats.avgDaily} kg`} sub="Per active day" icon={Gauge} accent="blue" />
        <StatCard label="Eco Score" value={stats.ecoScore} sub={<span className={level.color}>{level.icon} {level.label}</span>} icon={Leaf} accent="eco" />
        <StatCard label="Current Streak" value={`${stats.streak} days`} sub="Keep logging daily!" icon={Flame} accent="yellow" />
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 card p-5">
          <h3 className="font-bold text-gray-800 dark:text-gray-50 mb-1">Emissions — Last 14 Days</h3>
          <p className="text-xs text-gray-400 mb-4">Daily CO₂e output trend</p>
          <ResponsiveContainer width="100%" height={280}>
            <LineChart data={last14}>
              <CartesianGrid strokeDasharray="3 3" className="stroke-gray-100 dark:stroke-eco-900" />
              <XAxis dataKey="date" tick={{ fontSize: 11 }} stroke="#9ca3af" />
              <YAxis tick={{ fontSize: 11 }} stroke="#9ca3af" />
              <Tooltip contentStyle={{ borderRadius: 12, border: 'none', fontSize: 12 }} />
              <Line type="monotone" dataKey="co2" stroke="#16a256" strokeWidth={2.5} dot={{ r: 2 }} name="kg CO2e" />
            </LineChart>
          </ResponsiveContainer>
        </div>

        <div className="card p-5">
          <h3 className="font-bold text-gray-800 dark:text-gray-50 mb-1">By Category</h3>
          <p className="text-xs text-gray-400 mb-2">Emission distribution</p>
          {pieData.length === 0 ? (
            <p className="text-sm text-gray-400 text-center py-16">No data yet — log an activity!</p>
          ) : (
            <ResponsiveContainer width="100%" height={240}>
              <PieChart>
                <Pie data={pieData} dataKey="value" nameKey="name" innerRadius={55} outerRadius={85} paddingAngle={3}>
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

      <div className="grid lg:grid-cols-3 gap-6 mt-6">
        <div className="lg:col-span-2 card p-5">
          <div className="flex items-center justify-between mb-3">
            <h3 className="font-bold text-gray-800 dark:text-gray-50">Active Goals</h3>
            <Link to="/goals" className="text-xs font-semibold text-eco-600 hover:underline">View all →</Link>
          </div>
          {activeGoals.length === 0 ? (
            <p className="text-sm text-gray-400 py-8 text-center">No active goals. Set one to start reducing emissions!</p>
          ) : (
            <div className="space-y-3">
              {activeGoals.map((g) => {
                const progress = Math.min(100, Math.round((g.current / g.target) * 100))
                return (
                  <div key={g.id}>
                    <div className="flex justify-between text-sm mb-1">
                      <span className="font-medium text-gray-700 dark:text-gray-200">{g.title}</span>
                      <span className="text-gray-400">{progress}%</span>
                    </div>
                    <div className="h-2 rounded-full bg-eco-50 dark:bg-eco-900 overflow-hidden">
                      <div className="h-full bg-eco-600 rounded-full transition-all" style={{ width: `${progress}%` }} />
                    </div>
                  </div>
                )
              })}
            </div>
          )}
        </div>

        <div className="card p-5 bg-gradient-to-br from-eco-600 to-eco-800 text-white">
          <div className="flex items-center gap-2 mb-3">
            <Sparkles size={18} />
            <h3 className="font-bold">AI Sustainability Tips</h3>
          </div>
          <ul className="space-y-3 text-sm">
            {tips.map((tip, i) => (
              <li key={i} className="flex gap-2">
                <span>🌿</span>
                <span className="text-eco-50">{tip}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Layout>
  )
}
