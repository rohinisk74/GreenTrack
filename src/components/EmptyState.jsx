import React from 'react'

export default function EmptyState({ icon = '🌱', title, subtitle, action }) {
  return (
    <div className="flex flex-col items-center justify-center text-center py-16 px-4">
      <div className="text-5xl mb-4">{icon}</div>
      <h3 className="font-bold text-gray-700 dark:text-gray-200 text-lg">{title}</h3>
      {subtitle && <p className="text-gray-400 text-sm mt-1 max-w-sm">{subtitle}</p>}
      {action && <div className="mt-5">{action}</div>}
    </div>
  )
}
