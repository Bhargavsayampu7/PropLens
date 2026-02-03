'use client';

import React, { useState, useMemo } from 'react';
import { useRouter } from 'next/navigation';
import { useApp } from '@/lib/context/AppContext';
import { cities, localities } from '@/lib/data/mock-data';
import { calculateMicroMarketScore } from '@/lib/scoring/scoring-engine';
import { InvestmentGoal, RiskAppetite, HoldingPeriod } from '@/types';

export default function InvestorInputPage() {
  const router = useRouter();
  const { setInvestorInput, setScoreResult, setIsLoading } = useApp();

  // Form state
  const [city, setCity] = useState('');
  const [locality, setLocality] = useState('');
  const [budgetMin, setBudgetMin] = useState(50);
  const [budgetMax, setBudgetMax] = useState(150);
  const [investmentGoal, setInvestmentGoal] = useState<InvestmentGoal>('capital_appreciation');
  const [riskAppetite, setRiskAppetite] = useState<RiskAppetite>('balanced');
  const [holdingPeriod, setHoldingPeriod] = useState<HoldingPeriod>('3-5');
  const [errors, setErrors] = useState<Record<string, string>>({});

  // Get localities for selected city
  const availableLocalities = useMemo(() => {
    if (!city) return [];
    return localities[city] || [];
  }, [city]);

  // Format budget display
  const formatBudget = (value: number) => {
    if (value >= 100) {
      return `₹${(value / 100).toFixed(1)} Cr`;
    }
    return `₹${value} L`;
  };

  // Validate form
  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!city) {
      newErrors.city = 'Please select a city';
    }
    if (!locality) {
      newErrors.locality = 'Please select a locality';
    }
    if (budgetMin >= budgetMax) {
      newErrors.budget = 'Minimum budget must be less than maximum';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Handle form submission
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) return;

    setIsLoading(true);

    const selectedLocality = availableLocalities.find(l => l.id === locality);
    const selectedCity = cities.find(c => c.id === city);

    const input = {
      city: selectedCity?.name || city,
      locality: selectedLocality?.name || locality,
      pincode: selectedLocality?.pincode,
      budgetMin,
      budgetMax,
      investmentGoal,
      riskAppetite,
      holdingPeriod,
    };

    setInvestorInput(input);

    // Simulate processing delay for UX
    await new Promise(resolve => setTimeout(resolve, 800));

    // Calculate score
    const result = calculateMicroMarketScore(input);
    setScoreResult(result);

    setIsLoading(false);
    router.push('/scorecard');
  };

  return (
    <div className="container">
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <header className="text-center mb-12 animate-fadeIn">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-indigo-500/20 to-purple-500/20 border border-indigo-500/30 mb-6">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span className="text-sm font-medium text-indigo-300">Decision Engine</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-white via-indigo-200 to-purple-200 bg-clip-text text-transparent">
            Should You Invest Here?
          </h1>
          <p className="text-lg text-gray-400 max-w-md mx-auto">
            Get data-driven clarity on any micro-market in 60 seconds.
          </p>
        </header>

        {/* Form */}
        <form onSubmit={handleSubmit} className="glass-card p-8 animate-slideUp">
          {/* City Selection */}
          <div className="form-group mb-6">
            <label className="form-label" htmlFor="city">
              City
            </label>
            <select
              id="city"
              className="form-select"
              value={city}
              onChange={(e) => {
                setCity(e.target.value);
                setLocality('');
              }}
            >
              <option value="">Select a city</option>
              {cities.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name}, {c.state}
                </option>
              ))}
            </select>
            {errors.city && (
              <span className="text-sm text-red-400">{errors.city}</span>
            )}
          </div>

          {/* Locality Selection */}
          <div className="form-group mb-6">
            <label className="form-label" htmlFor="locality">
              Locality / Micro-Market
            </label>
            <select
              id="locality"
              className="form-select"
              value={locality}
              onChange={(e) => setLocality(e.target.value)}
              disabled={!city}
            >
              <option value="">
                {city ? 'Select a locality' : 'Select a city first'}
              </option>
              {availableLocalities.map((l) => (
                <option key={l.id} value={l.id}>
                  {l.name} - {l.pincode}
                </option>
              ))}
            </select>
            {errors.locality && (
              <span className="text-sm text-red-400">{errors.locality}</span>
            )}
          </div>

          {/* Budget Range */}
          <div className="form-group mb-6">
            <label className="form-label">
              Budget Range
            </label>
            <div className="flex items-center justify-between mb-2">
              <span className="text-2xl font-bold text-white">
                {formatBudget(budgetMin)} — {formatBudget(budgetMax)}
              </span>
            </div>
            <div className="flex gap-4">
              <div className="flex-1">
                <input
                  type="range"
                  className="range-slider"
                  min="25"
                  max="500"
                  step="5"
                  value={budgetMin}
                  onChange={(e) => setBudgetMin(Math.min(Number(e.target.value), budgetMax - 10))}
                />
                <span className="text-xs text-gray-500">Min: ₹25L</span>
              </div>
              <div className="flex-1">
                <input
                  type="range"
                  className="range-slider"
                  min="25"
                  max="500"
                  step="5"
                  value={budgetMax}
                  onChange={(e) => setBudgetMax(Math.max(Number(e.target.value), budgetMin + 10))}
                />
                <span className="text-xs text-gray-500">Max: ₹5Cr</span>
              </div>
            </div>
            {errors.budget && (
              <span className="text-sm text-red-400">{errors.budget}</span>
            )}
          </div>

          {/* Investment Goal */}
          <div className="form-group mb-6">
            <label className="form-label">Investment Goal</label>
            <div className="radio-group">
              <div className="radio-option">
                <input
                  type="radio"
                  id="goal_appreciation"
                  name="investmentGoal"
                  checked={investmentGoal === 'capital_appreciation'}
                  onChange={() => setInvestmentGoal('capital_appreciation')}
                />
                <label htmlFor="goal_appreciation">
                  📈 Capital Appreciation (Flip)
                </label>
              </div>
              <div className="radio-option">
                <input
                  type="radio"
                  id="goal_rental"
                  name="investmentGoal"
                  checked={investmentGoal === 'rental_income'}
                  onChange={() => setInvestmentGoal('rental_income')}
                />
                <label htmlFor="goal_rental">
                  🏠 Rental Income
                </label>
              </div>
            </div>
          </div>

          {/* Risk Appetite */}
          <div className="form-group mb-6">
            <label className="form-label">Risk Appetite</label>
            <div className="radio-group">
              <div className="radio-option">
                <input
                  type="radio"
                  id="risk_conservative"
                  name="riskAppetite"
                  checked={riskAppetite === 'conservative'}
                  onChange={() => setRiskAppetite('conservative')}
                />
                <label htmlFor="risk_conservative">
                  🛡️ Conservative
                </label>
              </div>
              <div className="radio-option">
                <input
                  type="radio"
                  id="risk_balanced"
                  name="riskAppetite"
                  checked={riskAppetite === 'balanced'}
                  onChange={() => setRiskAppetite('balanced')}
                />
                <label htmlFor="risk_balanced">
                  ⚖️ Balanced
                </label>
              </div>
              <div className="radio-option">
                <input
                  type="radio"
                  id="risk_aggressive"
                  name="riskAppetite"
                  checked={riskAppetite === 'aggressive'}
                  onChange={() => setRiskAppetite('aggressive')}
                />
                <label htmlFor="risk_aggressive">
                  🚀 Aggressive
                </label>
              </div>
            </div>
          </div>

          {/* Holding Period */}
          <div className="form-group mb-8">
            <label className="form-label" htmlFor="holdingPeriod">
              Holding Period
            </label>
            <select
              id="holdingPeriod"
              className="form-select"
              value={holdingPeriod}
              onChange={(e) => setHoldingPeriod(e.target.value as HoldingPeriod)}
            >
              <option value="3-5">3–5 Years</option>
              <option value="5-10">5–10 Years</option>
            </select>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className="btn-primary w-full text-lg py-4"
          >
            <span>Analyze Micro-Market</span>
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
            </svg>
          </button>
        </form>

        {/* Trust Signal */}
        <div className="text-center mt-8 text-sm text-gray-500 animate-fadeIn">
          <p>
            🔒 No login required • Data-driven analysis • Not investment advice
          </p>
        </div>
      </div>
    </div>
  );
}
