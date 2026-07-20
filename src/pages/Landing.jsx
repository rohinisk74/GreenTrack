import React from 'react'
import { Link } from 'react-router-dom'
import { Leaf, BarChart3, Target, Award, Sparkles, ShieldCheck } from 'lucide-react'

const features = [
  { icon: BarChart3, title: 'Smart Analytics', desc: 'Daily, weekly, monthly & yearly emission trends with interactive charts.' },
  { icon: Sparkles, title: 'AI Sustainability Tips', desc: 'Personalized recommendations based on your unique footprint patterns.' },
  { icon: Target, title: 'Reduction Goals', desc: 'Set targets and track progress toward a lower-carbon lifestyle.' },
  { icon: Award, title: 'Badges & Rewards', desc: 'Earn achievements as you build sustainable habits over time.' },
  { icon: ShieldCheck, title: 'Secure & Private', desc: 'JWT-secured authentication keeps your data safe.' },
  { icon: Leaf, title: '5 Tracking Categories', desc: 'Transport, Electricity, Water, Waste & Food — all in one place.' },
]

export default function Landing() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-eco-50 via-white to-white dark:from-eco-950 dark:via-eco-950 dark:to-eco-900">
      <header className="flex items-center justify-between max-w-7xl mx-auto px-6 py-6">
        <div className="flex items-center gap-2">
          <div className="h-10 w-10 rounded-xl bg-eco-600 flex items-center justify-center text-white">
            <Leaf size={22} />
          </div>
          <span className="font-extrabold text-xl text-eco-800 dark:text-eco-100">GreenTrack</span>
        </div>
        <div className="flex items-center gap-3">
          <Link to="/login" className="btn-ghost">Log in</Link>
          <Link to="/register" className="btn-primary">Get Started</Link>
        </div>
      </header>

      <section className="max-w-5xl mx-auto text-center px-6 pt-16 pb-24">
        <span className="badge bg-eco-100 text-eco-700 dark:bg-eco-900 dark:text-eco-300 mb-6">
          🌍 AI-Powered Carbon Footprint Tracker
        </span>
        <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight text-gray-900 dark:text-white leading-tight">
          Track. Reduce.<br /><span className="text-eco-600">Thrive Sustainably.</span>
        </h1>
        <p className="mt-6 text-lg text-gray-500 dark:text-gray-400 max-w-2xl mx-auto">
          GreenTrack helps you measure your daily carbon emissions across transport, energy, water,
          waste and food — with AI-powered insights to help you live lighter on the planet.
        </p>
        <div className="mt-8 flex items-center justify-center gap-4">
          <Link to="/register" className="btn-primary text-base px-7 py-3">Start Tracking Free</Link>
          <Link to="/login" className="btn-secondary text-base px-7 py-3">I have an account</Link>
        </div>
        <p className="mt-4 text-xs text-gray-400">Demo login: demo@greentrack.io / demo1234</p>
      </section>

      <section className="max-w-6xl mx-auto px-6 pb-24 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {features.map((f) => (
          <div key={f.title} className="card p-6 hover:-translate-y-1 transition-transform">
            <div className="h-11 w-11 rounded-2xl bg-eco-50 dark:bg-eco-900 text-eco-600 dark:text-eco-300 flex items-center justify-center mb-4">
              <f.icon size={22} />
            </div>
            <h3 className="font-bold text-gray-800 dark:text-gray-50">{f.title}</h3>
            <p className="text-sm text-gray-500 dark:text-gray-400 mt-1.5">{f.desc}</p>
          </div>
        ))}
      </section>

      <footer className="border-t border-eco-100 dark:border-eco-900 py-8 text-center text-sm text-gray-400">
        © {new Date().getFullYear()} GreenTrack. Built for a greener tomorrow. 🌱
      </footer>
    </div>
  )
}
