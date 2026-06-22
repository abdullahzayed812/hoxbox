/**
 * HOXBOX Android - Player Feature Module
 * Video player with controls and episode management
 */

package com.hoxbox.app.feature.player

import androidx.lifecycle.ViewModel
import androidx.lifecycle.viewModelScope
import kotlinx.coroutines.flow.MutableStateFlow
import kotlinx.coroutines.flow.StateFlow
import kotlinx.coroutines.flow.asStateFlow
import kotlinx.coroutines.launch

// Episode Model
data class Episode(
    val id: String,
    val dramaId: String,
    val episodeNumber: Int,
    val title: String,
    val thumbnail: String,
    val duration: String,
    val isUnlocked: Boolean,
    val price: Int,
    val watchProgress: Float = 0f
)

// Player State
data class PlayerState(
    val currentEpisode: Episode? = null,
    val isPlaying: Boolean = false,
    val currentPosition: Long = 0L,
    val duration: Long = 0L,
    val isBuffering: Boolean = false,
    val quality: String = "auto",
    val subtitles: List<String> = emptyList(),
    val playbackSpeed: Float = 1.0f,
    val error: String? = null
)

// Player ViewModel
class PlayerViewModel : ViewModel() {
    
    private val _state = MutableStateFlow(PlayerState())
    val state: StateFlow<PlayerState> = _state.asStateFlow()
    
    fun loadEpisode(episodeId: String) {
        viewModelScope.launch {
            try {
                // Mock episode - in production, call API
                val episode = Episode(
                    id = episodeId,
                    dramaId = "drama_1",
                    episodeNumber = 1,
                    title = "Episode 1",
                    thumbnail = "https://placeholder.com/ep.jpg",
                    duration = "45:30",
                    isUnlocked = true,
                    price = 0
                )
                
                _state.value = _state.value.copy(
                    currentEpisode = episode,
                    duration = 2730000L // 45:30 in milliseconds
                )
            } catch (e: Exception) {
                _state.value = _state.value.copy(error = e.message)
            }
        }
    }
    
    fun play() {
        _state.value = _state.value.copy(isPlaying = true)
    }
    
    fun pause() {
        _state.value = _state.value.copy(isPlaying = false)
    }
    
    fun seekTo(position: Long) {
        _state.value = _state.value.copy(currentPosition = position)
    }
    
    fun setQuality(quality: String) {
        _state.value = _state.value.copy(quality = quality)
    }
    
    fun setPlaybackSpeed(speed: Float) {
        _state.value = _state.value.copy(playbackSpeed = speed)
    }
    
    fun unlockEpisode(episodeId: String, paymentMethod: String) {
        viewModelScope.launch {
            // Call wallet service to unlock
            // In production, call API
            _state.value = _state.value.copy(
                currentEpisode = _state.value.currentEpisode?.copy(isUnlocked = true)
            )
        }
    }
}

// Video Player Controls
object PlayerControls {
    // Quality options
    val qualities = listOf("auto", "1080p", "720p", "480p", "360p")
    
    // Speed options
    val speeds = listOf(0.5f, 0.75f, 1.0f, 1.25f, 1.5f, 2.0f)
    
    // Format duration
    fun formatDuration(millis: Long): String {
        val seconds = (millis / 1000) % 60
        val minutes = (millis / (1000 * 60)) % 60
        val hours = millis / (1000 * 60 * 60)
        
        return if (hours > 0) {
            String.format("%d:%02d:%02d", hours, minutes, seconds)
        } else {
            String.format("%02d:%02d", minutes, seconds)
        }
    }
}