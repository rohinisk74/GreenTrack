import jsPDF from 'jspdf'
import autoTable from 'jspdf-autotable'
import { CATEGORIES } from './carbon'

export function exportCSV(entries, filename = 'greentrack-report.csv') {
  const headers = ['Date', 'Category', 'Type', 'Quantity', 'Unit', 'CO2e (kg)', 'Note']
  const rows = entries.map((e) => [
    e.date,
    CATEGORIES[e.category]?.label || e.category,
    CATEGORIES[e.category]?.modes[e.mode]?.label || e.mode,
    e.quantity,
    CATEGORIES[e.category]?.unit || '',
    e.co2,
    (e.note || '').replace(/,/g, ';'),
  ])
  const csv = [headers, ...rows].map((r) => r.join(',')).join('\n')
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' })
  const link = document.createElement('a')
  link.href = URL.createObjectURL(blob)
  link.download = filename
  link.click()
}

export function exportPDF({ entries, stats, user, filename = 'greentrack-report.pdf' }) {
  const doc = new jsPDF()

  doc.setFillColor(22, 162, 86)
  doc.rect(0, 0, 210, 28, 'F')
  doc.setTextColor(255, 255, 255)
  doc.setFontSize(18)
  doc.text('GreenTrack — Carbon Footprint Report', 14, 17)

  doc.setTextColor(40, 40, 40)
  doc.setFontSize(11)
  doc.text(`Generated for: ${user?.name || 'User'}`, 14, 38)
  doc.text(`Date: ${new Date().toLocaleDateString()}`, 14, 45)

  doc.setFontSize(12)
  doc.text('Summary', 14, 56)
  doc.setFontSize(10)
  doc.text(`Total Entries: ${stats.totalEntries}`, 14, 63)
  doc.text(`Total CO2e: ${stats.totalCo2} kg`, 14, 69)
  doc.text(`Daily Average: ${stats.avgDaily} kg`, 14, 75)
  doc.text(`Eco Score: ${stats.ecoScore}/100`, 14, 81)

  autoTable(doc, {
    startY: 90,
    head: [['Date', 'Category', 'Type', 'Quantity', 'CO2e (kg)']],
    body: entries.map((e) => [
      e.date,
      CATEGORIES[e.category]?.label || e.category,
      CATEGORIES[e.category]?.modes[e.mode]?.label || e.mode,
      `${e.quantity} ${CATEGORIES[e.category]?.unit || ''}`,
      e.co2,
    ]),
    styles: { fontSize: 8 },
    headStyles: { fillColor: [22, 162, 86] },
    alternateRowStyles: { fillColor: [240, 253, 246] },
  })

  doc.save(filename)
}
