'use client';

import React, { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useApp } from '@/lib/context/AppContext';

export default function ReportPage() {
    const router = useRouter();
    const { scoreResult, investorInput } = useApp();

    useEffect(() => {
        if (!scoreResult) {
            router.push('/');
        }
    }, [scoreResult, router]);

    if (!scoreResult || !investorInput) {
        return (
            <div className="container flex items-center justify-center min-h-[60vh]">
                <div className="text-center">
                    <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-indigo-500/20 flex items-center justify-center animate-pulse">
                        <svg className="w-8 h-8 text-indigo-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                        </svg>
                    </div>
                    <p className="text-gray-400">Loading report...</p>
                </div>
            </div>
        );
    }

    const { locality, city, overallScore, verdict, confidence } = scoreResult;

    return (
        <div className="container">
            <div className="max-w-3xl mx-auto">
                {/* Back Button */}
                <Link
                    href="/strategy"
                    className="inline-flex items-center gap-2 text-gray-400 hover:text-white transition-colors mb-8"
                >
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                    </svg>
                    Back to Strategy
                </Link>

                {/* Header */}
                <header className="mb-8 animate-fadeIn">
                    <h1 className="text-3xl font-bold text-white mb-2">Investment Analysis Report</h1>
                    <p className="text-gray-400">
                        Complete analysis for <span className="text-white">{locality}, {city}</span>
                    </p>
                </header>

                {/* Executive Summary Preview (Visible) */}
                <div className="glass-card p-8 mb-6 animate-slideUp">
                    <div className="flex items-center gap-3 mb-6">
                        <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-indigo-500/20 to-purple-500/20 flex items-center justify-center">
                            <svg className="w-6 h-6 text-indigo-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                            </svg>
                        </div>
                        <div>
                            <h2 className="text-xl font-semibold text-white">Executive Summary</h2>
                            <p className="text-sm text-gray-400">Key findings at a glance</p>
                        </div>
                    </div>

                    {/* Summary Content */}
                    <div className="space-y-4">
                        <div className="flex items-center justify-between p-4 bg-gray-700/30 rounded-lg">
                            <span className="text-gray-400">Overall Score</span>
                            <span className="text-2xl font-bold text-white">{overallScore}/100</span>
                        </div>

                        <div className="flex items-center justify-between p-4 bg-gray-700/30 rounded-lg">
                            <span className="text-gray-400">Investment Verdict</span>
                            <span className={`font-semibold capitalize ${verdict === 'attractive' ? 'text-emerald-400' :
                                    verdict === 'caution' ? 'text-amber-400' : 'text-red-400'
                                }`}>
                                {verdict}
                            </span>
                        </div>

                        <div className="flex items-center justify-between p-4 bg-gray-700/30 rounded-lg">
                            <span className="text-gray-400">Data Confidence</span>
                            <span className={`font-semibold capitalize ${confidence === 'high' ? 'text-emerald-400' :
                                    confidence === 'medium' ? 'text-amber-400' : 'text-red-400'
                                }`}>
                                {confidence}
                            </span>
                        </div>

                        <div className="p-4 bg-gray-700/30 rounded-lg">
                            <h3 className="text-sm font-medium text-gray-400 mb-2">Your Investment Profile</h3>
                            <div className="grid grid-cols-2 gap-3 text-sm">
                                <div>
                                    <span className="text-gray-500">Budget Range</span>
                                    <p className="text-white">₹{investorInput.budgetMin}L - ₹{investorInput.budgetMax}L</p>
                                </div>
                                <div>
                                    <span className="text-gray-500">Goal</span>
                                    <p className="text-white capitalize">{investorInput.investmentGoal.replace('_', ' ')}</p>
                                </div>
                                <div>
                                    <span className="text-gray-500">Risk Appetite</span>
                                    <p className="text-white capitalize">{investorInput.riskAppetite}</p>
                                </div>
                                <div>
                                    <span className="text-gray-500">Holding Period</span>
                                    <p className="text-white">{investorInput.holdingPeriod === '3-5' ? '3-5 years' : '5-10 years'}</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Download CTA */}
                <div className="glass-card p-8 mb-6 text-center animate-slideUp" style={{ animationDelay: '0.1s' }}>
                    <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-to-br from-emerald-500/20 to-teal-500/20 flex items-center justify-center">
                        <svg className="w-8 h-8 text-emerald-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                        </svg>
                    </div>

                    <h2 className="text-2xl font-bold text-white mb-2">Download Full Report</h2>
                    <p className="text-gray-400 mb-6 max-w-md mx-auto">
                        Get the complete 15-page PDF report with detailed analysis, charts, and actionable recommendations.
                    </p>

                    {/* What's Included */}
                    <div className="text-left max-w-md mx-auto mb-6">
                        <h3 className="text-sm font-medium text-gray-400 mb-3">What's Included:</h3>
                        <ul className="space-y-2">
                            {[
                                'Detailed market fundamentals analysis',
                                'Supply-demand dynamics with charts',
                                'Risk assessment and red flags',
                                'Strategy-specific recommendations',
                                'Comparable micro-market analysis',
                                'Data sources and methodology',
                            ].map((item, i) => (
                                <li key={i} className="flex items-center gap-2 text-sm text-gray-300">
                                    <svg className="w-4 h-4 text-emerald-400 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                    </svg>
                                    {item}
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Payment Placeholder */}
                    <div className="inline-flex items-center gap-4 p-4 bg-gray-700/30 rounded-lg mb-4">
                        <div>
                            <div className="text-sm text-gray-500 line-through">₹2,999</div>
                            <div className="text-3xl font-bold text-white">₹999</div>
                            <div className="text-xs text-emerald-400">Limited time offer</div>
                        </div>
                    </div>

                    <button
                        className="btn-primary text-lg px-8 py-4"
                        onClick={() => alert('Payment integration coming soon! This is an MVP demo.')}
                    >
                        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                        </svg>
                        <span>Proceed to Payment</span>
                    </button>

                    <p className="text-xs text-gray-500 mt-3">
                        🔒 Secure payment • Instant download • 7-day money-back guarantee
                    </p>
                </div>

                {/* Blurred Preview Section */}
                <div className="blur-overlay mb-6 animate-slideUp" style={{ animationDelay: '0.2s' }}>
                    <div className="glass-card p-8 blur-content">
                        <h3 className="text-xl font-semibold text-white mb-4">Market Fundamentals</h3>
                        <div className="space-y-4">
                            <div className="h-4 bg-gray-700 rounded w-full" />
                            <div className="h-4 bg-gray-700 rounded w-5/6" />
                            <div className="h-4 bg-gray-700 rounded w-4/6" />
                            <div className="h-32 bg-gray-700 rounded w-full mt-6" />
                            <div className="h-4 bg-gray-700 rounded w-full" />
                            <div className="h-4 bg-gray-700 rounded w-3/4" />
                        </div>
                    </div>
                </div>

                {/* Mandatory Disclaimer */}
                <div className="disclaimer animate-fadeIn" style={{ animationDelay: '0.3s' }}>
                    <svg className="w-5 h-5 text-amber-400 flex-shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                    </svg>
                    <div>
                        <p className="font-medium text-amber-300 mb-1">Legal Disclaimer</p>
                        <p className="text-sm">
                            This is a data-driven decision support tool, not investment or legal advice.
                            All analysis is based on publicly available data and may contain inaccuracies.
                            Past performance does not guarantee future results. You are solely responsible
                            for your investment decisions. Consult qualified professionals before making
                            any financial commitments.
                        </p>
                    </div>
                </div>

                {/* Navigation */}
                <div className="flex flex-col sm:flex-row gap-4 mt-8">
                    <Link href="/" className="btn-secondary flex-1 justify-center">
                        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                        </svg>
                        <span>New Analysis</span>
                    </Link>
                    <Link href="/scorecard" className="btn-secondary flex-1 justify-center">
                        <span>Back to Scorecard</span>
                    </Link>
                </div>
            </div>
        </div>
    );
}
