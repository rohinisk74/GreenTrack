import React from 'react'
import { Link } from 'react-router-dom'
import { Leaf } from 'lucide-react'

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-eco-50 dark:bg-eco-950 px-4 text-center">
      <div className="h-16 w-16 rounded-2xl bg-eco-600 flex items-center justify-center text-white mb-5">
        <Leaf size={30} />
      </div>
      <h1 className="text-5xl font-extrabold text-gray-800 dark:text-gray-50">404</h1>
      <p className="text-gray-400 mt-2 mb-6">This page seems to have wandered off the beaten trail.</p>
      <Link to="/" className="btn-primary">Back to Home</Link>
    </div>
  )
}
