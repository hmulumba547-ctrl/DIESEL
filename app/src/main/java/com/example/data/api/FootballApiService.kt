package com.example.data.api

import retrofit2.http.GET
import retrofit2.http.Path
import retrofit2.http.Query

/**
 * Retrofit interface for Football-Data.org API v4.
 * Official competition identifiers configured for DIESEL ✖:
 * - Serie A (Italy): SA (ID: 2019)
 * - LaLiga (Spain): PD (ID: 2014)
 * - Ligue 1 (France): FL1 (ID: 2015)
 * - Premier League (England): PL (ID: 2021)
 * - UEFA Champions League: CL (ID: 2001)
 */
interface FootballApiService {

    companion object {
        const val BASE_URL = "https://api.football-data.org/"

        // Official Competition Codes for Football-Data.org
        const val COMPETITION_SERIE_A = "SA"
        const val COMPETITION_LALIGA = "PD"
        const val COMPETITION_LIGUE_1 = "FL1"
        const val COMPETITION_PREMIER_LEAGUE = "PL"
        const val COMPETITION_CHAMPIONS_LEAGUE = "CL"

        // Official Competition Numeric IDs
        const val COMPETITION_ID_SERIE_A = 2019L
        const val COMPETITION_ID_LALIGA = 2014L
        const val COMPETITION_ID_LIGUE_1 = 2015L
        const val COMPETITION_ID_PREMIER_LEAGUE = 2021L
        const val COMPETITION_ID_CHAMPIONS_LEAGUE = 2001L

        val PRIORITY_COMPETITIONS = listOf(
            COMPETITION_SERIE_A,
            COMPETITION_LALIGA,
            COMPETITION_LIGUE_1,
            COMPETITION_PREMIER_LEAGUE
        )
    }

    /**
     * Get matches for a specific competition with optional date filtering.
     * Example: GET /v4/competitions/PL/matches?dateFrom=2026-08-19&dateTo=2026-08-19
     */
    @GET("v4/competitions/{competitionCode}/matches")
    suspend fun getCompetitionMatches(
        @Path("competitionCode") competitionCode: String,
        @Query("dateFrom") dateFrom: String? = null,
        @Query("dateTo") dateTo: String? = null,
        @Query("matchday") matchday: Int? = null,
        @Query("status") status: String? = null
    ): FootballDataMatchesResponse

    /**
     * Get global matches across all priority competitions for a specific date range.
     * Example: GET /v4/matches?competitions=SA,PD,FL1,PL&dateFrom=2026-08-19&dateTo=2026-08-19
     */
    @GET("v4/matches")
    suspend fun getMatches(
        @Query("competitions") competitions: String? = null,
        @Query("dateFrom") dateFrom: String? = null,
        @Query("dateTo") dateTo: String? = null,
        @Query("status") status: String? = null
    ): FootballDataMatchesResponse

    /**
     * Get single match detail by its official ID.
     */
    @GET("v4/matches/{matchId}")
    suspend fun getMatchById(
        @Path("matchId") matchId: Long
    ): ApiMatch

    /**
     * Get official standings table for a competition.
     * Example: GET /v4/competitions/SA/standings
     */
    @GET("v4/competitions/{competitionCode}/standings")
    suspend fun getStandings(
        @Path("competitionCode") competitionCode: String,
        @Query("season") season: Int? = null
    ): ApiStandingResponse
}
