package com.example.data.repository

import com.example.data.api.ApiMatch
import com.example.data.api.FootballApiClient
import com.example.data.api.FootballApiService
import com.example.data.model.*
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.withContext

/**
 * Repository layer connecting the Retrofit FootballApiService to the DIESEL ✖ UI and Engine layers.
 * Performs data normalization, official status mapping, and secure error boundaries.
 */
class FootballApiRepository(
    private val apiService: FootballApiService = FootballApiClient.service
) {

    /**
     * Fetch matches for the 4 priority leagues: Serie A (SA), LaLiga (PD), Ligue 1 (FL1), Premier League (PL).
     */
    suspend fun getMatchesForPriorityCompetitions(
        dateFrom: String? = null,
        dateTo: String? = null
    ): Result<List<ApiMatch>> = withContext(Dispatchers.IO) {
        try {
            val compParam = FootballApiService.PRIORITY_COMPETITIONS.joinToString(",")
            val response = apiService.getMatches(
                competitions = compParam,
                dateFrom = dateFrom,
                dateTo = dateTo
            )
            Result.success(response.matches)
        } catch (e: Exception) {
            Result.failure(e)
        }
    }

    /**
     * Fetch matches for a specific league by its official code (SA, PD, FL1, PL).
     */
    suspend fun getLeagueMatches(
        competitionCode: String,
        dateFrom: String? = null,
        dateTo: String? = null
    ): Result<List<ApiMatch>> = withContext(Dispatchers.IO) {
        try {
            val response = apiService.getCompetitionMatches(
                competitionCode = competitionCode,
                dateFrom = dateFrom,
                dateTo = dateTo
            )
            Result.success(response.matches)
        } catch (e: Exception) {
            Result.failure(e)
        }
    }

    /**
     * Fetch standings for a league.
     */
    suspend fun getLeagueStandings(competitionCode: String) = withContext(Dispatchers.IO) {
        try {
            val response = apiService.getStandings(competitionCode)
            Result.success(response)
        } catch (e: Exception) {
            Result.failure(e)
        }
    }
}
