/**
 * HOXBOX Android - Trending Feature Module
 * Trending dramas and analytics
 */

package com.hoxbox.app.feature.trending

import androidx.lifecycle.ViewModel
import androidx.lifecycle.viewModelScope
import kotlinx.coroutines.flow.MutableStateFlow
import kotlinx.coroutines.flow.StateFlow
import kotlinx.coroutines.flow.asStateFlow
import kotlinx.coroutines.launch

// Trending Drama
data class TrendingDrama(
    val id: String,
    val title: String,
    val thumbnail: String,
    val viewCount: Int,
    val rank: Int,
    val change: Int, // position change
    val category: String,
    val isNew: Boolean = false
)

// Time Range
enum class TimeRange(val label: String) {
    DAY("اليوم"),
    WEEK("الأسبوع"),
    MONTH("الشهر"),
    ALL("الكل")
}

// Trending State
data class TrendingState(
    val topViewed: List<TrendingDrama> = emptyList(),
    val newlyAdded: List<TrendingDrama> = emptyList(),
    val topRated: List<TrendingDrama> = emptyList(),
    val selectedTimeRange: TimeRange = TimeRange.WEEK,
    val isLoading: Boolean = false,
    val error: String? = null
)

// Trending ViewModel
class TrendingViewModel : ViewModel() {
    
    private val _state = MutableStateFlow(TrendingState())
    val state: StateFlow<TrendingState> = _state.asStateFlow()
    
    init {
        loadTrending()
    }
    
    fun loadTrending() {
        viewModelScope.launch {
            _state.value = _state.value.copy(isLoading = true)
            
            try {
                // Generate mock trending data
                val topViewed = (1..20).map { i ->
                    TrendingDrama(
                        id = "drama_$i",
                        title = "Trending Drama $i",
                        thumbnail = "https://placeholder.com/trending_$i.jpg",
                        viewCount = (10000..500000).random(),
                        rank = i,
                        change = (-5..5).random(),
                        category = listOf("رومانسي", "دراما", "كوميدي", "إثارة").random(),
                        isNew = i <= 3
                    )
                }.sortedByDescending { it.viewCount }
                
                val newlyAdded = (1..10).map { i ->
                    TrendingDrama(
                        id = "new_$i",
                        title = "New Drama $i",
                        thumbnail = "https://placeholder.com/new_$i.jpg",
                        viewCount = (1000..50000).random(),
                        rank = i,
                        change = 0,
                        category = "جديد",
                        isNew = true
                    )
                }
                
                val topRated = (1..15).map { i ->
                    TrendingDrama(
                        id = "rated_$i",
                        title = "Top Rated $i",
                        thumbnail = "https://placeholder.com/rated_$i.jpg",
                        viewCount = (5000..200000).random(),
                        rank = i,
                        change = (0..3).random(),
                        category = "متميز",
                        isNew = false
                    )
                }
                
                _state.value = TrendingState(
                    topViewed = topViewed,
                    newlyAdded = newlyAdded,
                    topRated = topRated,
                    selectedTimeRange = _state.value.selectedTimeRange,
                    isLoading = false
                )
            } catch (e: Exception) {
                _state.value = _state.value.copy(isLoading = false, error = e.message)
            }
        }
    }
    
    fun changeTimeRange(range: TimeRange) {
        _state.value = _state.value.copy(selectedTimeRange = range)
        loadTrending()
    }
    
    fun refresh() {
        loadTrending()
    }
}