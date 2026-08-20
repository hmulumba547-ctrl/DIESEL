package com.example.engine

import com.example.data.model.*
import kotlin.math.exp
import kotlin.math.pow
import kotlin.math.roundToInt

object StatisticalEngine {

    /**
     * Calculates factorial for Poisson estimation
     */
    private fun factorial(n: Int): Double {
        if (n <= 1) return 1.0
        var result = 1.0
        for (i in 2..n) {
            result *= i
        }
        return result
    }

    /**
     * Poisson Probability P(k; lambda) = (lambda^k * e^-lambda) / k!
     */
    fun poisson(k: Int, lambda: Double): Double {
        if (lambda <= 0.0) return if (k == 0) 1.0 else 0.0
        return (lambda.pow(k) * exp(-lambda)) / factorial(k)
    }

    /**
     * Computes Value Bet: Value = (EstimatedProbability * Odds) - 1
     */
    fun computeValue(odds: Double, estimatedProbabilityPercent: Double): Double {
        if (odds <= 1.0) return 0.0
        val p = estimatedProbabilityPercent / 100.0
        return (p * odds) - 1.0
    }

    /**
     * Determines the value tier quality
     */
    fun evaluateValueQuality(edgeValuePercent: Double): ValueQuality {
        return when {
            edgeValuePercent >= 10.0 -> ValueQuality.POSITIVE_STRONG
            edgeValuePercent in 3.0..9.99 -> ValueQuality.POSITIVE_MODERATE
            edgeValuePercent in -3.0..2.99 -> ValueQuality.LOW_VALUE
            else -> ValueQuality.NEGATIVE_VALUE
        }
    }

    /**
     * Calculates exact scores probability matrix
     */
    fun calculateScoreMatrix(
        homeExpectedGoals: Double,
        awayExpectedGoals: Double,
        sampleCount: Int = 30
    ): List<ScorePercentage> {
        val list = mutableListOf<ScorePercentage>()
        val maxGoals = 4

        for (h in 0..maxGoals) {
            for (a in 0..maxGoals) {
                val pH = poisson(h, homeExpectedGoals)
                val pA = poisson(a, awayExpectedGoals)
                val combinedProb = (pH * pA) * 100.0
                val count = ((combinedProb / 100.0) * sampleCount).roundToInt()
                list.add(
                    ScorePercentage(
                        score = "$h-$a",
                        percentage = (combinedProb * 10.0).roundToInt() / 10.0,
                        count = count,
                        sampleSize = sampleCount
                    )
                )
            }
        }
        return list.sortedByDescending { it.percentage }
    }

    /**
     * Generates a realistic and mathematically grounded AI summary
     */
    fun generateAiSummary(
        homeTeam: String,
        awayTeam: String,
        statsHome: Stats30,
        statsAway: Stats30,
        h2h: H2HStats,
        absencesHome: List<Absence>,
        absencesAway: List<Absence>
    ): String {
        val dominant = if (statsHome.winRatePercent >= statsAway.winRatePercent) homeTeam else awayTeam
        val bttsAvg = ((statsHome.bttsPercent + statsAway.bttsPercent) / 2.0).roundToInt()
        val over25Avg = ((statsHome.over25Percent + statsAway.over25Percent) / 2.0).roundToInt()

        val homeInjuries = absencesHome.filter { it.isInjured }.size
        val awayInjuries = absencesAway.filter { it.isInjured }.size

        val injuryContext = when {
            homeInjuries > 1 && awayInjuries == 0 -> "Attention au secteur défensif de $homeTeam qui déplore $homeInjuries absences majeures."
            awayInjuries > 1 && homeInjuries == 0 -> "$awayTeam se présente amoindri avec $awayInjuries forfaits signalés."
            else -> "Les deux effectifs sont globalement au complet avec peu de rotations forcées."
        }

        return "Sur l'échantillon des 30 dernières rencontres, $dominant affiche une dynamique supérieure avec ${if (dominant == homeTeam) statsHome.winRatePercent else statsAway.winRatePercent}% de victoires. La moyenne cumulée de buts marqués suggère une propension de $over25Avg% d'Over 2.5 et $bttsAvg% de BTTS (les deux équipes marquent). L'historique H2H direct confirme cette tendance avec ${h2h.teamAWins} victoires pour $homeTeam et ${h2h.teamBWins} pour $awayTeam. $injuryContext"
    }
}
