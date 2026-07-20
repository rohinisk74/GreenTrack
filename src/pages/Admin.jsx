import React, { useMemo, useState } from 'react'
import Layout from '../components/Layout'
import { useAuth } from '../context/AuthContext'
import StatCard from '../components/StatCard'
import { Users, Cloud, TrendingUp, Search, ShieldCheck } from 'lucide-react'
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from 'recharts'

function entriesFor(userId) {
  return JSON.parse(localStorage.getItem(`gt_entries_${userId}`) || '[]')
}

export default function Admin() {
  const { allUsers } = useAuth()
  const [search, setSearch] = useState('')
  const users = allUsers()

  const rows = useMemo(() => {
    return users.map((u) => {
      const entries = entriesFor(u.id)
      const totalCo2 = +entries.reduce((s, e) => s + e.co2, 0).toFixed(2)
      return { ...u, totalEntries: entries.length, totalCo2 }
    })
  }, [users])

  const filtered = rows.filter(
    (u) => u.name.toLowerCase().includes(search.toLowerCase()) || u.email.toLowerCase().includes(search.toLowerCase())
  )

  const totalUsers = rows.length
  const totalEntries = rows.reduce((s, u) => s + u.totalEntries, 0)
  const totalCo2 = +rows.reduce((s, u) => s + u.totalCo2, 0).toFixed(2)
  const avgPerUser = totalUsers ? +(totalCo2 / totalUsers).toFixed(2) : 0

  const chartData = rows
    .map((u) => ({ name: u.name.split(' ')[0], co2: u.totalCo2 }))
    .sort((a, b) => b.co2 - a.co2)
    .slice(0, 8)

  return (
    <Layout title="Admin Dashboard">
      <div className="flex items-center gap-2 mb-6 text-eco-700 dark:text-eco-300">
        <ShieldCheck size={20} />
        <p className="text-sm font-medium">Platform-wide analytics and user management</p>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <StatCard label="Total Users" value={totalUsers} icon={Users} accent="eco" />
        <StatCard label="Total Logged Activities" value={totalEntries} icon={TrendingUp} accent="blue" />
        <StatCard label="Platform Total CO₂e" value={`${totalCo2} kg`} icon={Cloud} accent="purple" />
        <StatCard label="Avg per User" value={`${avgPerUser} kg`} icon={Cloud} accent="yellow" />
      </div>

      <div className="card p-5 mb-6">
        <h3 className="font-bold text-gray-800 dark:text-gray-50 mb-4">Top Emitters (by user)</h3>
        {chartData.length === 0 ? (
          <p className="text-sm text-gray-400 py-10 text-center">No data yet.</p>
        ) : (
          <ResponsiveContainer width="100%" height={280}>
            <BarChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" className="stroke-gray-100 dark:stroke-eco-900" />
              <XAxis dataKey="name" tick={{ fontSize: 11 }} stroke="#9ca3af" />
              <YAxis tick={{ fontSize: 11 }} stroke="#9ca3af" />
              <Tooltip contentStyle={{ borderRadius: 12, border: 'none', fontSize: 12 }} />
              <Bar dataKey="co2" fill="#16a256" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        )}
      </div>

      <div className="card overflow-hidden">
        <div className="p-4 border-b border-gray-50 dark:border-eco-900">
          <div className="relative max-w-sm">
            <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
            <input className="input pl-10" placeholder="Search users..." value={search} onChange={(e) => setSearch(e.target.value)} />
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-eco-50 dark:bg-eco-900 text-gray-500 dark:text-gray-400">
              <tr>
                <th className="text-left px-4 py-3 font-semibold">User</th>
                <th className="text-left px-4 py-3 font-semibold">Email</th>
                <th className="text-left px-4 py-3 font-semibold">Role</th>
                <th className="text-left px-4 py-3 font-semibold">Entries</th>
                <th className="text-left px-4 py-3 font-semibold">Total CO₂e</th>
                <th className="text-left px-4 py-3 font-semibold">Joined</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((u) => (
                <tr key={u.id} className="border-t border-gray-50 dark:border-eco-900 hover:bg-gray-50 dark:hover:bg-eco-900/40">
                  <td className="px-4 py-3 flex items-center gap-2">
                    <span className="text-lg">{u.avatar}</span>
                    <span className="font-medium text-gray-700 dark:text-gray-200">{u.name}</span>
                  </td>
                  <td className="px-4 py-3 text-gray-500">{u.email}</td>
                  <td className="px-4 py-3">
                    <span className={`badge ${u.role === 'admin' ? 'bg-purple-50 text-purple-600' : 'bg-eco-50 text-eco-600'}`}>{u.role}</span>
                  </td>
                  <td className="px-4 py-3 text-gray-500">{u.totalEntries}</td>
                  <td className="px-4 py-3 font-semibold text-eco-700 dark:text-eco-300">{u.totalCo2} kg</td>
                  <td className="px-4 py-3 text-gray-400">{new Date(u.createdAt).toLocaleDateString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </Layout>
  )
}
