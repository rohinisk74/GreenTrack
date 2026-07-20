import React from 'react'
import Layout from '../components/Layout'
import { useData } from '../context/DataContext'
import { BADGE_DEFS } from '../utils/badges'
import { Lock } from 'lucide-react'

export default function Badges() {
  const { earnedBadges, stats } = useData()
  const earnedIds = new Set(earnedBadges.map((b) => b.id))

  return (
    <Layout title="Achievements & Badges">
      <div className="card p-5 mb-6 bg-gradient-to-r from-eco-600 to-eco-800 text-white flex items-center justify-between flex-wrap gap-4">
        <div>
          <h3 className="font-bold text-lg">Your Progress</h3>
          <p className="text-eco-50 text-sm mt-1">{earnedBadges.length} of {BADGE_DEFS.length} badges unlocked</p>
        </div>
        <div className="text-4xl font-extrabold">{Math.round((earnedBadges.length / BADGE_DEFS.length) * 100)}%</div>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {BADGE_DEFS.map((b) => {
          const earned = earnedIds.has(b.id)
          const earnedInfo = earnedBadges.find((e) => e.id === b.id)
          return (
            <div key={b.id} className={`card p-5 flex items-center gap-4 ${earned ? '' : 'opacity-60'}`}>
              <div className={`h-14 w-14 rounded-2xl flex items-center justify-center text-2xl shrink-0 ${earned ? 'bg-eco-50 dark:bg-eco-900' : 'bg-gray-100 dark:bg-eco-900'}`}>
                {earned ? b.icon : <Lock size={20} className="text-gray-400" />}
              </div>
              <div>
                <h4 className="font-bold text-gray-800 dark:text-gray-50">{b.label}</h4>
                <p className="text-xs text-gray-400 mt-0.5">{b.desc}</p>
                {earned && earnedInfo && (
                  <p className="text-[11px] text-eco-600 mt-1 font-semibold">
                    Earned {new Date(earnedInfo.earnedAt).toLocaleDateString()}
                  </p>
                )}
              </div>
            </div>
          )
        })}
      </div>
    </Layout>
  )
}
