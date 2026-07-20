import React from 'react'

export default function StatCard({ label, value, sub, icon: Icon, accent = 'eco', trend }) {
  const accents = {
    eco: 'bg-eco-50 dark:bg-eco-900 text-eco-600 dark:text-eco-300',
    yellow: 'bg-yellow-50 dark:bg-yellow-950 text-yellow-600 dark:text-yellow-300',
    blue: 'bg-sky-50 dark:bg-sky-950 text-sky-600 dark:text-sky-300',
    purple: 'bg-purple-50 dark:bg-purple-950 text-purple-600 dark:text-purple-300',
    red: 'bg-red-50 dark:bg-red-950 text-red-500 dark:text-red-300',
  }
  return (
    <div className="card p-5 flex items-start justify-between hover:shadow-lg transition-shadow">
      <div>
        <p className="text-xs font-medium text-gray-400 uppercase tracking-wide">{label}</p>
        <p className="text-2xl font-extrabold mt-1.5 text-gray-800 dark:text-gray-50">{value}</p>
        {sub && <p className="text-xs text-gray-400 mt-1">{sub}</p>}
        {trend && (
          <p className={`text-xs mt-1 font-semibold ${trend.startsWith('-') ? 'text-eco-600' : 'text-red-500'}`}>
            {trend}
          </p>
        )}
      </div>
      {Icon && (
        <div className={`h-11 w-11 rounded-2xl flex items-center justify-center ${accents[accent]}`}>
          <Icon size={22} />
        </div>
      )}
    </div>
  )
}
