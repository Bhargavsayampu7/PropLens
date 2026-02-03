'use client';

import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useApp } from '@/lib/context/AppContext';
import { getStrategyAnalysis } from '@/lib/data/mock-data';
import { StrategyAnalysis, StrategyStatus } from '@/types';

// Strategy status icon
function getStatusIcon(status: StrategyStatus) {
    switch (status) {
        case 'recommended':
            return '✅';
        case 'moderate':
            return '⚠️';
        case 'not_recommended':
            return '❌';
    }
}

// Strategy status color
function getStatusColor(status: StrategyStatus) {
    switch (status) {
        case 'recommended':
            return 'text-emerald-400';
        case 'moderate':
            return 'text-amber-400';
        case 'not_recommended':
            return 'text-red-400';
    }
}

// Strategy status label
function getStatusLabel(status: StrategyStatus) {
    switch (status) {
        case 'recommended':
            return 'Recommended';
        case 'moderate':
            return 'Moderate';
        case 'not_recommended':
            return 'Not Recommended';
    }
}

// Strategy Card Component
function StrategyCard({
    title,
    icon,
    status,
    holdingPeriod,
    reasons,
    riskDisclaimer,
    delay,
}: {
    title: string;
    icon: string;
    status: StrategyStatus;
    holdingPeriod: string;
    reasons: string[];
    riskDisclaimer: string;
    delay: number;
}) {
    const statusIcon = getStatusIcon(status);
    const statusColor = getStatusColor(status);
    const statusLabel = getStatusLabel(status);

    return (
        <div
            className="glass-card p-6 stagger-item"
            style={{ animationDelay: `${delay}s` }}
        >
            {/* Header */}
            <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-indigo-500/20 to-purple-500/20 flex items-center justify-center text-2xl">
                        {icon}
                    </div>
                    <div>
                        <h3 className="text-xl font-semibold text-white">{title}</h3>
                        <p className="text-sm text-gray-400">{holdingPeriod}</p>
                    </div>
                </div>
                <div className={`text-3xl ${statusColor}`}>
                    {statusIcon}
                </div>
            </div>

            {/* Status */}
            <div className="mb-4">
                <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${statusColor} bg-current bg-opacity-10`}>
                    {statusLabel}
                </span>
            </div>

            {/* Reasons */}
            <div className="mb-4">
                <h4 className="text-sm font-medium text-gray-400 mb-2">Key Factors</h4>
                <ul className="space-y-2">
                    {reasons.map((reason, i) => (
                        <li key={i} className="flex items-start gap-2 text-sm text-gray-300">
                            <span className="w-1.5 h-1.5 rounded-full bg-indigo-400 mt-1.5 flex-shrink-0" />
                            <span>{reason}</span>
                        </li>
                    ))}
                </ul>
            </div>

            {/* Risk Disclaimer */}
            <div className="pt-4 border-t border-gray-700/50">
                <div className="flex items-start gap-2">
                    <svg className="w-4 h-4 text-amber-400 flex-shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                    </svg>
                    <p className="text-xs text-gray-500">{riskDisclaimer}</p>
                </div>
            </div>
        </div>
    );
}

export default function StrategyPage() {
    const router = useRouter();
    const { scoreResult, investorInput } = useApp();
    const [strategyData, setStrategyData] = useState<StrategyAnalysis | null>(null);

    useEffect(() => {
        if (!scoreResult || !investorInput) {
            router.push('/');
            return;
        }

        // Get strategy analysis
        const localityId = `${investorInput.city.toLowerCase()}_${investorInput.locality.toLowerCase().replace(/\s+/g, '_')}`;
        const data = getStrategyAnalysis(localityId, investorInput.holdingPeriod);
        setStrategyData(data);
    }, [scoreResult, investorInput, router]);

    if (!scoreResult || !strategyData) {
        return (
            <div className="container flex items-center justify-center min-h-[60vh]">
                <div className="text-center">
                    <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-indigo-500/20 flex items-center justify-center animate-pulse">
                        <svg className="w-8 h-8 text-indigo-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                        </svg>
                    </div>
                    <p className="text-gray-400">Loading strategy analysis...</p>
                </div>
            </div>
        );
    }

    const { flipStrategy, rentalStrategy } = strategyData;

    return (
        <div className="container">
            <div className="max-w-4xl mx-auto">
                {/* Back Button */}
                <Link
                    href="/evidence"
                    className="inline-flex items-center gap-2 text-gray-400 hover:text-white transition-colors mb-8"
                >
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                    </svg>
                    Back to Evidence
                </Link>

                {/* Header */}
                <header className="mb-8 animate-fadeIn">
                    <h1 className="text-3xl font-bold text-white mb-2">Strategy Fit Analysis</h1>
                    <p className="text-gray-400">
                        How does <span className="text-white">{scoreResult.locality}</span> align with different investment strategies?
                    </p>
                </header>

                {/* Info Banner */}
                <div className="glass-card p-4 mb-8 flex items-start gap-3 animate-slideUp">
                    <div className="w-10 h-10 rounded-full bg-indigo-500/20 flex items-center justify-center flex-shrink-0">
                        <svg className="w-5 h-5 text-indigo-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                    </div>
                    <div>
                        <p className="text-sm text-gray-300">
                            <span className="font-medium text-white">Strategy alignment is context-specific.</span>
                            {' '}These recommendations are based on your selected holding period of{' '}
                            <span className="text-indigo-400">{investorInput?.holdingPeriod === '3-5' ? '3-5 years' : '5-10 years'}</span>.
                        </p>
                    </div>
                </div>

                {/* Strategy Cards */}
                <div className="grid md:grid-cols-2 gap-6 mb-8">
                    <StrategyCard
                        title="Flip Strategy"
                        icon="📈"
                        status={flipStrategy.status}
                        holdingPeriod={flipStrategy.holdingPeriod}
                        reasons={flipStrategy.reasons}
                        riskDisclaimer={flipStrategy.riskDisclaimer}
                        delay={0.1}
                    />

                    <StrategyCard
                        title="Rental Strategy"
                        icon="🏠"
                        status={rentalStrategy.status}
                        holdingPeriod={rentalStrategy.holdingPeriod}
                        reasons={rentalStrategy.reasons}
                        riskDisclaimer={rentalStrategy.riskDisclaimer}
                        delay={0.2}
                    />
                </div>

                {/* Important Note */}
                <div className="glass-card p-6 mb-8 animate-slideUp" style={{ animationDelay: '0.3s' }}>
                    <div className="flex items-start gap-3">
                        <svg className="w-6 h-6 text-amber-400 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                        </svg>
                        <div>
                            <h3 className="text-lg font-semibold text-white mb-2">Important Considerations</h3>
                            <ul className="space-y-2 text-sm text-gray-400">
                                <li className="flex items-start gap-2">
                                    <span className="w-1.5 h-1.5 rounded-full bg-amber-400 mt-1.5 flex-shrink-0" />
                                    <span>Strategy fit is based on current market conditions and may change</span>
                                </li>
                                <li className="flex items-start gap-2">
                                    <span className="w-1.5 h-1.5 rounded-full bg-amber-400 mt-1.5 flex-shrink-0" />
                                    <span>Individual property selection within the micro-market matters significantly</span>
                                </li>
                                <li className="flex items-start gap-2">
                                    <span className="w-1.5 h-1.5 rounded-full bg-amber-400 mt-1.5 flex-shrink-0" />
                                    <span>Tax implications and personal financial situation should be considered separately</span>
                                </li>
                                <li className="flex items-start gap-2">
                                    <span className="w-1.5 h-1.5 rounded-full bg-amber-400 mt-1.5 flex-shrink-0" />
                                    <span>This analysis does not account for specific builder reputation or project quality</span>
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>

                {/* Navigation */}
                <div className="flex flex-col sm:flex-row gap-4">
                    <Link href="/report" className="btn-primary flex-1 justify-center">
                        <span>Download Full Report</span>
                        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                        </svg>
                    </Link>
                    <Link href="/scorecard" className="btn-secondary flex-1 justify-center">
                        <span>Back to Scorecard</span>
                    </Link>
                </div>
            </div>
        </div>
    );
}
