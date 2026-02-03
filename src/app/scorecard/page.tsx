'use client';

import React, { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useApp } from '@/lib/context/AppContext';

// Score indicator colors based on percentage
function getScoreColor(score: number, max: number): string {
    const percentage = (score / max) * 100;
    if (percentage >= 80) return 'score-high';
    if (percentage >= 50) return 'score-medium';
    return 'score-low';
}

// Verdict badge component
function VerdictBadge({ verdict }: { verdict: 'attractive' | 'caution' | 'avoid' }) {
    const config = {
        attractive: { icon: '🟢', label: 'Attractive', className: 'verdict-attractive' },
        caution: { icon: '🟡', label: 'Caution', className: 'verdict-caution' },
        avoid: { icon: '🔴', label: 'Avoid', className: 'verdict-avoid' },
    };

    const { icon, label, className } = config[verdict];

    return (
        <div className={`verdict-badge ${className}`}>
            <span>{icon}</span>
            <span>{label}</span>
        </div>
    );
}

// Confidence badge component
function ConfidenceBadge({ level }: { level: 'high' | 'medium' | 'low' }) {
    const config = {
        high: { icon: '✓', label: 'High Confidence', className: 'confidence-high' },
        medium: { icon: '~', label: 'Medium Confidence', className: 'confidence-medium' },
        low: { icon: '?', label: 'Low Confidence', className: 'confidence-low' },
    };

    const { icon, label, className } = config[level];

    return (
        <div className={`confidence-badge ${className}`}>
            <span>{icon}</span>
            <span>{label}</span>
        </div>
    );
}

// Score card component
function ScoreCard({
    title,
    score,
    maxScore,
    explanation,
    linkTo,
    delay,
}: {
    title: string;
    score: number;
    maxScore: number;
    explanation: string;
    linkTo: string;
    delay: number;
}) {
    const colorClass = getScoreColor(score, maxScore);

    return (
        <div
            className="score-card stagger-item"
            style={{ animationDelay: `${delay}s` }}
        >
            <div className="flex items-start justify-between mb-3">
                <h3 className="text-sm font-medium text-gray-400 uppercase tracking-wide">
                    {title}
                </h3>
                <div className={`score-indicator ${colorClass}`}>
                    {score}/{maxScore}
                </div>
            </div>
            <p className="text-sm text-gray-300 mb-4">
                {explanation}
            </p>
            <Link
                href={linkTo}
                className="text-sm text-indigo-400 hover:text-indigo-300 inline-flex items-center gap-1 transition-colors"
            >
                View details
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
            </Link>
        </div>
    );
}

// Overall score ring
function ScoreRing({ score }: { score: number }) {
    const radius = 70;
    const circumference = 2 * Math.PI * radius;
    const strokeDashoffset = circumference - (score / 100) * circumference;

    const getColor = () => {
        if (score >= 75) return '#10b981';
        if (score >= 55) return '#f59e0b';
        return '#ef4444';
    };

    return (
        <div className="progress-ring">
            <svg width="160" height="160">
                <circle
                    className="progress-ring-bg"
                    strokeWidth="8"
                    fill="transparent"
                    r={radius}
                    cx="80"
                    cy="80"
                />
                <circle
                    className="progress-ring-progress"
                    stroke={getColor()}
                    strokeWidth="8"
                    fill="transparent"
                    r={radius}
                    cx="80"
                    cy="80"
                    style={{
                        strokeDasharray: circumference,
                        strokeDashoffset,
                    }}
                />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-4xl font-bold text-white">{score}</span>
                <span className="text-sm text-gray-400">out of 100</span>
            </div>
        </div>
    );
}

export default function ScorecardPage() {
    const router = useRouter();
    const { scoreResult, investorInput, isLoading } = useApp();

    // Redirect if no score result
    useEffect(() => {
        if (!isLoading && !scoreResult) {
            router.push('/');
        }
    }, [scoreResult, isLoading, router]);

    if (!scoreResult || !investorInput) {
        return (
            <div className="container flex items-center justify-center min-h-[60vh]">
                <div className="text-center">
                    <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-indigo-500/20 flex items-center justify-center animate-pulse">
                        <svg className="w-8 h-8 text-indigo-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                        </svg>
                    </div>
                    <p className="text-gray-400">Loading analysis...</p>
                </div>
            </div>
        );
    }

    const {
        locality,
        city,
        overallScore,
        verdict,
        confidence,
        demandScore,
        supplyScore,
        affordabilityScore,
        executionScore
    } = scoreResult;

    // Strategy fit summary based on investment goal
    const strategyFitSummary = investorInput.investmentGoal === 'capital_appreciation'
        ? verdict === 'attractive'
            ? 'Strong fundamentals support capital appreciation strategy'
            : verdict === 'caution'
                ? 'Mixed signals for appreciation, consider longer holding period'
                : 'Not recommended for capital appreciation'
        : verdict === 'attractive'
            ? 'Good rental yield potential with stable demand'
            : verdict === 'caution'
                ? 'Moderate rental potential, EMI may exceed rent initially'
                : 'Rental yield unlikely to cover costs';

    return (
        <div className="container">
            <div className="max-w-4xl mx-auto">
                {/* Back Button */}
                <Link
                    href="/"
                    className="inline-flex items-center gap-2 text-gray-400 hover:text-white transition-colors mb-8"
                >
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                    </svg>
                    New Analysis
                </Link>

                {/* Header Section */}
                <header className="text-center mb-12 animate-fadeIn">
                    <div className="mb-6">
                        <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">
                            {locality}
                        </h1>
                        <p className="text-lg text-gray-400">{city}</p>
                    </div>

                    {/* Score Ring */}
                    <div className="flex flex-col items-center gap-4 mb-6">
                        <ScoreRing score={overallScore} />
                        <VerdictBadge verdict={verdict} />
                    </div>

                    <ConfidenceBadge level={confidence} />
                </header>

                {/* Score Cards Grid */}
                <div className="grid-2 mb-8">
                    <ScoreCard
                        title="Demand Strength"
                        score={demandScore.score}
                        maxScore={demandScore.maxScore}
                        explanation={demandScore.explanation}
                        linkTo="/evidence#demand"
                        delay={0.1}
                    />
                    <ScoreCard
                        title="Supply Risk"
                        score={supplyScore.score}
                        maxScore={supplyScore.maxScore}
                        explanation={supplyScore.explanation}
                        linkTo="/evidence#supply"
                        delay={0.2}
                    />
                    <ScoreCard
                        title="Affordability Match"
                        score={affordabilityScore.score}
                        maxScore={affordabilityScore.maxScore}
                        explanation={affordabilityScore.explanation}
                        linkTo="/evidence#affordability"
                        delay={0.3}
                    />
                    <ScoreCard
                        title="Execution Risk"
                        score={executionScore.score}
                        maxScore={executionScore.maxScore}
                        explanation={executionScore.explanation}
                        linkTo="/evidence#execution"
                        delay={0.4}
                    />
                </div>

                {/* Strategy Fit Summary */}
                <div className="glass-card p-6 mb-6 animate-slideUp" style={{ animationDelay: '0.5s' }}>
                    <div className="flex items-start gap-4">
                        <div className="w-12 h-12 rounded-xl bg-indigo-500/20 flex items-center justify-center flex-shrink-0">
                            <span className="text-2xl">
                                {investorInput.investmentGoal === 'capital_appreciation' ? '📈' : '🏠'}
                            </span>
                        </div>
                        <div>
                            <h3 className="text-lg font-semibold text-white mb-1">
                                Strategy Fit: {investorInput.investmentGoal === 'capital_appreciation' ? 'Capital Appreciation' : 'Rental Income'}
                            </h3>
                            <p className="text-gray-400">
                                {strategyFitSummary}
                            </p>
                        </div>
                    </div>
                </div>

                {/* Navigation Buttons */}
                <div className="flex flex-col sm:flex-row gap-4 mb-8">
                    <Link href="/evidence" className="btn-primary flex-1 justify-center">
                        <span>View Full Evidence</span>
                        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                        </svg>
                    </Link>
                    <Link href="/strategy" className="btn-secondary flex-1 justify-center">
                        <span>Strategy Analysis</span>
                    </Link>
                </div>

                {/* Disclaimer */}
                <div className="disclaimer animate-fadeIn" style={{ animationDelay: '0.6s' }}>
                    <svg className="w-5 h-5 text-amber-400 flex-shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                    </svg>
                    <p>
                        This is a data-driven decision support tool, not investment or legal advice.
                        Past performance does not guarantee future results. Always conduct your own due diligence.
                    </p>
                </div>
            </div>
        </div>
    );
}
