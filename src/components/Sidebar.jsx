import React from 'react'
import { NavLink } from 'react-router-dom'
import {
  LayoutDashboard,
  PlusCircle,
  History,
  BarChart3,
  Target,
  Award,
  User,
  Bell,
  FileDown,
  ShieldCheck,
  Leaf,
  X,
} from 'lucide-react'
import { useAuth } from '../context/AuthContext'

const navItems = [
  { to: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/tracker', label: 'Log Activity', icon: PlusCircle },
  { to: '/history', label: 'History', icon: History },
  { to: '/analytics', label: 'Analytics', icon: BarChart3 },
  { to: '/goals', label: 'Goals', icon: Target },
  { to: '/badges', label: 'Badges', icon: Award },
  { to: '/reports', label: 'Reports', icon: FileDown },
  { to: '/notifications', label: 'Notifications', icon: Bell },
  { to: '/profile', label: 'Profile', icon: User },
]

export default function Sidebar({ open, onClose }) {
  const { user } = useAuth()

  return (
    <>
      {open && (
        <div className="fixed inset-0 bg-black/40 z-30 lg:hidden" onClick={onClose} />
      )}
      <aside
        className={`fixed z-40 lg:z-0 top-0 left-0 h-full w-72 bg-white dark:bg-eco-950 border-r border-eco-100 dark:border-eco-900 flex flex-col transition-transform duration-300 lg:translate-x-0 lg:static ${
          open ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="flex items-center justify-between px-6 py-5 border-b border-eco-100 dark:border-eco-900">
          <div className="flex items-center gap-2">
            <div className="h-9 w-9 rounded-xl bg-eco-600 flex items-center justify-center text-white">
              <Leaf size={20} />
            </div>
            <span className="font-extrabold text-lg tracking-tight text-eco-800 dark:text-eco-100">
              GreenTrack
            </span>
          </div>
          <button onClick={onClose} className="lg:hidden text-gray-400 hover:text-gray-600">
            <X size={20} />
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-1">
          {navItems.map(({ to, label, icon: Icon }) => (
            <NavLink
              key={to}
              to={to}
              onClick={onClose}
              className={({ isActive }) =>
                `flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-medium transition-all ${
                  isActive
                    ? 'bg-eco-600 text-white shadow-soft'
                    : 'text-gray-600 dark:text-gray-300 hover:bg-eco-50 dark:hover:bg-eco-900'
                }`
              }
            >
              <Icon size={18} />
              {label}
            </NavLink>
          ))}
          {user?.role === 'admin' && (
            <NavLink
              to="/admin"
              onClick={onClose}
              className={({ isActive }) =>
                `flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-medium transition-all mt-3 border-t border-eco-100 dark:border-eco-900 pt-4 ${
                  isActive
                    ? 'bg-eco-800 text-white'
                    : 'text-eco-700 dark:text-eco-300 hover:bg-eco-50 dark:hover:bg-eco-900'
                }`
              }
            >
              <ShieldCheck size={18} />
              Admin Dashboard
            </NavLink>
          )}
        </nav>

        <div className="px-6 py-4 border-t border-eco-100 dark:border-eco-900 text-xs text-gray-400">
          GreenTrack v1.0 · Track. Reduce. Thrive. 🌍
        </div>
      </aside>
    </>
  )
}
