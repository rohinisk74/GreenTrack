import React, { createContext, useContext, useEffect, useMemo, useState } from 'react'
import { useAuth } from './AuthContext'
import { calcEmission, computeEcoScore } from '../utils/carbon'
import { BADGE_DEFS } from '../utils/badges'
import { generateSeedEntries } from '../utils/seedData'

const DataContext = createContext(null)

function keyFor(userId, type) {
  return `gt_${type}_${userId}`
}

function load(userId, type, fallback) {
  const raw = localStorage.getItem(keyFor(userId, type))
  return raw ? JSON.parse(raw) : fallback
}
function persist(userId, type, value) {
  localStorage.setItem(keyFor(userId, type), JSON.stringify(value))
}

export function DataProvider({ children }) {
  const { user } = useAuth()
  const [entries, setEntries] = useState([])
  const [goals, setGoals] = useState([])
  const [notifications, setNotifications] = useState([])
  const [earnedBadges, setEarnedBadges] = useState([])

  useEffect(() => {
    if (!user) {
      setEntries([])
      setGoals([])
      setNotifications([])
      setEarnedBadges([])
      return
    }
    let userEntries = load(user.id, 'entries', null)
    if (userEntries === null) {
      // seed demo data for the built-in demo user; empty start for new users
      userEntries = user.email === 'demo@greentrack.io' ? generateSeedEntries(60) : []
      persist(user.id, 'entries', userEntries)
    }
    setEntries(userEntries)
    setGoals(load(user.id, 'goals', []))
    setNotifications(
      load(user.id, 'notifications', [
        {
          id: 'n_welcome',
          title: 'Welcome to GreenTrack 🌿',
          message: 'Start logging your daily activities to track your carbon footprint.',
          read: false,
          createdAt: new Date().toISOString(),
          type: 'info',
        },
      ])
    )
    setEarnedBadges(load(user.id, 'badges', []))
  }, [user])

  const persistEntries = (next) => {
    setEntries(next)
    if (user) persist(user.id, 'entries', next)
  }
  const persistGoals = (next) => {
    setGoals(next)
    if (user) persist(user.id, 'goals', next)
  }
  const persistNotifications = (next) => {
    setNotifications(next)
    if (user) persist(user.id, 'notifications', next)
  }
  const persistBadges = (next) => {
    setEarnedBadges(next)
    if (user) persist(user.id, 'badges', next)
  }

  const addNotification = (title, message, type = 'info') => {
    const notif = { id: 'n_' + Date.now(), title, message, read: false, createdAt: new Date().toISOString(), type }
    persistNotifications([notif, ...notifications])
  }

  const addEntry = (entry) => {
    const co2 = calcEmission(entry.category, entry.mode, entry.quantity)
    const newEntry = {
      id: 'e_' + Date.now() + '_' + Math.random().toString(36).slice(2, 7),
      ...entry,
      co2,
      createdAt: new Date().toISOString(),
    }
    const next = [newEntry, ...entries]
    persistEntries(next)
    addNotification('Activity Logged', `${entry.category} activity added: ${co2} kg CO2e`, 'success')
    return newEntry
  }

  const updateEntry = (id, updates) => {
    const next = entries.map((e) => {
      if (e.id !== id) return e
      const merged = { ...e, ...updates }
      merged.co2 = calcEmission(merged.category, merged.mode, merged.quantity)
      return merged
    })
    persistEntries(next)
  }

  const deleteEntry = (id) => {
    persistEntries(entries.filter((e) => e.id !== id))
  }

  const addGoal = (goal) => {
    const newGoal = {
      id: 'g_' + Date.now(),
      status: 'active',
      createdAt: new Date().toISOString(),
      ...goal,
    }
    persistGoals([newGoal, ...goals])
    addNotification('Goal Created', `New goal: ${goal.title}`, 'info')
  }

  const updateGoal = (id, updates) => {
    persistGoals(goals.map((g) => (g.id === id ? { ...g, ...updates } : g)))
  }

  const deleteGoal = (id) => {
    persistGoals(goals.filter((g) => g.id !== id))
  }

  const markNotificationRead = (id) => {
    persistNotifications(notifications.map((n) => (n.id === id ? { ...n, read: true } : n)))
  }
  const markAllRead = () => {
    persistNotifications(notifications.map((n) => ({ ...n, read: true })))
  }
  const clearNotifications = () => persistNotifications([])

  // ----- derived stats -----
  const stats = useMemo(() => {
    const totalEntries = entries.length
    const totalCo2 = +entries.reduce((s, e) => s + e.co2, 0).toFixed(2)
    const dates = [...new Set(entries.map((e) => e.date))]
    const avgDaily = dates.length ? +(totalCo2 / dates.length).toFixed(2) : 0
    const ecoScore = computeEcoScore(avgDaily || 0)
    const categoriesUsed = new Set(entries.map((e) => e.category)).size

    // streak calc (consecutive days with at least 1 entry, counting back from today)
    const daySet = new Set(dates)
    let streak = 0
    let cursor = new Date()
    while (true) {
      const iso = cursor.toISOString().slice(0, 10)
      if (daySet.has(iso)) {
        streak++
        cursor.setDate(cursor.getDate() - 1)
      } else break
    }

    const completedGoals = goals.filter((g) => g.status === 'completed').length

    return { totalEntries, totalCo2, avgDaily, ecoScore, categoriesUsed, streak, completedGoals }
  }, [entries, goals])

  // check + unlock badges whenever stats change
  useEffect(() => {
    if (!user) return
    const newlyEarned = []
    BADGE_DEFS.forEach((b) => {
      const already = earnedBadges.find((e) => e.id === b.id)
      if (!already && b.check(stats)) {
        newlyEarned.push({ id: b.id, earnedAt: new Date().toISOString() })
      }
    })
    if (newlyEarned.length) {
      const next = [...earnedBadges, ...newlyEarned]
      persistBadges(next)
      newlyEarned.forEach((nb) => {
        const def = BADGE_DEFS.find((b) => b.id === nb.id)
        addNotification('Badge Unlocked! 🎉', `You earned "${def.label}"`, 'success')
      })
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [stats.totalEntries, stats.streak, stats.completedGoals, stats.categoriesUsed, stats.ecoScore])

  const value = {
    entries,
    goals,
    notifications,
    earnedBadges,
    stats,
    addEntry,
    updateEntry,
    deleteEntry,
    addGoal,
    updateGoal,
    deleteGoal,
    markNotificationRead,
    markAllRead,
    clearNotifications,
    addNotification,
  }

  return <DataContext.Provider value={value}>{children}</DataContext.Provider>
}

export const useData = () => useContext(DataContext)
