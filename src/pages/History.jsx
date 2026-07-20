import React, { useMemo, useState } from 'react'
import Layout from '../components/Layout'
import { useData } from '../context/DataContext'
import { CATEGORIES, calcEmission } from '../utils/carbon'
import EmptyState from '../components/EmptyState'
import Modal from '../components/Modal'
import { Search, Pencil, Trash2, SlidersHorizontal } from 'lucide-react'

export default function History() {
  const { entries, updateEntry, deleteEntry } = useData()
  const [search, setSearch] = useState('')
  const [filterCat, setFilterCat] = useState('all')
  const [sortBy, setSortBy] = useState('newest')
  const [editing, setEditing] = useState(null)
  const [confirmDelete, setConfirmDelete] = useState(null)

  const filtered = useMemo(() => {
    let list = [...entries]
    if (filterCat !== 'all') list = list.filter((e) => e.category === filterCat)
    if (search.trim()) {
      const q = search.toLowerCase()
      list = list.filter(
        (e) =>
          CATEGORIES[e.category].label.toLowerCase().includes(q) ||
          CATEGORIES[e.category].modes[e.mode]?.label.toLowerCase().includes(q) ||
          (e.note || '').toLowerCase().includes(q)
      )
    }
    list.sort((a, b) => {
      if (sortBy === 'newest') return new Date(b.date) - new Date(a.date)
      if (sortBy === 'oldest') return new Date(a.date) - new Date(b.date)
      if (sortBy === 'highest') return b.co2 - a.co2
      if (sortBy === 'lowest') return a.co2 - b.co2
      return 0
    })
    return list
  }, [entries, search, filterCat, sortBy])

  return (
    <Layout title="Emission History">
      <div className="card p-4 mb-5 flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
          <input className="input pl-10" placeholder="Search by category, type, or note..." value={search} onChange={(e) => setSearch(e.target.value)} />
        </div>
        <select className="input sm:w-48" value={filterCat} onChange={(e) => setFilterCat(e.target.value)}>
          <option value="all">All Categories</option>
          {Object.entries(CATEGORIES).map(([key, c]) => (
            <option key={key} value={key}>{c.icon} {c.label}</option>
          ))}
        </select>
        <select className="input sm:w-48" value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
          <option value="newest">Newest First</option>
          <option value="oldest">Oldest First</option>
          <option value="highest">Highest CO₂e</option>
          <option value="lowest">Lowest CO₂e</option>
        </select>
      </div>

      {filtered.length === 0 ? (
        <div className="card">
          <EmptyState icon="🔍" title="No entries found" subtitle="Try adjusting your search or filters, or log a new activity." />
        </div>
      ) : (
        <div className="card overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-eco-50 dark:bg-eco-900 text-gray-500 dark:text-gray-400">
                <tr>
                  <th className="text-left px-4 py-3 font-semibold">Category</th>
                  <th className="text-left px-4 py-3 font-semibold">Type</th>
                  <th className="text-left px-4 py-3 font-semibold">Quantity</th>
                  <th className="text-left px-4 py-3 font-semibold">Date</th>
                  <th className="text-left px-4 py-3 font-semibold">CO₂e</th>
                  <th className="text-left px-4 py-3 font-semibold">Note</th>
                  <th className="text-right px-4 py-3 font-semibold">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((e) => (
                  <tr key={e.id} className="border-t border-gray-50 dark:border-eco-900 hover:bg-gray-50 dark:hover:bg-eco-900/40">
                    <td className="px-4 py-3">
                      <span className="inline-flex items-center gap-1.5">
                        {CATEGORIES[e.category].icon} {CATEGORIES[e.category].label}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-gray-600 dark:text-gray-300">{CATEGORIES[e.category].modes[e.mode]?.label || e.mode}</td>
                    <td className="px-4 py-3 text-gray-600 dark:text-gray-300">{e.quantity} {CATEGORIES[e.category].unit}</td>
                    <td className="px-4 py-3 text-gray-600 dark:text-gray-300">{e.date}</td>
                    <td className="px-4 py-3 font-semibold text-eco-700 dark:text-eco-300">{e.co2} kg</td>
                    <td className="px-4 py-3 text-gray-400 max-w-[160px] truncate">{e.note || '—'}</td>
                    <td className="px-4 py-3">
                      <div className="flex justify-end gap-1">
                        <button onClick={() => setEditing(e)} className="p-2 rounded-lg hover:bg-eco-50 dark:hover:bg-eco-800 text-gray-500">
                          <Pencil size={15} />
                        </button>
                        <button onClick={() => setConfirmDelete(e)} className="p-2 rounded-lg hover:bg-red-50 dark:hover:bg-red-950 text-red-400">
                          <Trash2 size={15} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="px-4 py-3 text-xs text-gray-400 flex items-center gap-1.5 border-t border-gray-50 dark:border-eco-900">
            <SlidersHorizontal size={12} /> Showing {filtered.length} of {entries.length} entries
          </div>
        </div>
      )}

      <EditModal entry={editing} onClose={() => setEditing(null)} onSave={updateEntry} />

      <Modal open={!!confirmDelete} onClose={() => setConfirmDelete(null)} title="Delete Entry" maxWidth="max-w-sm">
        <p className="text-sm text-gray-500 dark:text-gray-400 mb-5">
          Are you sure you want to delete this entry? This action cannot be undone.
        </p>
        <div className="flex gap-3">
          <button className="btn-secondary flex-1" onClick={() => setConfirmDelete(null)}>Cancel</button>
          <button
            className="btn-primary flex-1 !bg-red-500 hover:!bg-red-600"
            onClick={() => {
              deleteEntry(confirmDelete.id)
              setConfirmDelete(null)
            }}
          >
            Delete
          </button>
        </div>
      </Modal>
    </Layout>
  )
}

function EditModal({ entry, onClose, onSave }) {
  const [form, setForm] = useState(null)
  React.useEffect(() => {
    if (entry) setForm({ category: entry.category, mode: entry.mode, quantity: entry.quantity, date: entry.date, note: entry.note || '' })
  }, [entry])

  if (!entry || !form) return null
  const cat = CATEGORIES[form.category]
  const preview = calcEmission(form.category, form.mode, form.quantity)

  return (
    <Modal open={!!entry} onClose={onClose} title="Edit Entry">
      <div className="space-y-4">
        <div className="grid sm:grid-cols-2 gap-4">
          <div>
            <label className="label">Category</label>
            <select
              className="input"
              value={form.category}
              onChange={(e) => setForm({ ...form, category: e.target.value, mode: Object.keys(CATEGORIES[e.target.value].modes)[0] })}
            >
              {Object.entries(CATEGORIES).map(([key, c]) => (
                <option key={key} value={key}>{c.label}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="label">Type</label>
            <select className="input" value={form.mode} onChange={(e) => setForm({ ...form, mode: e.target.value })}>
              {Object.entries(cat.modes).map(([key, m]) => (
                <option key={key} value={key}>{m.label}</option>
              ))}
            </select>
          </div>
        </div>
        <div className="grid sm:grid-cols-2 gap-4">
          <div>
            <label className="label">Quantity ({cat.unit})</label>
            <input type="number" min="0" step="any" className="input" value={form.quantity} onChange={(e) => setForm({ ...form, quantity: e.target.value })} />
          </div>
          <div>
            <label className="label">Date</label>
            <input type="date" className="input" value={form.date} onChange={(e) => setForm({ ...form, date: e.target.value })} />
          </div>
        </div>
        <div>
          <label className="label">Note</label>
          <input className="input" value={form.note} onChange={(e) => setForm({ ...form, note: e.target.value })} />
        </div>
        <div className="flex items-center justify-between rounded-xl bg-eco-50 dark:bg-eco-900 px-4 py-3">
          <span className="text-sm text-gray-500 dark:text-gray-300">Updated Emission</span>
          <span className="font-bold text-eco-700 dark:text-eco-300 text-lg">{preview} kg CO₂e</span>
        </div>
        <div className="flex gap-3">
          <button className="btn-secondary flex-1" onClick={onClose}>Cancel</button>
          <button
            className="btn-primary flex-1"
            onClick={() => {
              onSave(entry.id, { ...form, quantity: Number(form.quantity) })
              onClose()
            }}
          >
            Save Changes
          </button>
        </div>
      </div>
    </Modal>
  )
}
