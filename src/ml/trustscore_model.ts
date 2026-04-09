/**
 * TrustScore AI - ML Logic
 * This is a simplified version of the XGBoost model logic implemented in TypeScript
 * for offline-first browser execution.
 */

export interface ScoringFeatures {
  transactionFrequency: number; // transactions per month
  incomeConsistency: number; // variance in monthly deposits
  merchantDiversity: number; // unique merchants paid
  repaymentProxies: number; // regular utility/bill payments
  networkTrust: number; // regular transfers to/from trusted contacts
}

export interface ScoreResult {
  score: number;
  tier: 'Emerging' | 'Growing' | 'Trusted' | 'Elite';
  breakdown: {
    frequency: number;
    consistency: number;
    diversity: number;
    repayment: number;
    network: number;
  };
}

export function calculateTrustScore(features: ScoringFeatures): ScoreResult {
  // Weighted scoring logic (simulating the trained XGBoost model)
  const weights = {
    frequency: 0.25,
    consistency: 0.30,
    diversity: 0.15,
    repayment: 0.20,
    network: 0.10
  };

  // Normalize inputs to 0-100 scale (simplified)
  const nFreq = Math.min(features.transactionFrequency * 2, 100);
  const nCons = Math.min(features.incomeConsistency * 100, 100);
  const nDiv = Math.min(features.merchantDiversity * 5, 100);
  const nRepay = Math.min(features.repaymentProxies * 10, 100);
  const nNet = Math.min(features.networkTrust * 4, 100);

  const rawScore = (
    nFreq * weights.frequency +
    nCons * weights.consistency +
    nDiv * weights.diversity +
    nRepay * weights.repayment +
    nNet * weights.network
  );

  // Scale to 0-850
  const score = Math.round(rawScore * 8.5);

  let tier: ScoreResult['tier'] = 'Emerging';
  if (score > 750) tier = 'Elite';
  else if (score > 600) tier = 'Trusted';
  else if (score > 400) tier = 'Growing';

  return {
    score,
    tier,
    breakdown: {
      frequency: nFreq,
      consistency: nCons,
      diversity: nDiv,
      repayment: nRepay,
      network: nNet
    }
  };
}

export function parseCSV(csvText: string): ScoringFeatures {
  // Simplified CSV parsing for demo
  const lines = csvText.split('\n').filter(l => l.trim().length > 0);
  const rowCount = lines.length;
  
  // Mock feature extraction from CSV rows
  return {
    transactionFrequency: Math.min(rowCount / 6, 50),
    incomeConsistency: 0.85,
    merchantDiversity: Math.min(rowCount / 10, 20),
    repaymentProxies: Math.min(rowCount / 20, 10),
    networkTrust: Math.min(rowCount / 15, 25)
  };
}
