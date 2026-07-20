import React from 'react'
import Layout from '../components/Layout'
import { useData } from '../context/DataContext'
import EmptyState from '../components/EmptyState'
import { CheckCheck, Trash2, Info, CheckCircle2, AlertTriangle } from 'lucide-react'

const ICONS = {
  info: { icon: Info, color: 'text-sky-500 bg-sky-50 dark:bg-sky-950' },
  success: { icon: CheckCircle2, color: 'text-eco-600 bg-eco-50 dark:bg-eco-900' },
  warning: { icon: AlertTriangle, color: 'text-yellow-500 bg-yellow-50 dark:bg-yellow-950' },
}

export default function Notifications() {
  const { notifications, markNotificationRead, markAllRead, clearNotifications } = useData()

  return (
    <Layout title="Notifications">
      <div className="flex justify-between items-center mb-5">
        <p className="text-sm text-gray-400">{notifications.filter((n) => !n.read).length} unread notifications</p>
        <div className="flex gap-2">
          <button onClick={markAllRead} className="btn-ghost text-sm"><CheckCheck size={16} /> Mark all read</button>
          <button onClick={clearNotifications} className="btn-ghost text-sm text-red-500"><Trash2 size={16} /> Clear all</button>
        </div>
      </div>

      {notifications.length === 0 ? (
        <div className="card">
          <EmptyState icon="🔔" title="No notifications" subtitle="You're all caught up! New alerts will appear here." />
        </div>
      ) : (
        <div className="card divide-y divide-gray-50 dark:divide-eco-900">
          {notifications.map((n) => {
            const cfg = ICONS[n.type] || ICONS.info
            const Icon = cfg.icon
            return (
              <div
                key={n.id}
                onClick={() => markNotificationRead(n.id)}
                className={`flex items-start gap-3 px-5 py-4 cursor-pointer hover:bg-gray-50 dark:hover:bg-eco-900/40 transition ${!n.read ? 'bg-eco-50/50 dark:bg-eco-900/30' : ''}`}
              >
                <div className={`h-9 w-9 rounded-xl flex items-center justify-center shrink-0 ${cfg.color}`}>
                  <Icon size={16} />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <p className="font-semibold text-sm text-gray-800 dark:text-gray-50">{n.title}</p>
                    {!n.read && <span className="h-2 w-2 rounded-full bg-eco-600" />}
                  </div>
                  <p className="text-sm text-gray-500 dark:text-gray-400 mt-0.5">{n.message}</p>
                  <p className="text-xs text-gray-300 dark:text-gray-500 mt-1">{new Date(n.createdAt).toLocaleString()}</p>
                </div>
              </div>
            )
          })}
        </div>
      )}
    </Layout>
  )
}
