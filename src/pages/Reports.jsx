import React, { useState } from 'react'
import Layout from '../components/Layout'
import { useData } from '../context/DataContext'
import { useAuth } from '../context/AuthContext'
import { exportCSV, exportPDF } from '../utils/exportUtils'
import { FileText, FileSpreadsheet, Calendar } from 'lucide-react'

export default function Reports() {
  const { entries, stats } = useData()
  const { user } = useAuth()
  const [range, setRange] = useState('all')

  const getFilteredEntries = () => {
    if (range === 'all') return entries
    const now = new Date()
    const days = { '7d': 7, '30d': 30, '90d': 90 }[range]
    const cutoff = new Date(now)
    cutoff.setDate(cutoff.getDate() - days)
    return entries.filter((e) => new Date(e.date) >= cutoff)
  }

  const handleCSV = () => exportCSV(getFilteredEntries(), `greentrack-${range}-report.csv`)
  const handlePDF = () => exportPDF({ entries: getFilteredEntries(), stats, user, filename: `greentrack-${range}-report.pdf` })

  return (
    <Layout title="Export Reports">
      <div className="card p-6 mb-6">
        <h3 className="font-bold text-gray-800 dark:text-gray-50 mb-4 flex items-center gap-2">
          <Calendar size={18} /> Select Date Range
        </h3>
        <div className="flex flex-wrap gap-2">
          {[
            { key: '7d', label: 'Last 7 Days' },
            { key: '30d', label: 'Last 30 Days' },
            { key: '90d', label: 'Last 90 Days' },
            { key: 'all', label: 'All Time' },
          ].map((r) => (
            <button
              key={r.key}
              onClick={() => setRange(r.key)}
              className={`px-4 py-2 rounded-xl text-sm font-semibold transition ${
                range === r.key ? 'bg-eco-600 text-white' : 'bg-eco-50 dark:bg-eco-900 text-gray-500 dark:text-gray-300'
              }`}
            >
              {r.label}
            </button>
          ))}
        </div>
        <p className="text-sm text-gray-400 mt-4">{getFilteredEntries().length} entries will be included in this report.</p>
      </div>

      <div className="grid sm:grid-cols-2 gap-6">
        <div className="card p-6 flex flex-col items-start">
          <div className="h-12 w-12 rounded-2xl bg-red-50 dark:bg-red-950 text-red-500 flex items-center justify-center mb-4">
            <FileText size={22} />
          </div>
          <h3 className="font-bold text-gray-800 dark:text-gray-50">PDF Report</h3>
          <p className="text-sm text-gray-400 mt-1 mb-5">
            A formatted summary report with your emission stats and a detailed activity table — great for sharing or printing.
          </p>
          <button onClick={handlePDF} className="btn-primary">Download PDF</button>
        </div>

        <div className="card p-6 flex flex-col items-start">
          <div className="h-12 w-12 rounded-2xl bg-eco-50 dark:bg-eco-900 text-eco-600 flex items-center justify-center mb-4">
            <FileSpreadsheet size={22} />
          </div>
          <h3 className="font-bold text-gray-800 dark:text-gray-50">CSV Export</h3>
          <p className="text-sm text-gray-400 mt-1 mb-5">
            Raw activity data in spreadsheet format — perfect for further analysis in Excel or Google Sheets.
          </p>
          <button onClick={handleCSV} className="btn-secondary">Download CSV</button>
        </div>
      </div>
    </Layout>
  )
}
