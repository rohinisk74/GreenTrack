import React, { useState } from 'react'
import { Menu, Sun, Moon, Bell, LogOut, ChevronDown } from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import { useTheme } from '../context/ThemeContext'
import { useData } from '../context/DataContext'
import { useNavigate } from 'react-router-dom'

export default function Topbar({ onMenuClick, title }) {
  const { user, logout } = useAuth()
  const { dark, toggle } = useTheme()
  const { notifications } = useData()
  const [menuOpen, setMenuOpen] = useState(false)
  const navigate = useNavigate()
  const unread = notifications?.filter((n) => !n.read).length || 0

  return (
    <header className="sticky top-0 z-20 flex items-center justify-between gap-4 bg-white/80 dark:bg-eco-950/80 backdrop-blur border-b border-eco-100 dark:border-eco-900 px-4 sm:px-6 py-3">
      <div className="flex items-center gap-3">
        <button onClick={onMenuClick} className="lg:hidden text-gray-500 hover:text-gray-700">
          <Menu size={22} />
        </button>
        <h1 className="text-lg sm:text-xl font-bold text-gray-800 dark:text-gray-100">{title}</h1>
      </div>

      <div className="flex items-center gap-2 sm:gap-3">
        <button
          onClick={toggle}
          className="p-2.5 rounded-xl hover:bg-eco-50 dark:hover:bg-eco-900 text-gray-500 dark:text-gray-300 transition"
          title="Toggle theme"
        >
          {dark ? <Sun size={19} /> : <Moon size={19} />}
        </button>

        <button
          onClick={() => navigate('/notifications')}
          className="relative p-2.5 rounded-xl hover:bg-eco-50 dark:hover:bg-eco-900 text-gray-500 dark:text-gray-300 transition"
        >
          <Bell size={19} />
          {unread > 0 && (
            <span className="absolute top-1.5 right-1.5 h-4 w-4 text-[10px] flex items-center justify-center rounded-full bg-red-500 text-white font-bold">
              {unread}
            </span>
          )}
        </button>

        <div className="relative">
          <button
            onClick={() => setMenuOpen((o) => !o)}
            className="flex items-center gap-2 pl-2 pr-3 py-1.5 rounded-xl hover:bg-eco-50 dark:hover:bg-eco-900 transition"
          >
            <div className="h-8 w-8 rounded-full bg-eco-100 dark:bg-eco-800 flex items-center justify-center text-lg">
              {user?.avatar || '🌱'}
            </div>
            <span className="hidden sm:block text-sm font-semibold text-gray-700 dark:text-gray-200">
              {user?.name?.split(' ')[0]}
            </span>
            <ChevronDown size={16} className="text-gray-400" />
          </button>
          {menuOpen && (
            <div className="absolute right-0 mt-2 w-48 card p-2 animate-fade-in">
              <button
                onClick={() => {
                  setMenuOpen(false)
                  navigate('/profile')
                }}
                className="btn-ghost w-full justify-start"
              >
                Profile
              </button>
              <button
                onClick={() => {
                  logout()
                  navigate('/login')
                }}
                className="btn-ghost w-full justify-start text-red-500 hover:bg-red-50 dark:hover:bg-red-950"
              >
                <LogOut size={16} /> Logout
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  )
}
