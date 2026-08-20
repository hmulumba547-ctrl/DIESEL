export function calculateValueBet(
  estimatedProbabilityPercent: number,
  currentOdds: number
): { edgePercent: number; isValue: boolean } {
  const probDecimal = estimatedProbabilityPercent / 100;
  const edge = (probDecimal * currentOdds - 1) * 100;
  return {
    edgePercent: parseFloat(edge.toFixed(1)),
    isValue: edge > 0
  };
}

export function calculatePoissonProbability(k: number, lambda: number): number {
  if (lambda <= 0) return 0;
  let factorial = 1;
  for (let i = 2; i <= k; i++) {
    factorial *= i;
  }
  return (Math.exp(-lambda) * Math.pow(lambda, k)) / factorial;
}

export function computeExactScoreProbability(
  homeLambda: number,
  awayLambda: number,
  homeScore: number,
  awayScore: number
): number {
  const pHome = calculatePoissonProbability(homeScore, homeLambda);
  const pAway = calculatePoissonProbability(awayScore, awayLambda);
  return parseFloat((pHome * pAway * 100).toFixed(1));
}
