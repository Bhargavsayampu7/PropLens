'use client';

import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useApp } from '@/lib/context/AppContext';
import { getEvidenceData } from '@/lib/data/mock-data';
import { EvidenceData } from '@/types';

// Accordion component
function Accordion({
    id,
    title,
    icon,
    children,
    defaultOpen = false,
}: {
    id: string;
    title: string;
    icon: string;
    children: React.ReactNode;
    defaultOpen?: boolean;
}) {
    const [isOpen, setIsOpen] = useState(defaultOpen);

    return (
        <div id={id} className="accordion-item">
            <button
                className="accordion-header w-full"
                onClick={() => setIsOpen(!isOpen)}
            >
                <div className="flex items-center gap-3">
                    <span className="text-xl">{icon}</span>
                    <span className="font-medium text-white">{title}</span>
                </div>
                <svg
                    className={`w-5 h-5 text-gray-400 transition-transform ${isOpen ? 'rotate-180' : ''}`}
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
            </button>
            <div className={`accordion-content ${isOpen ? 'open' : ''}`}>
                {children}
            </div>
        </div>
    );
}

// Tag component
function Tag({ children, color = 'gray' }: { children: React.ReactNode; color?: 'gray' | 'green' | 'amber' | 'red' }) {
    const colors = {
        gray: 'bg-gray-500/20 text-gray-300',
        green: 'bg-emerald-500/20 text-emerald-300',
        amber: 'bg-amber-500/20 text-amber-300',
        red: 'bg-red-500/20 text-red-300',
    };

    return (
        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${colors[color]}`}>
            {children}
        </span>
    );
}

// Growth band indicator
function GrowthBandIndicator({ band }: { band: 'high' | 'medium' | 'low' }) {
    const config = {
        high: { label: 'High Growth', color: 'green' as const, width: '100%' },
        medium: { label: 'Medium Growth', color: 'amber' as const, width: '66%' },
        low: { label: 'Low Growth', color: 'red' as const, width: '33%' },
    };

    const { label, color, width } = config[band];

    return (
        <div className="mb-4">
            <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-gray-400">City Growth Band</span>
                <Tag color={color}>{label}</Tag>
            </div>
            <div className="w-full h-2 bg-gray-700 rounded-full overflow-hidden">
                <div
                    className={`h-full rounded-full transition-all duration-500 ${color === 'green' ? 'bg-emerald-500' : color === 'amber' ? 'bg-amber-500' : 'bg-red-500'
                        }`}
                    style={{ width }}
                />
            </div>
        </div>
    );
}

// Simple bar chart for handover clustering
function HandoverChart({ data }: { data: { year: number; units: number }[] }) {
    const maxUnits = Math.max(...data.map(d => d.units));

    return (
        <div className="space-y-3">
            <h4 className="text-sm font-medium text-gray-400">Handover Year Clustering</h4>
            {data.map(({ year, units }) => (
                <div key={year} className="flex items-center gap-3">
                    <span className="text-sm text-gray-400 w-12">{year}</span>
                    <div className="flex-1 h-6 bg-gray-700/50 rounded overflow-hidden">
                        <div
                            className="h-full bg-gradient-to-r from-indigo-500 to-purple-500 rounded flex items-center justify-end pr-2"
                            style={{ width: `${(units / maxUnits) * 100}%` }}
                        >
                            <span className="text-xs text-white font-medium">{units.toLocaleString()}</span>
                        </div>
                    </div>
                </div>
            ))}
        </div>
    );
}

// Unit mix breakdown
function UnitMixBreakdown({ data }: { data: { type: string; percentage: number }[] }) {
    const colors = ['bg-indigo-500', 'bg-purple-500', 'bg-pink-500', 'bg-rose-500'];

    return (
        <div className="space-y-3">
            <h4 className="text-sm font-medium text-gray-400">Unit Mix Breakdown</h4>
            <div className="h-4 w-full rounded-full overflow-hidden flex">
                {data.map((item, i) => (
                    <div
                        key={item.type}
                        className={`h-full ${colors[i % colors.length]}`}
                        style={{ width: `${item.percentage}%` }}
                        title={`${item.type}: ${item.percentage}%`}
                    />
                ))}
            </div>
            <div className="flex flex-wrap gap-3">
                {data.map((item, i) => (
                    <div key={item.type} className="flex items-center gap-2 text-sm">
                        <div className={`w-3 h-3 rounded ${colors[i % colors.length]}`} />
                        <span className="text-gray-400">{item.type}: {item.percentage}%</span>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default function EvidencePage() {
    const router = useRouter();
    const { scoreResult, investorInput } = useApp();
    const [evidenceData, setEvidenceData] = useState<EvidenceData | null>(null);

    useEffect(() => {
        if (!scoreResult) {
            router.push('/');
            return;
        }

        // Get evidence data
        const localityId = `${investorInput?.city.toLowerCase()}_${investorInput?.locality.toLowerCase().replace(/\s+/g, '_')}`;
        const data = getEvidenceData(localityId);
        setEvidenceData(data);
    }, [scoreResult, investorInput, router]);

    if (!scoreResult || !evidenceData) {
        return (
            <div className="container flex items-center justify-center min-h-[60vh]">
                <div className="text-center">
                    <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-indigo-500/20 flex items-center justify-center animate-pulse">
                        <svg className="w-8 h-8 text-indigo-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                        </svg>
                    </div>
                    <p className="text-gray-400">Loading evidence...</p>
                </div>
            </div>
        );
    }

    const { jobsAndEconomy, socialInfrastructure, supplyAnalysis, redFlags } = evidenceData;

    return (
        <div className="container">
            <div className="max-w-3xl mx-auto">
                {/* Back Button */}
                <Link
                    href="/scorecard"
                    className="inline-flex items-center gap-2 text-gray-400 hover:text-white transition-colors mb-8"
                >
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                    </svg>
                    Back to Scorecard
                </Link>

                {/* Header */}
                <header className="mb-8 animate-fadeIn">
                    <h1 className="text-3xl font-bold text-white mb-2">Evidence & Insights</h1>
                    <p className="text-gray-400">
                        Detailed breakdown for <span className="text-white">{scoreResult.locality}, {scoreResult.city}</span>
                    </p>
                </header>

                {/* Trust Message */}
                <div className="glass-card p-4 mb-8 flex items-center gap-3 animate-slideUp">
                    <div className="w-10 h-10 rounded-full bg-emerald-500/20 flex items-center justify-center flex-shrink-0">
                        <svg className="w-5 h-5 text-emerald-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                        </svg>
                    </div>
                    <p className="text-sm text-gray-300">
                        <span className="font-medium text-white">Why should you believe this?</span>
                        {' '}All scores are backed by the evidence below. No hidden logic.
                    </p>
                </div>

                {/* Accordion Sections */}
                <div className="space-y-3">
                    {/* Jobs & Economy */}
                    <Accordion id="demand" title="Jobs & Economy" icon="💼" defaultOpen>
                        <GrowthBandIndicator band={jobsAndEconomy.cityGrowthBand} />

                        <div className="mb-4">
                            <span className="text-sm text-gray-400">Office Absorption Proxy</span>
                            <p className="text-white">{jobsAndEconomy.officeAbsorptionProxy}</p>
                        </div>

                        <div>
                            <span className="text-sm text-gray-400 block mb-2">Industry Concentration</span>
                            <div className="flex flex-wrap gap-2">
                                {jobsAndEconomy.industryConcentrationTags.map((tag) => (
                                    <Tag key={tag} color="green">{tag}</Tag>
                                ))}
                            </div>
                        </div>
                    </Accordion>

                    {/* Social Infrastructure */}
                    <Accordion id="social" title="Social Infrastructure" icon="🏫">
                        <div className="grid grid-cols-3 gap-4 mb-4">
                            <div className="text-center p-3 bg-gray-700/30 rounded-lg">
                                <div className="text-2xl font-bold text-white">{socialInfrastructure.schools.ib}</div>
                                <div className="text-xs text-gray-400">IB Schools</div>
                            </div>
                            <div className="text-center p-3 bg-gray-700/30 rounded-lg">
                                <div className="text-2xl font-bold text-white">{socialInfrastructure.schools.cbse}</div>
                                <div className="text-xs text-gray-400">CBSE Schools</div>
                            </div>
                            <div className="text-center p-3 bg-gray-700/30 rounded-lg">
                                <div className="text-2xl font-bold text-white">{socialInfrastructure.schools.state}</div>
                                <div className="text-xs text-gray-400">State Board</div>
                            </div>
                        </div>

                        <div className="mb-4">
                            <span className="text-sm text-gray-400">Avg Restaurant Spend Proxy</span>
                            <p className="text-white capitalize">{socialInfrastructure.avgRestaurantSpendProxy}</p>
                        </div>

                        <div>
                            <span className="text-sm text-gray-400 block mb-2">Connectivity Notes</span>
                            <ul className="space-y-1">
                                {socialInfrastructure.connectivityNotes.map((note, i) => (
                                    <li key={i} className="flex items-center gap-2 text-sm text-gray-300">
                                        <svg className="w-4 h-4 text-emerald-400 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                        </svg>
                                        {note}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </Accordion>

                    {/* Supply Analysis */}
                    <Accordion id="supply" title="Supply Analysis" icon="🏗️">
                        <div className="grid grid-cols-2 gap-4 mb-6">
                            <div className="p-4 bg-gray-700/30 rounded-lg">
                                <div className="text-3xl font-bold text-white mb-1">
                                    {supplyAnalysis.activeProjects}
                                </div>
                                <div className="text-sm text-gray-400">Active Projects</div>
                            </div>
                            <div className="p-4 bg-gray-700/30 rounded-lg">
                                <div className="text-3xl font-bold text-white mb-1">
                                    {supplyAnalysis.unitsUnderConstruction.toLocaleString()}
                                </div>
                                <div className="text-sm text-gray-400">Units Under Construction</div>
                            </div>
                        </div>

                        <div className="mb-6">
                            <HandoverChart data={supplyAnalysis.handoverYearClustering} />
                        </div>

                        <UnitMixBreakdown data={supplyAnalysis.unitMixBreakdown} />
                    </Accordion>

                    {/* Red Flags */}
                    <Accordion id="execution" title="Red Flags & Limitations" icon="⚠️">
                        {redFlags.oversupplyWarning && (
                            <div className="flex items-start gap-3 p-3 bg-red-500/10 border border-red-500/30 rounded-lg mb-4">
                                <svg className="w-5 h-5 text-red-400 flex-shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                                </svg>
                                <div>
                                    <p className="font-medium text-red-300">Oversupply Warning</p>
                                    <p className="text-sm text-gray-400">High inventory levels may pressure prices</p>
                                </div>
                            </div>
                        )}

                        {redFlags.executionRiskIndicators.length > 0 && (
                            <div className="mb-4">
                                <span className="text-sm text-gray-400 block mb-2">Execution Risk Indicators</span>
                                <ul className="space-y-2">
                                    {redFlags.executionRiskIndicators.map((indicator, i) => (
                                        <li key={i} className="flex items-center gap-2 text-sm text-amber-300">
                                            <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />
                                            {indicator}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        )}

                        {redFlags.dataLimitations.length > 0 && (
                            <div>
                                <span className="text-sm text-gray-400 block mb-2">Data Limitations</span>
                                <ul className="space-y-2">
                                    {redFlags.dataLimitations.map((limitation, i) => (
                                        <li key={i} className="flex items-center gap-2 text-sm text-gray-400">
                                            <span className="w-1.5 h-1.5 rounded-full bg-gray-500" />
                                            {limitation}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        )}

                        {!redFlags.oversupplyWarning &&
                            redFlags.executionRiskIndicators.length === 0 &&
                            redFlags.dataLimitations.length === 0 && (
                                <div className="flex items-center gap-3 text-emerald-400">
                                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                                    </svg>
                                    <span>No significant red flags identified</span>
                                </div>
                            )}
                    </Accordion>
                </div>

                {/* Navigation */}
                <div className="flex flex-col sm:flex-row gap-4 mt-8">
                    <Link href="/strategy" className="btn-primary flex-1 justify-center">
                        <span>View Strategy Fit</span>
                        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                        </svg>
                    </Link>
                    <Link href="/report" className="btn-secondary flex-1 justify-center">
                        <span>Download Report</span>
                    </Link>
                </div>
            </div>
        </div>
    );
}
