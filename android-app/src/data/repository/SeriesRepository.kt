package com.hoxbox.app.data.repository

import com.hoxbox.app.data.remote.HoxboxApi
import com.hoxbox.app.data.local.SeriesLocalDataSource
import com.hoxbox.app.domain.model.Series
import com.hoxbox.app.domain.model.Episode
import kotlinx.coroutines.flow.Flow

class SeriesRepository(
    private val api: HoxboxApi,
    private val local: SeriesLocalDataSource
) {
    suspend fun getTrending(): Result<List<Series>> = runCatching {
        api.getTrending().map { it.toSeries() }
    }

    suspend fun getPopular(): Result<List<Series>> = runCatching {
        api.getPopular().map { it.toSeries() }
    }

    suspend fun getSeriesById(id: String): Result<Series> = runCatching {
        api.getSeries(id).toSeries()
    }

    suspend fun getEpisodes(seriesId: String): Result<List<Episode>> = runCatching {
        api.getEpisodes(seriesId).map { it.toEpisode() }
    }

    fun getContinueWatching(): Flow<List<Series>> = local.getContinueWatching()

    suspend fun updateProgress(seriesId: String, progress: Float) {
        local.updateProgress(seriesId, progress)
    }
}
