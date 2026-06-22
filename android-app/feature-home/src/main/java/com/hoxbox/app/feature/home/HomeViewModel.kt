/**
 * HOXBOX Android - Home Feature Module
 * Main home screen with drama feed
 */

package com.hoxbox.app.feature.home

import androidx.lifecycle.ViewModel
import androidx.lifecycle.viewModelScope
import kotlinx.coroutines.flow.MutableStateFlow
import kotlinx.coroutines.flow.StateFlow
import kotlinx.coroutines.flow.asStateFlow
import kotlinx.coroutines.launch

// Drama Models
data class Drama(
    val id: String,
    val title: String,
    val titleAr: String,
    val thumbnail: String,
    val category: String,
    val episodeCount: Int,
    val viewCount: Int,
    val rating: Float,
    val isPremium: Boolean
)

data class Category(
    val id: String,
    val name: String,
    val nameAr: String,
    val icon: String,
    val color: String
)

// Home State
data class HomeState(
    val isLoading: Boolean = false,
    val featuredDramas: List<Drama> = emptyList(),
    val trendingDramas: List<Drama> = emptyList(),
    val continueWatching: List<Drama> = emptyList(),
    val categories: List<Category> = emptyList(),
    val error: String? = null
)

// Home ViewModel
class HomeViewModel : ViewModel() {
    
    private val _state = MutableStateFlow(HomeState())
    val state: StateFlow<HomeState> = _state.asStateFlow()
    
    init {
        loadHomeData()
    }
    
    fun loadHomeData() {
        viewModelScope.launch {
            _state.value = _state.value.copy(isLoading = true)
            
            try {
                // Mock data - in production, call API
                val categories = listOf(
                    Category("romance", "Romance", "رومانسي", "heart", "#EC4899"),
                    Category("drama", "Drama", "دراما", "film", "#8B5CF6"),
                    Category("comedy", "Comedy", "كوميدي", "smile", "#F59E0B"),
                    Category("thriller", "Thriller", "إثارة", "bolt", "#EF4444")
                )
                
                val dramas = (1..20).map { i ->
                    Drama(
                        id = "drama_$i",
                        title = "Drama $i",
                        titleAr = "دراما $i",
                        thumbnail = "https://placeholder.com/thumb.jpg",
                        category = categories.random().id,
                        episodeCount = (10..30).random(),
                        viewCount = (1000..100000).random(),
                        rating = (3.0f..5.0f).random(),
                        isPremium = i % 3 == 0
                    )
                }
                
                _state.value = HomeState(
                    isLoading = false,
                    featuredDramas = dramas.take(5),
                    trendingDramas = dramas.sortedByDescending { it.viewCount }.take(10),
                    continueWatching = dramas.take(6),
                    categories = categories,
                    error = null
                )
            } catch (e: Exception) {
                _state.value = _state.value.copy(
                    isLoading = false,
                    error = e.message
                )
            }
        }
    }
    
    fun refresh() {
        loadHomeData()
    }
}

// Extension for random float
fun ClosedFloatingPointRange<Float>.random(): Float {
    return start + (endInclusive - start) * kotlin.random.Random.nextFloat()
}