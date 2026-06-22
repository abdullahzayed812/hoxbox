package com.hoxbox.app.data.local

import android.content.Context
import android.content.SharedPreferences
import com.hoxbox.app.domain.model.Series
import kotlinx.coroutines.flow.Flow
import kotlinx.coroutines.flow.MutableStateFlow

class SeriesLocalDataSource(context: Context) {
    private val prefs: SharedPreferences = context.getSharedPreferences("series_prefs", Context.MODE_PRIVATE)
    private val _continueWatching = MutableStateFlow<List<Series>>(emptyList())

    init {
        loadContinueWatching()
    }

    private fun loadContinueWatching() {
        // Load from cache
    }

    fun getContinueWatching(): Flow<List<Series>> = _continueWatching

    suspend fun updateProgress(seriesId: String, progress: Float) {
        prefs.edit().putFloat("${seriesId}_progress", progress).apply()
    }
}
