import React, { useState } from 'react'
import Layout from '../components/Layout'
import { useAuth } from '../context/AuthContext'
import { useData } from '../context/DataContext'
import { ecoLevel } from '../utils/carbon'
import { Save, Bell, Mail } from 'lucide-react'

export default function Profile() {
  const { user, updateProfile } = useAuth()
  const { stats, earnedBadges } = useData()
  const [form, setForm] = useState({ name: user.name, email: user.email })
  const [prefs, setPrefs] = useState({ emailReminders: true, weeklyReport: true, goalAlerts: true })
  const [saved, setSaved] = useState(false)
  const level = ecoLevel(stats.ecoScore)

  const save = (e) => {
    e.preventDefault()
    updateProfile(form)
    setSaved(true)
    setTimeout(() => setSaved(false), 2000)
  }

  return (
    <Layout title="Profile & Settings">
      <div className="grid lg:grid-cols-3 gap-6">
        <div className="card p-6 text-center h-fit">
          <div className="h-24 w-24 rounded-full bg-eco-50 dark:bg-eco-900 flex items-center justify-center text-5xl mx-auto mb-4">
            {user.avatar}
          </div>
          <h3 className="font-bold text-lg text-gray-800 dark:text-gray-50">{user.name}</h3>
          <p className="text-sm text-gray-400">{user.email}</p>
          <span className="badge bg-eco-50 dark:bg-eco-900 text-eco-600 dark:text-eco-300 mt-3">
            {user.role === 'admin' ? '🛡️ Administrator' : '🌱 Member'}
          </span>

          <div className="grid grid-cols-3 gap-2 mt-6 text-center">
            <div>
              <p className="text-xl font-extrabold text-gray-800 dark:text-gray-50">{stats.totalEntries}</p>
              <p className="text-[11px] text-gray-400">Logs</p>
            </div>
            <div>
              <p className="text-xl font-extrabold text-gray-800 dark:text-gray-50">{earnedBadges.length}</p>
              <p className="text-[11px] text-gray-400">Badges</p>
            </div>
            <div>
              <p className="text-xl font-extrabold text-gray-800 dark:text-gray-50">{stats.streak}</p>
              <p className="text-[11px] text-gray-400">Streak</p>
            </div>
          </div>

          <div className="mt-5 p-3 rounded-xl bg-eco-50 dark:bg-eco-900">
            <p className={`font-bold ${level.color}`}>{level.icon} {level.label}</p>
            <p className="text-xs text-gray-400 mt-0.5">Eco Score: {stats.ecoScore}/100</p>
          </div>
        </div>

        <div className="lg:col-span-2 space-y-6">
          <form onSubmit={save} className="card p-6">
            <h3 className="font-bold text-gray-800 dark:text-gray-50 mb-4">Personal Information</h3>
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="label">Full Name</label>
                <input className="input" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
              </div>
              <div>
                <label className="label">Email</label>
                <input type="email" className="input" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
              </div>
            </div>
            <button type="submit" className="btn-primary mt-5">
              <Save size={16} /> {saved ? 'Saved!' : 'Save Changes'}
            </button>
          </form>

          <div className="card p-6">
            <h3 className="font-bold text-gray-800 dark:text-gray-50 mb-4 flex items-center gap-2">
              <Bell size={18} /> Notification Preferences
            </h3>
            <div className="space-y-4">
              {[
                { key: 'emailReminders', label: 'Daily logging reminders', desc: 'Get reminded to log your daily activities' },
                { key: 'weeklyReport', label: 'Weekly summary reports', desc: 'Receive a summary of your weekly footprint' },
                { key: 'goalAlerts', label: 'Goal progress alerts', desc: 'Get notified when you reach goal milestones' },
              ].map((p) => (
                <div key={p.key} className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-700 dark:text-gray-200">{p.label}</p>
                    <p className="text-xs text-gray-400">{p.desc}</p>
                  </div>
                  <button
                    onClick={() => setPrefs({ ...prefs, [p.key]: !prefs[p.key] })}
                    className={`w-11 h-6 rounded-full transition-colors relative ${prefs[p.key] ? 'bg-eco-600' : 'bg-gray-200 dark:bg-eco-800'}`}
                  >
                    <span className={`absolute top-0.5 h-5 w-5 rounded-full bg-white transition-transform ${prefs[p.key] ? 'translate-x-5' : 'translate-x-0.5'}`} />
                  </button>
                </div>
              ))}
            </div>
          </div>

          <div className="card p-6">
            <h3 className="font-bold text-gray-800 dark:text-gray-50 mb-2 flex items-center gap-2">
              <Mail size={18} /> Account
            </h3>
            <p className="text-sm text-gray-400">Member since {new Date(user.createdAt).toLocaleDateString()}</p>
          </div>
        </div>
      </div>
    </Layout>
  )
}
