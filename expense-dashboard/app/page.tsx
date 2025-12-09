'use client'

import { useState, useEffect } from 'react'

type Expense = {
  id: string
  date: string
  category: string
  description: string
  amount: number
}

type CategorySummary = {
  category: string
  total: number
  count: number
}

export default function ExpenseDashboard() {
  const [expenses, setExpenses] = useState<Expense[]>([])
  const [newExpense, setNewExpense] = useState({
    date: new Date().toISOString().split('T')[0],
    category: '',
    description: '',
    amount: ''
  })

  useEffect(() => {
    const stored = localStorage.getItem('expenses')
    if (stored) {
      setExpenses(JSON.parse(stored))
    } else {
      const sampleExpenses: Expense[] = [
        { id: '1', date: '2025-12-01', category: 'Food', description: 'Groceries', amount: 125.50 },
        { id: '2', date: '2025-12-03', category: 'Transport', description: 'Gas', amount: 45.00 },
        { id: '3', date: '2025-12-05', category: 'Entertainment', description: 'Movie tickets', amount: 32.00 },
        { id: '4', date: '2025-12-07', category: 'Food', description: 'Restaurant', amount: 67.80 },
        { id: '5', date: '2025-12-08', category: 'Utilities', description: 'Electric bill', amount: 98.25 },
      ]
      setExpenses(sampleExpenses)
      localStorage.setItem('expenses', JSON.stringify(sampleExpenses))
    }
  }, [])

  const handleAddExpense = (e: React.FormEvent) => {
    e.preventDefault()
    if (!newExpense.category || !newExpense.description || !newExpense.amount) return

    const expense: Expense = {
      id: Date.now().toString(),
      date: newExpense.date,
      category: newExpense.category,
      description: newExpense.description,
      amount: parseFloat(newExpense.amount)
    }

    const updated = [...expenses, expense]
    setExpenses(updated)
    localStorage.setItem('expenses', JSON.stringify(updated))

    setNewExpense({
      date: new Date().toISOString().split('T')[0],
      category: '',
      description: '',
      amount: ''
    })
  }

  const handleDeleteExpense = (id: string) => {
    const updated = expenses.filter(e => e.id !== id)
    setExpenses(updated)
    localStorage.setItem('expenses', JSON.stringify(updated))
  }

  const totalExpenses = expenses.reduce((sum, exp) => sum + exp.amount, 0)

  const categorySummary: CategorySummary[] = expenses.reduce((acc, exp) => {
    const existing = acc.find(c => c.category === exp.category)
    if (existing) {
      existing.total += exp.amount
      existing.count += 1
    } else {
      acc.push({ category: exp.category, total: exp.amount, count: 1 })
    }
    return acc
  }, [] as CategorySummary[]).sort((a, b) => b.total - a.total)

  const categories = ['Food', 'Transport', 'Entertainment', 'Utilities', 'Shopping', 'Healthcare', 'Other']

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-4 md:p-8">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-4xl font-bold text-gray-800 mb-8">Personal Expense Dashboard</h1>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white rounded-xl shadow-lg p-6">
            <h2 className="text-gray-600 text-sm font-semibold uppercase mb-2">Total Expenses</h2>
            <p className="text-3xl font-bold text-indigo-600">${totalExpenses.toFixed(2)}</p>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-6">
            <h2 className="text-gray-600 text-sm font-semibold uppercase mb-2">Total Transactions</h2>
            <p className="text-3xl font-bold text-indigo-600">{expenses.length}</p>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-6">
            <h2 className="text-gray-600 text-sm font-semibold uppercase mb-2">Categories</h2>
            <p className="text-3xl font-bold text-indigo-600">{categorySummary.length}</p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Add Expense Form */}
          <div className="bg-white rounded-xl shadow-lg p-6">
            <h2 className="text-2xl font-bold text-gray-800 mb-4">Add New Expense</h2>
            <form onSubmit={handleAddExpense} className="space-y-4">
              <div>
                <label className="block text-gray-700 font-medium mb-2">Date</label>
                <input
                  type="date"
                  value={newExpense.date}
                  onChange={(e) => setNewExpense({...newExpense, date: e.target.value})}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                  required
                />
              </div>

              <div>
                <label className="block text-gray-700 font-medium mb-2">Category</label>
                <select
                  value={newExpense.category}
                  onChange={(e) => setNewExpense({...newExpense, category: e.target.value})}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                  required
                >
                  <option value="">Select category</option>
                  {categories.map(cat => (
                    <option key={cat} value={cat}>{cat}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-gray-700 font-medium mb-2">Description</label>
                <input
                  type="text"
                  value={newExpense.description}
                  onChange={(e) => setNewExpense({...newExpense, description: e.target.value})}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                  placeholder="Enter description"
                  required
                />
              </div>

              <div>
                <label className="block text-gray-700 font-medium mb-2">Amount ($)</label>
                <input
                  type="number"
                  step="0.01"
                  value={newExpense.amount}
                  onChange={(e) => setNewExpense({...newExpense, amount: e.target.value})}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                  placeholder="0.00"
                  required
                />
              </div>

              <button
                type="submit"
                className="w-full bg-indigo-600 text-white py-3 rounded-lg font-semibold hover:bg-indigo-700 transition-colors"
              >
                Add Expense
              </button>
            </form>
          </div>

          {/* Category Summary */}
          <div className="bg-white rounded-xl shadow-lg p-6">
            <h2 className="text-2xl font-bold text-gray-800 mb-4">Spending by Category</h2>
            <div className="space-y-3">
              {categorySummary.map(cat => (
                <div key={cat.category} className="border-b border-gray-200 pb-3">
                  <div className="flex justify-between items-center mb-1">
                    <span className="font-semibold text-gray-700">{cat.category}</span>
                    <span className="font-bold text-indigo-600">${cat.total.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-sm text-gray-500">
                    <span>{cat.count} transaction{cat.count !== 1 ? 's' : ''}</span>
                    <span>{((cat.total / totalExpenses) * 100).toFixed(1)}% of total</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2 mt-2">
                    <div
                      className="bg-indigo-600 h-2 rounded-full"
                      style={{ width: `${(cat.total / totalExpenses) * 100}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Recent Expenses Table */}
        <div className="bg-white rounded-xl shadow-lg p-6 mt-8">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">Recent Expenses</h2>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b-2 border-gray-200">
                  <th className="text-left py-3 px-4 font-semibold text-gray-700">Date</th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-700">Category</th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-700">Description</th>
                  <th className="text-right py-3 px-4 font-semibold text-gray-700">Amount</th>
                  <th className="text-center py-3 px-4 font-semibold text-gray-700">Action</th>
                </tr>
              </thead>
              <tbody>
                {[...expenses].reverse().map(expense => (
                  <tr key={expense.id} className="border-b border-gray-100 hover:bg-gray-50">
                    <td className="py-3 px-4 text-gray-600">{expense.date}</td>
                    <td className="py-3 px-4">
                      <span className="inline-block bg-indigo-100 text-indigo-700 px-3 py-1 rounded-full text-sm font-medium">
                        {expense.category}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-gray-800">{expense.description}</td>
                    <td className="py-3 px-4 text-right font-semibold text-gray-800">${expense.amount.toFixed(2)}</td>
                    <td className="py-3 px-4 text-center">
                      <button
                        onClick={() => handleDeleteExpense(expense.id)}
                        className="text-red-600 hover:text-red-800 font-medium"
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  )
}
