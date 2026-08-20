package com.example.data.api

import com.squareup.moshi.Json
import com.squareup.moshi.JsonClass

@JsonClass(generateAdapter = true)
data class FootballDataMatchesResponse(
    @Json(name = "count") val count: Int? = 0,
    @Json(name = "competition") val competition: ApiCompetition? = null,
    @Json(name = "matches") val matches: List<ApiMatch> = emptyList()
)

@JsonClass(generateAdapter = true)
data class ApiCompetition(
    @Json(name = "id") val id: Long,
    @Json(name = "name") val name: String,
    @Json(name = "code") val code: String,
    @Json(name = "type") val type: String? = null,
    @Json(name = "emblem") val emblem: String? = null
)

@JsonClass(generateAdapter = true)
data class ApiSeason(
    @Json(name = "id") val id: Long,
    @Json(name = "startDate") val startDate: String? = null,
    @Json(name = "endDate") val endDate: String? = null,
    @Json(name = "currentMatchday") val currentMatchday: Int? = null
)

@JsonClass(generateAdapter = true)
data class ApiTeam(
    @Json(name = "id") val id: Long,
    @Json(name = "name") val name: String,
    @Json(name = "shortName") val shortName: String? = null,
    @Json(name = "tla") val tla: String? = null,
    @Json(name = "crest") val crest: String? = null
)

@JsonClass(generateAdapter = true)
data class ApiTimeScore(
    @Json(name = "home") val home: Int? = null,
    @Json(name = "away") val away: Int? = null
)

@JsonClass(generateAdapter = true)
data class ApiScore(
    @Json(name = "winner") val winner: String? = null,
    @Json(name = "duration") val duration: String? = null,
    @Json(name = "fullTime") val fullTime: ApiTimeScore? = null,
    @Json(name = "halfTime") val halfTime: ApiTimeScore? = null
)

@JsonClass(generateAdapter = true)
data class ApiMatch(
    @Json(name = "id") val id: Long,
    @Json(name = "utcDate") val utcDate: String,
    @Json(name = "status") val status: String,
    @Json(name = "matchday") val matchday: Int? = null,
    @Json(name = "stage") val stage: String? = null,
    @Json(name = "competition") val competition: ApiCompetition? = null,
    @Json(name = "season") val season: ApiSeason? = null,
    @Json(name = "homeTeam") val homeTeam: ApiTeam,
    @Json(name = "awayTeam") val awayTeam: ApiTeam,
    @Json(name = "score") val score: ApiScore? = null
)

@JsonClass(generateAdapter = true)
data class ApiStandingTableItem(
    @Json(name = "position") val position: Int,
    @Json(name = "team") val team: ApiTeam,
    @Json(name = "playedGames") val playedGames: Int,
    @Json(name = "form") val form: String? = null,
    @Json(name = "won") val won: Int,
    @Json(name = "draw") val draw: Int,
    @Json(name = "lost") val lost: Int,
    @Json(name = "points") val points: Int,
    @Json(name = "goalsFor") val goalsFor: Int,
    @Json(name = "goalsAgainst") val goalsAgainst: Int,
    @Json(name = "goalDifference") val goalDifference: Int
)

@JsonClass(generateAdapter = true)
data class ApiStandingGroup(
    @Json(name = "stage") val stage: String? = null,
    @Json(name = "type") val type: String? = null,
    @Json(name = "group") val group: String? = null,
    @Json(name = "table") val table: List<ApiStandingTableItem> = emptyList()
)

@JsonClass(generateAdapter = true)
data class ApiStandingResponse(
    @Json(name = "competition") val competition: ApiCompetition? = null,
    @Json(name = "season") val season: ApiSeason? = null,
    @Json(name = "standings") val standings: List<ApiStandingGroup> = emptyList()
)
