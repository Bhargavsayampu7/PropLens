// PropTech MVP - Core Scoring Engine
// Deterministic scoring logic - same input always produces same output

import {
    InvestorInput,
    MicroMarketScore,
    DemandScore,
    SupplyScore,
    AffordabilityScore,
    ExecutionScore,
    VerdictType,
    ConfidenceLevel
} from '@/types';
import { getLocalityData } from '@/lib/data/mock-data';

// Score weights as per specification
const WEIGHTS = {
    demand: 0.30,
    supply: 0.30,
    affordability: 0.20,
    execution: 0.20,
};

// =====================
// Demand Strength Calculator (0-30)
// =====================
export function calculateDemandScore(localityId: string): DemandScore {
    const data = getLocalityData(localityId);

    let score = 0;
    const details: string[] = [];

    // GDP Band scoring (0-10)
    if (data.gdpBand === 'high') {
        score += 10;
        details.push('High city GDP growth band (+10)');
    } else if (data.gdpBand === 'medium') {
        score += 6;
        details.push('Moderate city GDP growth band (+6)');
    } else {
        score += 3;
        details.push('Low city GDP growth band (+3)');
    }

    // Office absorption scoring (0-12)
    if (data.officeAbsorption === 'strong') {
        score += 12;
        details.push('Strong office space absorption (+12)');
    } else if (data.officeAbsorption === 'moderate') {
        score += 7;
        details.push('Moderate office space absorption (+7)');
    } else {
        score += 3;
        details.push('Weak office space absorption (+3)');
    }

    // Industry agglomeration scoring (0-8)
    const industryScore = Math.min(8, data.industryTags.length * 2);
    score += industryScore;
    details.push(`${data.industryTags.length} key industries present (+${industryScore})`);

    let explanation = '';
    if (score >= 25) {
        explanation = 'Strong job market and economic fundamentals';
    } else if (score >= 15) {
        explanation = 'Moderate economic activity in the area';
    } else {
        explanation = 'Limited economic drivers present';
    }

    return {
        score,
        maxScore: 30,
        explanation,
        details,
        gdpBand: data.gdpBand,
        officeAbsorption: data.officeAbsorption,
        industryTags: data.industryTags,
    };
}

// =====================
// Supply Risk Calculator (0-30)
// =====================
export function calculateSupplyScore(localityId: string): SupplyScore {
    const data = getLocalityData(localityId);

    let score = 30; // Start from maximum and deduct for risks
    const details: string[] = [];

    // Units under construction risk
    if (data.unitsUnderConstruction > 5000) {
        score -= 12;
        details.push(`High inventory: ${data.unitsUnderConstruction} units under construction (-12)`);
    } else if (data.unitsUnderConstruction > 2000) {
        score -= 6;
        details.push(`Moderate inventory: ${data.unitsUnderConstruction} units under construction (-6)`);
    } else {
        details.push(`Healthy inventory: ${data.unitsUnderConstruction} units under construction (+0)`);
    }

    // Handover clustering risk (supply wall)
    const peakYearUnits = Math.max(...data.handoverYearClustering.map(h => h.units));
    if (peakYearUnits > 2000) {
        score -= 8;
        details.push(`Supply wall risk: ${peakYearUnits} units in peak year (-8)`);
    } else if (peakYearUnits > 1000) {
        score -= 4;
        details.push(`Moderate clustering: ${peakYearUnits} units in peak year (-4)`);
    }

    // Unit mix mismatch
    if (data.unitMixMismatch) {
        score -= 5;
        details.push('Unit mix mismatch with demand (-5)');
    }

    score = Math.max(0, score);

    let explanation = '';
    if (score >= 25) {
        explanation = 'Balanced supply, healthy absorption expected';
    } else if (score >= 15) {
        explanation = 'Mild oversupply, monitor carefully';
    } else {
        explanation = 'Supply wall risk, potential price pressure';
    }

    return {
        score,
        maxScore: 30,
        explanation,
        details,
        activeProjects: data.activeProjects,
        unitsUnderConstruction: data.unitsUnderConstruction,
        handoverYearClustering: data.handoverYearClustering,
        unitMixMismatch: data.unitMixMismatch,
    };
}

// =====================
// Affordability Match Calculator (0-20)
// =====================
export function calculateAffordabilityScore(
    localityId: string,
    input: InvestorInput
): AffordabilityScore {
    const data = getLocalityData(localityId);

    // Calculate EMI for mid-budget property
    const propertyValue = (input.budgetMin + input.budgetMax) / 2;
    const loanAmount = propertyValue * 0.80; // 80% LTV
    const monthlyRate = 0.085 / 12; // 8.5% annual rate
    const tenure = 240; // 20 years

    const emiEstimate = Math.round(
        (loanAmount * 100000 * monthlyRate * Math.pow(1 + monthlyRate, tenure)) /
        (Math.pow(1 + monthlyRate, tenure) - 1)
    );

    const monthlyIncome = (data.salaryProxy * 100000) / 12;
    const emiToIncomeRatio = Math.round((emiEstimate / monthlyIncome) * 100);

    let score = 0;
    const details: string[] = [];

    if (emiToIncomeRatio <= 35) {
        score = 20;
        details.push(`EMI is ${emiToIncomeRatio}% of income (healthy ≤35%)`);
    } else if (emiToIncomeRatio <= 45) {
        score = 14;
        details.push(`EMI is ${emiToIncomeRatio}% of income (stretched, 35-45%)`);
    } else if (emiToIncomeRatio <= 55) {
        score = 8;
        details.push(`EMI is ${emiToIncomeRatio}% of income (strained, 45-55%)`);
    } else {
        score = 4;
        details.push(`EMI is ${emiToIncomeRatio}% of income (misaligned >55%)`);
    }

    details.push(`Estimated EMI: ₹${(emiEstimate / 1000).toFixed(0)}K/month`);
    details.push(`Area median salary: ₹${data.salaryProxy}L/year`);

    let explanation = '';
    if (score >= 16) {
        explanation = 'Strong affordability match for the area';
    } else if (score >= 8) {
        explanation = 'Affordability is stretched but feasible';
    } else {
        explanation = 'Price-to-income ratio is concerning';
    }

    return {
        score,
        maxScore: 20,
        explanation,
        details,
        salaryProxy: data.salaryProxy,
        emiEstimate,
        emiToIncomeRatio,
    };
}

// =====================
// Execution Risk Calculator (0-20)
// =====================
export function calculateExecutionScore(localityId: string): ExecutionScore {
    const data = getLocalityData(localityId);

    let score = 20; // Start from maximum and deduct for risks
    const details: string[] = [];

    // Developer track record
    if (data.developerTrackRecord === 'risky') {
        score -= 10;
        details.push('Developer track record concerns (-10)');
    } else if (data.developerTrackRecord === 'mixed') {
        score -= 5;
        details.push('Mixed developer track record (-5)');
    } else {
        details.push('Clean developer track record (+0)');
    }

    // Project scale jump
    if (data.projectScaleJump) {
        score -= 4;
        details.push('Large project scale jump from developer norm (-4)');
    }

    // Aggressive launch patterns
    if (data.aggressiveLaunchPatterns) {
        score -= 4;
        details.push('Aggressive launch patterns detected (-4)');
    }

    score = Math.max(0, score);

    let explanation = '';
    if (score >= 16) {
        explanation = 'Clean execution profile, low delivery risk';
    } else if (score >= 8) {
        explanation = 'Some execution concerns to monitor';
    } else {
        explanation = 'High execution risk, due diligence critical';
    }

    return {
        score,
        maxScore: 20,
        explanation,
        details,
        developerTrackRecord: data.developerTrackRecord,
        projectScaleJump: data.projectScaleJump,
        aggressiveLaunchPatterns: data.aggressiveLaunchPatterns,
    };
}

// =====================
// Verdict Calculator
// =====================
export function calculateVerdict(overallScore: number): VerdictType {
    if (overallScore >= 75) return 'attractive';
    if (overallScore >= 55) return 'caution';
    return 'avoid';
}

// =====================
// Confidence Calculator
// =====================
export function calculateConfidence(localityId: string): ConfidenceLevel {
    const data = getLocalityData(localityId);

    // Based on data completeness and recency
    if (data.dataQuality >= 80) return 'high';
    if (data.dataQuality >= 50) return 'medium';
    return 'low';
}

// =====================
// Main Scoring Function
// =====================
export function calculateMicroMarketScore(input: InvestorInput): MicroMarketScore {
    const localityId = `${input.city.toLowerCase()}_${input.locality.toLowerCase().replace(/\s+/g, '_')}`;

    const demandScore = calculateDemandScore(localityId);
    const supplyScore = calculateSupplyScore(localityId);
    const affordabilityScore = calculateAffordabilityScore(localityId, input);
    const executionScore = calculateExecutionScore(localityId);

    // Calculate weighted overall score
    const overallScore = Math.round(
        (demandScore.score * WEIGHTS.demand) +
        (supplyScore.score * WEIGHTS.supply) +
        (affordabilityScore.score * WEIGHTS.affordability) +
        (executionScore.score * WEIGHTS.execution)
    );

    // Normalize to 0-100 scale
    const maxPossible =
        30 * WEIGHTS.demand +
        30 * WEIGHTS.supply +
        20 * WEIGHTS.affordability +
        20 * WEIGHTS.execution;

    const normalizedScore = Math.round((overallScore / maxPossible) * 100);

    return {
        locality: input.locality,
        city: input.city,
        overallScore: normalizedScore,
        verdict: calculateVerdict(normalizedScore),
        confidence: calculateConfidence(localityId),
        demandScore,
        supplyScore,
        affordabilityScore,
        executionScore,
        timestamp: new Date().toISOString(),
    };
}
