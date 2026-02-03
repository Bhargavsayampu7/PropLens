// PropTech MVP - Mock Data Layer
// Realistic data for MVP demonstration

import { City, Locality, EvidenceData, StrategyAnalysis } from '@/types';

// =====================
// Cities Data
// =====================
export const cities: City[] = [
    { id: 'bangalore', name: 'Bangalore', state: 'Karnataka' },
    { id: 'mumbai', name: 'Mumbai', state: 'Maharashtra' },
    { id: 'delhi_ncr', name: 'Delhi NCR', state: 'Delhi' },
    { id: 'hyderabad', name: 'Hyderabad', state: 'Telangana' },
    { id: 'pune', name: 'Pune', state: 'Maharashtra' },
    { id: 'chennai', name: 'Chennai', state: 'Tamil Nadu' },
    { id: 'kolkata', name: 'Kolkata', state: 'West Bengal' },
    { id: 'ahmedabad', name: 'Ahmedabad', state: 'Gujarat' },
];

// =====================
// Localities Data
// =====================
export const localities: Record<string, Locality[]> = {
    bangalore: [
        { id: 'koramangala', name: 'Koramangala', cityId: 'bangalore', pincode: '560034' },
        { id: 'whitefield', name: 'Whitefield', cityId: 'bangalore', pincode: '560066' },
        { id: 'electronic_city', name: 'Electronic City', cityId: 'bangalore', pincode: '560100' },
        { id: 'hsr_layout', name: 'HSR Layout', cityId: 'bangalore', pincode: '560102' },
        { id: 'indiranagar', name: 'Indiranagar', cityId: 'bangalore', pincode: '560038' },
        { id: 'sarjapur_road', name: 'Sarjapur Road', cityId: 'bangalore', pincode: '560035' },
        { id: 'marathahalli', name: 'Marathahalli', cityId: 'bangalore', pincode: '560037' },
        { id: 'hebbal', name: 'Hebbal', cityId: 'bangalore', pincode: '560024' },
    ],
    mumbai: [
        { id: 'bandra', name: 'Bandra West', cityId: 'mumbai', pincode: '400050' },
        { id: 'andheri', name: 'Andheri West', cityId: 'mumbai', pincode: '400053' },
        { id: 'powai', name: 'Powai', cityId: 'mumbai', pincode: '400076' },
        { id: 'thane', name: 'Thane West', cityId: 'mumbai', pincode: '400601' },
        { id: 'navi_mumbai', name: 'Navi Mumbai', cityId: 'mumbai', pincode: '400703' },
        { id: 'goregaon', name: 'Goregaon East', cityId: 'mumbai', pincode: '400063' },
    ],
    delhi_ncr: [
        { id: 'gurgaon', name: 'Gurgaon', cityId: 'delhi_ncr', pincode: '122001' },
        { id: 'noida', name: 'Noida', cityId: 'delhi_ncr', pincode: '201301' },
        { id: 'greater_noida', name: 'Greater Noida', cityId: 'delhi_ncr', pincode: '201310' },
        { id: 'dwarka', name: 'Dwarka', cityId: 'delhi_ncr', pincode: '110075' },
        { id: 'faridabad', name: 'Faridabad', cityId: 'delhi_ncr', pincode: '121001' },
    ],
    hyderabad: [
        { id: 'hitech_city', name: 'HITEC City', cityId: 'hyderabad', pincode: '500081' },
        { id: 'gachibowli', name: 'Gachibowli', cityId: 'hyderabad', pincode: '500032' },
        { id: 'kondapur', name: 'Kondapur', cityId: 'hyderabad', pincode: '500084' },
        { id: 'madhapur', name: 'Madhapur', cityId: 'hyderabad', pincode: '500081' },
        { id: 'banjara_hills', name: 'Banjara Hills', cityId: 'hyderabad', pincode: '500034' },
    ],
    pune: [
        { id: 'hinjewadi', name: 'Hinjewadi', cityId: 'pune', pincode: '411057' },
        { id: 'wakad', name: 'Wakad', cityId: 'pune', pincode: '411057' },
        { id: 'baner', name: 'Baner', cityId: 'pune', pincode: '411045' },
        { id: 'kharadi', name: 'Kharadi', cityId: 'pune', pincode: '411014' },
        { id: 'viman_nagar', name: 'Viman Nagar', cityId: 'pune', pincode: '411014' },
    ],
    chennai: [
        { id: 'omr', name: 'OMR (IT Corridor)', cityId: 'chennai', pincode: '600097' },
        { id: 'adyar', name: 'Adyar', cityId: 'chennai', pincode: '600020' },
        { id: 'velachery', name: 'Velachery', cityId: 'chennai', pincode: '600042' },
        { id: 'porur', name: 'Porur', cityId: 'chennai', pincode: '600116' },
    ],
    kolkata: [
        { id: 'salt_lake', name: 'Salt Lake City', cityId: 'kolkata', pincode: '700091' },
        { id: 'rajarhat', name: 'Rajarhat New Town', cityId: 'kolkata', pincode: '700156' },
        { id: 'em_bypass', name: 'EM Bypass', cityId: 'kolkata', pincode: '700107' },
    ],
    ahmedabad: [
        { id: 'sg_highway', name: 'SG Highway', cityId: 'ahmedabad', pincode: '380054' },
        { id: 'gift_city', name: 'GIFT City', cityId: 'ahmedabad', pincode: '382355' },
        { id: 'prahlad_nagar', name: 'Prahlad Nagar', cityId: 'ahmedabad', pincode: '380015' },
    ],
};

// =====================
// Locality Scoring Data
// =====================
interface LocalityData {
    gdpBand: 'high' | 'medium' | 'low';
    officeAbsorption: 'strong' | 'moderate' | 'weak';
    industryTags: string[];
    activeProjects: number;
    unitsUnderConstruction: number;
    handoverYearClustering: { year: number; units: number }[];
    unitMixMismatch: boolean;
    salaryProxy: number;
    developerTrackRecord: 'clean' | 'mixed' | 'risky';
    projectScaleJump: boolean;
    aggressiveLaunchPatterns: boolean;
    dataQuality: number;
}

const localityScoreData: Record<string, LocalityData> = {
    // Bangalore - High performing localities
    'bangalore_koramangala': {
        gdpBand: 'high',
        officeAbsorption: 'strong',
        industryTags: ['Tech', 'Startups', 'E-commerce', 'FinTech'],
        activeProjects: 12,
        unitsUnderConstruction: 1800,
        handoverYearClustering: [
            { year: 2025, units: 600 },
            { year: 2026, units: 800 },
            { year: 2027, units: 400 },
        ],
        unitMixMismatch: false,
        salaryProxy: 28,
        developerTrackRecord: 'clean',
        projectScaleJump: false,
        aggressiveLaunchPatterns: false,
        dataQuality: 85,
    },
    'bangalore_whitefield': {
        gdpBand: 'high',
        officeAbsorption: 'strong',
        industryTags: ['Tech', 'IT Services', 'BPO'],
        activeProjects: 35,
        unitsUnderConstruction: 8500,
        handoverYearClustering: [
            { year: 2025, units: 2500 },
            { year: 2026, units: 3500 },
            { year: 2027, units: 2500 },
        ],
        unitMixMismatch: true,
        salaryProxy: 22,
        developerTrackRecord: 'mixed',
        projectScaleJump: true,
        aggressiveLaunchPatterns: true,
        dataQuality: 80,
    },
    'bangalore_electronic_city': {
        gdpBand: 'high',
        officeAbsorption: 'moderate',
        industryTags: ['Tech', 'Electronics', 'Manufacturing'],
        activeProjects: 18,
        unitsUnderConstruction: 3200,
        handoverYearClustering: [
            { year: 2025, units: 1000 },
            { year: 2026, units: 1400 },
            { year: 2027, units: 800 },
        ],
        unitMixMismatch: false,
        salaryProxy: 18,
        developerTrackRecord: 'clean',
        projectScaleJump: false,
        aggressiveLaunchPatterns: false,
        dataQuality: 75,
    },
    'bangalore_hsr_layout': {
        gdpBand: 'high',
        officeAbsorption: 'strong',
        industryTags: ['Tech', 'Startups', 'Consulting'],
        activeProjects: 8,
        unitsUnderConstruction: 1200,
        handoverYearClustering: [
            { year: 2025, units: 400 },
            { year: 2026, units: 500 },
            { year: 2027, units: 300 },
        ],
        unitMixMismatch: false,
        salaryProxy: 30,
        developerTrackRecord: 'clean',
        projectScaleJump: false,
        aggressiveLaunchPatterns: false,
        dataQuality: 88,
    },
    'bangalore_indiranagar': {
        gdpBand: 'high',
        officeAbsorption: 'moderate',
        industryTags: ['Tech', 'Media', 'Hospitality'],
        activeProjects: 5,
        unitsUnderConstruction: 600,
        handoverYearClustering: [
            { year: 2025, units: 200 },
            { year: 2026, units: 250 },
            { year: 2027, units: 150 },
        ],
        unitMixMismatch: false,
        salaryProxy: 35,
        developerTrackRecord: 'clean',
        projectScaleJump: false,
        aggressiveLaunchPatterns: false,
        dataQuality: 90,
    },
    'bangalore_sarjapur_road': {
        gdpBand: 'high',
        officeAbsorption: 'strong',
        industryTags: ['Tech', 'IT Services'],
        activeProjects: 28,
        unitsUnderConstruction: 6500,
        handoverYearClustering: [
            { year: 2025, units: 2000 },
            { year: 2026, units: 2800 },
            { year: 2027, units: 1700 },
        ],
        unitMixMismatch: true,
        salaryProxy: 20,
        developerTrackRecord: 'mixed',
        projectScaleJump: true,
        aggressiveLaunchPatterns: false,
        dataQuality: 72,
    },
    // Mumbai localities
    'mumbai_bandra': {
        gdpBand: 'high',
        officeAbsorption: 'strong',
        industryTags: ['Finance', 'Entertainment', 'Media', 'Fashion'],
        activeProjects: 8,
        unitsUnderConstruction: 1500,
        handoverYearClustering: [
            { year: 2025, units: 500 },
            { year: 2026, units: 600 },
            { year: 2027, units: 400 },
        ],
        unitMixMismatch: false,
        salaryProxy: 45,
        developerTrackRecord: 'clean',
        projectScaleJump: false,
        aggressiveLaunchPatterns: false,
        dataQuality: 92,
    },
    'mumbai_powai': {
        gdpBand: 'high',
        officeAbsorption: 'strong',
        industryTags: ['Tech', 'Finance', 'Consulting'],
        activeProjects: 15,
        unitsUnderConstruction: 2800,
        handoverYearClustering: [
            { year: 2025, units: 900 },
            { year: 2026, units: 1100 },
            { year: 2027, units: 800 },
        ],
        unitMixMismatch: false,
        salaryProxy: 38,
        developerTrackRecord: 'clean',
        projectScaleJump: false,
        aggressiveLaunchPatterns: false,
        dataQuality: 85,
    },
    // Hyderabad localities
    'hyderabad_hitech_city': {
        gdpBand: 'high',
        officeAbsorption: 'strong',
        industryTags: ['Tech', 'IT Services', 'Pharma', 'Defense'],
        activeProjects: 22,
        unitsUnderConstruction: 4500,
        handoverYearClustering: [
            { year: 2025, units: 1500 },
            { year: 2026, units: 1800 },
            { year: 2027, units: 1200 },
        ],
        unitMixMismatch: false,
        salaryProxy: 24,
        developerTrackRecord: 'clean',
        projectScaleJump: false,
        aggressiveLaunchPatterns: false,
        dataQuality: 82,
    },
    'hyderabad_gachibowli': {
        gdpBand: 'high',
        officeAbsorption: 'strong',
        industryTags: ['Tech', 'Finance', 'Healthcare'],
        activeProjects: 18,
        unitsUnderConstruction: 3800,
        handoverYearClustering: [
            { year: 2025, units: 1200 },
            { year: 2026, units: 1500 },
            { year: 2027, units: 1100 },
        ],
        unitMixMismatch: false,
        salaryProxy: 26,
        developerTrackRecord: 'clean',
        projectScaleJump: false,
        aggressiveLaunchPatterns: false,
        dataQuality: 80,
    },
    // Delhi NCR - Mixed performance
    'delhi_ncr_gurgaon': {
        gdpBand: 'high',
        officeAbsorption: 'strong',
        industryTags: ['Finance', 'Tech', 'Consulting', 'BPO'],
        activeProjects: 45,
        unitsUnderConstruction: 12000,
        handoverYearClustering: [
            { year: 2025, units: 3500 },
            { year: 2026, units: 4500 },
            { year: 2027, units: 4000 },
        ],
        unitMixMismatch: true,
        salaryProxy: 32,
        developerTrackRecord: 'mixed',
        projectScaleJump: true,
        aggressiveLaunchPatterns: true,
        dataQuality: 78,
    },
    'delhi_ncr_noida': {
        gdpBand: 'medium',
        officeAbsorption: 'moderate',
        industryTags: ['Tech', 'Media', 'BPO'],
        activeProjects: 38,
        unitsUnderConstruction: 9500,
        handoverYearClustering: [
            { year: 2025, units: 3000 },
            { year: 2026, units: 3800 },
            { year: 2027, units: 2700 },
        ],
        unitMixMismatch: true,
        salaryProxy: 22,
        developerTrackRecord: 'risky',
        projectScaleJump: true,
        aggressiveLaunchPatterns: true,
        dataQuality: 65,
    },
    'delhi_ncr_greater_noida': {
        gdpBand: 'medium',
        officeAbsorption: 'weak',
        industryTags: ['Education', 'Manufacturing'],
        activeProjects: 25,
        unitsUnderConstruction: 7000,
        handoverYearClustering: [
            { year: 2025, units: 2200 },
            { year: 2026, units: 2800 },
            { year: 2027, units: 2000 },
        ],
        unitMixMismatch: true,
        salaryProxy: 14,
        developerTrackRecord: 'risky',
        projectScaleJump: true,
        aggressiveLaunchPatterns: true,
        dataQuality: 55,
    },
    // Pune localities
    'pune_hinjewadi': {
        gdpBand: 'high',
        officeAbsorption: 'strong',
        industryTags: ['Tech', 'IT Services', 'Automotive'],
        activeProjects: 32,
        unitsUnderConstruction: 7200,
        handoverYearClustering: [
            { year: 2025, units: 2200 },
            { year: 2026, units: 2800 },
            { year: 2027, units: 2200 },
        ],
        unitMixMismatch: true,
        salaryProxy: 18,
        developerTrackRecord: 'mixed',
        projectScaleJump: true,
        aggressiveLaunchPatterns: false,
        dataQuality: 75,
    },
    'pune_baner': {
        gdpBand: 'high',
        officeAbsorption: 'moderate',
        industryTags: ['Tech', 'Services'],
        activeProjects: 15,
        unitsUnderConstruction: 2800,
        handoverYearClustering: [
            { year: 2025, units: 900 },
            { year: 2026, units: 1100 },
            { year: 2027, units: 800 },
        ],
        unitMixMismatch: false,
        salaryProxy: 20,
        developerTrackRecord: 'clean',
        projectScaleJump: false,
        aggressiveLaunchPatterns: false,
        dataQuality: 80,
    },
};

// Default locality data for unknown localities
const defaultLocalityData: LocalityData = {
    gdpBand: 'medium',
    officeAbsorption: 'moderate',
    industryTags: ['Services', 'Retail'],
    activeProjects: 10,
    unitsUnderConstruction: 2500,
    handoverYearClustering: [
        { year: 2025, units: 800 },
        { year: 2026, units: 1000 },
        { year: 2027, units: 700 },
    ],
    unitMixMismatch: false,
    salaryProxy: 15,
    developerTrackRecord: 'mixed',
    projectScaleJump: false,
    aggressiveLaunchPatterns: false,
    dataQuality: 50,
};

export function getLocalityData(localityId: string): LocalityData {
    return localityScoreData[localityId] || defaultLocalityData;
}

// =====================
// Evidence Data
// =====================
export function getEvidenceData(localityId: string): EvidenceData {
    const data = getLocalityData(localityId);

    return {
        jobsAndEconomy: {
            cityGrowthBand: data.gdpBand,
            officeAbsorptionProxy: data.officeAbsorption === 'strong'
                ? '85%+ office space occupied'
                : data.officeAbsorption === 'moderate'
                    ? '70-84% office space occupied'
                    : 'Below 70% office occupancy',
            industryConcentrationTags: data.industryTags,
        },
        socialInfrastructure: {
            schools: {
                ib: Math.floor(Math.random() * 5) + 2,
                cbse: Math.floor(Math.random() * 15) + 8,
                state: Math.floor(Math.random() * 20) + 10,
            },
            avgRestaurantSpendProxy: data.salaryProxy > 25 ? 'premium' : data.salaryProxy > 15 ? 'moderate' : 'budget',
            connectivityNotes: [
                'Metro connectivity within 2km',
                'Airport 45 min via expressway',
                'Major IT parks within 5km radius',
            ],
        },
        supplyAnalysis: {
            activeProjects: data.activeProjects,
            unitsUnderConstruction: data.unitsUnderConstruction,
            handoverYearClustering: data.handoverYearClustering,
            unitMixBreakdown: [
                { type: '1 BHK', percentage: 15 },
                { type: '2 BHK', percentage: 45 },
                { type: '3 BHK', percentage: 32 },
                { type: '4+ BHK', percentage: 8 },
            ],
        },
        redFlags: {
            oversupplyWarning: data.unitsUnderConstruction > 5000,
            executionRiskIndicators: data.developerTrackRecord === 'risky'
                ? ['Multiple delayed projects in area', 'RERA complaints registered']
                : data.developerTrackRecord === 'mixed'
                    ? ['Some projects with minor delays']
                    : [],
            dataLimitations: data.dataQuality < 70
                ? ['Limited RERA data availability', 'Price trends may be incomplete']
                : [],
        },
    };
}

// =====================
// Strategy Analysis
// =====================
export function getStrategyAnalysis(localityId: string, holdingPeriod: '3-5' | '5-10'): StrategyAnalysis {
    const data = getLocalityData(localityId);

    // Flip strategy analysis
    const flipStatus =
        data.gdpBand === 'high' && data.officeAbsorption === 'strong' && !data.unitMixMismatch
            ? 'recommended'
            : data.gdpBand === 'high' || data.officeAbsorption === 'strong'
                ? 'moderate'
                : 'not_recommended';

    // Rental strategy analysis
    const rentalStatus =
        data.salaryProxy > 25 && data.unitsUnderConstruction < 3000
            ? 'recommended'
            : data.salaryProxy > 18 && data.unitsUnderConstruction < 5000
                ? 'moderate'
                : 'not_recommended';

    return {
        flipStrategy: {
            status: flipStatus,
            holdingPeriod: holdingPeriod === '3-5' ? '3-5 years' : '5-10 years',
            reasons: flipStatus === 'recommended'
                ? [
                    'Strong demand fundamentals support price appreciation',
                    'Limited new supply reduces competition',
                    'High income area ensures buyer pool',
                ]
                : flipStatus === 'moderate'
                    ? [
                        'Mixed demand signals require careful timing',
                        'Supply levels may impact exit pricing',
                        'Consider longer hold if market softens',
                    ]
                    : [
                        'Weak demand fundamentals limit appreciation',
                        'Oversupply may pressure prices',
                        'Exit liquidity could be challenging',
                    ],
            riskDisclaimer: 'Past trends do not guarantee future performance. Market conditions may change.',
        },
        rentalStrategy: {
            status: rentalStatus,
            holdingPeriod: '5-10 years (recommended for rental)',
            reasons: rentalStatus === 'recommended'
                ? [
                    'High local incomes support rental premiums',
                    'Strong job market ensures tenant demand',
                    'Favorable EMI-to-rent ratio',
                ]
                : rentalStatus === 'moderate'
                    ? [
                        'Rental yields may be below EMI initially',
                        'Corporate tenant demand is moderate',
                        'Consider furnished rentals for better returns',
                    ]
                    : [
                        'Rental yields significantly below EMI',
                        'Limited corporate tenant pool',
                        'High vacancy risk in oversupplied market',
                    ],
            riskDisclaimer: 'Rental income projections are estimates. Actual returns depend on market conditions.',
        },
    };
}
