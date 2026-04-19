'use client';

import { useState } from 'react';

export default function Page() {
  const [savings, setSavings] = useState('');
  const [expenses, setExpenses] = useState('');
  const [income, setIncome] = useState('');
  const [withdrawal_rate, setWithdrawalRate] = useState('');
  const [passive_income, setPassiveIncome] = useState('');
  const [risk_factors, setRiskFactors] = useState('');
  const [loading, setLoading] = useState(false);
  const [output, setOutput] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      const res = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          inputs: {
        savings,
        expenses,
        income,
        withdrawal_rate,
        passive_income,
        risk_factors,
          }
        }),
      });
      const data = await res.json();
      setOutput(data.result || 'No result returned.');
    } catch (err) {
      setError('Failed to generate. Check API key or try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-950 to-gray-900 text-white p-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold mb-2 text-blue-400">AI FIRE Calculator</h1>
        <p className="text-gray-400 mb-8">AI FIRE Calculator - Powered by DeepSeek AI</p>
        <div className="grid md:grid-cols-2 gap-6">
          <form onSubmit={handleSubmit} className="space-y-4 bg-gray-800/50 rounded-xl p-6">
          <div>
            <label htmlFor="id-savings" className="block text-sm font-medium text-gray-300 mb-1">Current Savings ($)</label>
            <input
              id="id-savings"
              name="savings"
              type="number"
              value={savings}
              onChange={e => setSavings(e.target.value)}
              required
              className="w-full bg-gray-700 border border-gray-600 rounded-lg px-3 py-2 text-white text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/50"
            />
          </div>
          <div>
            <label htmlFor="id-expenses" className="block text-sm font-medium text-gray-300 mb-1">Annual Expenses ($)</label>
            <input
              id="id-expenses"
              name="expenses"
              type="number"
              value={expenses}
              onChange={e => setExpenses(e.target.value)}
              required
              className="w-full bg-gray-700 border border-gray-600 rounded-lg px-3 py-2 text-white text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/50"
            />
          </div>
          <div>
            <label htmlFor="id-income" className="block text-sm font-medium text-gray-300 mb-1">Annual Income ($)</label>
            <input
              id="id-income"
              name="income"
              type="number"
              value={income}
              onChange={e => setIncome(e.target.value)}
              required
              className="w-full bg-gray-700 border border-gray-600 rounded-lg px-3 py-2 text-white text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/50"
            />
          </div>
          <div>
            <label htmlFor="id-withdrawal_rate" className="block text-sm font-medium text-gray-300 mb-1">Target Withdrawal Rate (%)</label>
            <input
              id="id-withdrawal_rate"
              name="withdrawal_rate"
              type="number"
              value={withdrawal_rate}
              onChange={e => setWithdrawalRate(e.target.value)}
              required
              className="w-full bg-gray-700 border border-gray-600 rounded-lg px-3 py-2 text-white text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/50"
            />
          </div>
          <div>
            <label htmlFor="id-passive_income" className="block text-sm font-medium text-gray-300 mb-1">Passive Income ($/year)</label>
            <input
              id="id-passive_income"
              name="passive_income"
              type="number"
              value={passive_income}
              onChange={e => setPassiveIncome(e.target.value)}
              required
              className="w-full bg-gray-700 border border-gray-600 rounded-lg px-3 py-2 text-white text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/50"
            />
          </div>
          <div>
            <label htmlFor="id-risk_factors" className="block text-sm font-medium text-gray-300 mb-1">Risk Factors</label>
            <textarea
              id="id-risk_factors"
              name="risk_factors"
              value={risk_factors}
              onChange={e => setRiskFactors(e.target.value)}
              required
              rows={4}
              className="w-full bg-gray-700 border border-gray-600 rounded-lg px-3 py-2 text-white text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/50"
            />
          </div>
            <button
              type="submit"
              disabled={loading}
              className={`w-full bg-blue-600 hover:bg-blue-500 disabled:bg-gray-600/50 text-white font-medium py-2 rounded-lg transition cursor-pointer`}
            >
              {loading ? 'Generating...' : 'Generate'}
            </button>
          </form>
          <div className="bg-gray-800/50 rounded-xl p-6">
            {loading && <div className="text-blue-400 animate-pulse">Generating...</div>}
            {error && <div className="text-red-400">{error}</div>}
            {!loading && !error && (
              <div className="prose prose-invert prose-sm max-w-none text-gray-300 whitespace-pre-wrap">
                {output || 'Output will appear here.'}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
