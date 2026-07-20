import React, { useState } from 'react'
import Layout from '../components/Layout'
import { useData } from '../context/DataContext'
import Modal from '../components/Modal'
import EmptyState from '../components/EmptyState'
import { Plus, Trash2, CheckCircle2, Target } from 'lucide-react'

export default function Goals() {
  const { goals, addGoal, updateGoal, deleteGoal, stats } = useData()
  const [open, setOpen] = useState(false)
  const [form, setForm] = useState({ title: '', target: '', current: 0, deadline: '', category: 'overall' })

  const submit = (e) => {
    e.preventDefault()
    if (!form.title || !form.target) return
    addGoal({ ...form, target: Number(form.target), current: Number(form.current) })
    setForm({ title: '', target: '', current: 0, deadline: '', category: 'overall' })
    setOpen(false)
  }

  const complete = (g) => updateGoal(g.id, { status: 'completed' })

  return (
    <Layout title="Reduction Goals">
      <div className="flex justify-between items-center mb-6">
        <p className="text-sm text-gray-400">
          Set targets to reduce your carbon footprint and track your progress over time.
        </p>
        <button onClick={() => setOpen(true)} className="btn-primary">
          <Plus size={18} /> New Goal
        </button>
      </div>

      {goals.length === 0 ? (
        <div className="card">
          <EmptyState icon="🎯" title="No goals yet" subtitle="Create your first carbon reduction goal to stay motivated." action={
            <button onClick={() => setOpen(true)} className="btn-primary"><Plus size={16}/> Create Goal</button>
          } />
        </div>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {goals.map((g) => {
            const progress = Math.min(100, Math.round((g.current / g.target) * 100))
            return (
              <div key={g.id} className="card p-5">
                <div className="flex items-start justify-between mb-3">
                  <div className="h-10 w-10 rounded-xl bg-eco-50 dark:bg-eco-900 flex items-center justify-center text-eco-600">
                    <Target size={18} />
                  </div>
                  <span className={`badge ${g.status === 'completed' ? 'bg-eco-100 text-eco-700' : 'bg-yellow-50 text-yellow-600'}`}>
                    {g.status === 'completed' ? 'Completed' : 'Active'}
                  </span>
                </div>
                <h3 className="font-bold text-gray-800 dark:text-gray-50">{g.title}</h3>
                {g.deadline && <p className="text-xs text-gray-400 mt-0.5">Deadline: {g.deadline}</p>}

                <div className="mt-4">
                  <div className="flex justify-between text-xs mb-1 text-gray-500">
                    <span>{g.current} / {g.target} kg</span>
                    <span>{progress}%</span>
                  </div>
                  <div className="h-2 rounded-full bg-eco-50 dark:bg-eco-900 overflow-hidden">
                    <div className="h-full bg-eco-600 rounded-full" style={{ width: `${progress}%` }} />
                  </div>
                </div>

                <div className="flex gap-2 mt-4">
                  <input
                    type="number"
                    className="input flex-1 !py-1.5 text-sm"
                    placeholder="Update progress"
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' && e.target.value) {
                        updateGoal(g.id, { current: Number(e.target.value) })
                        e.target.value = ''
                      }
                    }}
                  />
                  {g.status !== 'completed' && (
                    <button onClick={() => complete(g)} className="p-2 rounded-xl bg-eco-50 dark:bg-eco-900 text-eco-600 hover:bg-eco-100">
                      <CheckCircle2 size={17} />
                    </button>
                  )}
                  <button onClick={() => deleteGoal(g.id)} className="p-2 rounded-xl bg-red-50 dark:bg-red-950 text-red-400 hover:bg-red-100">
                    <Trash2 size={17} />
                  </button>
                </div>
              </div>
            )
          })}
        </div>
      )}

      <Modal open={open} onClose={() => setOpen(false)} title="Create New Goal">
        <form onSubmit={submit} className="space-y-4">
          <div>
            <label className="label">Goal Title</label>
            <input required className="input" placeholder="e.g. Reduce transport emissions by 20%" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="label">Target (kg CO₂e)</label>
              <input required type="number" min="1" className="input" value={form.target} onChange={(e) => setForm({ ...form, target: e.target.value })} />
            </div>
            <div>
              <label className="label">Starting Progress</label>
              <input type="number" min="0" className="input" value={form.current} onChange={(e) => setForm({ ...form, current: e.target.value })} />
            </div>
          </div>
          <div>
            <label className="label">Deadline (optional)</label>
            <input type="date" className="input" value={form.deadline} onChange={(e) => setForm({ ...form, deadline: e.target.value })} />
          </div>
          <button type="submit" className="btn-primary w-full">Create Goal</button>
        </form>
      </Modal>
    </Layout>
  )
}
