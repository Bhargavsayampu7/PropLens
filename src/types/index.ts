// PropTech MVP - Core Type Definitions

// =====================
// User Input Types
// =====================

export type InvestmentGoal = 'capital_appreciation' | 'rental_income';
export type RiskAppetite = 'conservative' | 'balanced' | 'aggressive';
export type HoldingPeriod = '3-5' | '5-10';

export interface InvestorInput {
  city: string;
  locality: string;
  pincode?: string;
  budgetMin: number; // in lakhs
  budgetMax: number; // in lakhs
  investmentGoal: InvestmentGoal;
  riskAppetite: RiskAppetite;
  holdingPeriod: HoldingPeriod;
}

// =====================
// Scoring Types
// =====================

export type VerdictType = 'attractive' | 'caution' | 'avoid';
export type ConfidenceLevel = 'high' | 'medium' | 'low';

export interface ScoreComponent {
  score: number;
  maxScore: number;
  explanation: string;
  details: string[];
}

export interface DemandScore extends ScoreComponent {
  gdpBand: 'high' | 'medium' | 'low';
  officeAbsorption: 'strong' | 'moderate' | 'weak';
  industryTags: string[];
}

export interface SupplyScore extends ScoreComponent {
  activeProjects: number;
  unitsUnderConstruction: number;
  handoverYearClustering: { year: number; units: number }[];
  unitMixMismatch: boolean;
}

export interface AffordabilityScore extends ScoreComponent {
  salaryProxy: number; // annual in lakhs
  emiEstimate: number; // monthly
  emiToIncomeRatio: number; // percentage
}

export interface ExecutionScore extends ScoreComponent {
  developerTrackRecord: 'clean' | 'mixed' | 'risky';
  projectScaleJump: boolean;
  aggressiveLaunchPatterns: boolean;
}

export interface MicroMarketScore {
  locality: string;
  city: string;
  overallScore: number;
  verdict: VerdictType;
  confidence: ConfidenceLevel;
  demandScore: DemandScore;
  supplyScore: SupplyScore;
  affordabilityScore: AffordabilityScore;
  executionScore: ExecutionScore;
  timestamp: string;
}

// =====================
// Evidence Types
// =====================

export interface JobsAndEconomy {
  cityGrowthBand: 'high' | 'medium' | 'low';
  officeAbsorptionProxy: string;
  industryConcentrationTags: string[];
}

export interface SocialInfrastructure {
  schools: {
    ib: number;
    cbse: number;
    state: number;
  };
  avgRestaurantSpendProxy: 'premium' | 'moderate' | 'budget';
  connectivityNotes: string[];
}

export interface SupplyAnalysis {
  activeProjects: number;
  unitsUnderConstruction: number;
  handoverYearClustering: { year: number; units: number }[];
  unitMixBreakdown: { type: string; percentage: number }[];
}

export interface RedFlags {
  oversupplyWarning: boolean;
  executionRiskIndicators: string[];
  dataLimitations: string[];
}

export interface EvidenceData {
  jobsAndEconomy: JobsAndEconomy;
  socialInfrastructure: SocialInfrastructure;
  supplyAnalysis: SupplyAnalysis;
  redFlags: RedFlags;
}

// =====================
// Strategy Types
// =====================

export type StrategyStatus = 'recommended' | 'moderate' | 'not_recommended';

export interface StrategyFit {
  status: StrategyStatus;
  holdingPeriod: string;
  reasons: string[];
  riskDisclaimer: string;
}

export interface StrategyAnalysis {
  flipStrategy: StrategyFit;
  rentalStrategy: StrategyFit;
}

// =====================
// Location Data Types
// =====================

export interface City {
  id: string;
  name: string;
  state: string;
}

export interface Locality {
  id: string;
  name: string;
  cityId: string;
  pincode: string;
}
