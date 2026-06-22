/**
 * HOXBOX Android - Settings Feature Module
 * App settings and preferences
 */

package com.hoxbox.app.feature.settings

import android.content.Context
import androidx.lifecycle.ViewModel
import androidx.lifecycle.viewModelScope
import kotlinx.coroutines.flow.MutableStateFlow
import kotlinx.coroutines.flow.StateFlow
import kotlinx.coroutines.flow.asStateFlow
import kotlinx.coroutines.launch

// Theme Types
enum class ThemeMode(val displayName: String, val icon: String) {
    BOY("Boy Mode", "👔"),
    GIRL("Girl Mode", "👗"),
    FEMBOY("Femboy Mode", "🌸")
}

// Notification Settings
data class NotificationSettings(
    val pushEnabled: Boolean = true,
    val emailEnabled: Boolean = true,
    val dramaUpdates: Boolean = true,
    val newEpisodes: Boolean = true,
    val promotions: Boolean = false
)

// App Settings
data class AppSettings(
    val theme: ThemeMode = ThemeMode.FEMBOY,
    val language: String = "ar",
    val videoQuality: String = "auto",
    val autoPlay: Boolean = true,
    val notifications: NotificationSettings = NotificationSettings(),
    val downloadWifiOnly: Boolean = true,
    val downloadQuality: String = "720p"
)

// Settings State
data class SettingsState(
    val settings: AppSettings = AppSettings(),
    val isLoading: Boolean = false,
    val error: String? = null
)

// Settings ViewModel
class SettingsViewModel : ViewModel() {
    
    private val _state = MutableStateFlow(SettingsState())
    val state: StateFlow<SettingsState> = _state.asStateFlow()
    
    private val prefs = android.preference.PreferenceManager.getDefaultSharedPreferences(
        androidx.compose.ui.platform.LocalContext.current
    )
    
    fun loadSettings() {
        viewModelScope.launch {
            _state.value = _state.value.copy(isLoading = true)
            
            try {
                // Load from SharedPreferences
                val themeName = prefs.getString("theme", "FEMBOY") ?: "FEMBOY"
                val theme = ThemeMode.valueOf(themeName)
                
                val settings = AppSettings(
                    theme = theme,
                    language = prefs.getString("language", "ar") ?: "ar",
                    videoQuality = prefs.getString("video_quality", "auto") ?: "auto",
                    autoPlay = prefs.getBoolean("auto_play", true),
                    downloadWifiOnly = prefs.getBoolean("download_wifi_only", true),
                    downloadQuality = prefs.getString("download_quality", "720p") ?: "720p"
                )
                
                _state.value = SettingsState(settings = settings, isLoading = false)
            } catch (e: Exception) {
                _state.value = _state.value.copy(isLoading = false, error = e.message)
            }
        }
    }
    
    fun updateTheme(theme: ThemeMode) {
        viewModelScope.launch {
            prefs.edit().putString("theme", theme.name).apply()
            _state.value = _state.value.copy(
                settings = _state.value.settings.copy(theme = theme)
            )
        }
    }
    
    fun updateLanguage(language: String) {
        viewModelScope.launch {
            prefs.edit().putString("language", language).apply()
            _state.value = _state.value.copy(
                settings = _state.value.settings.copy(language = language)
            )
        }
    }
    
    fun updateVideoQuality(quality: String) {
        viewModelScope.launch {
            prefs.edit().putString("video_quality", quality).apply()
            _state.value = _state.value.copy(
                settings = _state.value.settings.copy(videoQuality = quality)
            )
        }
    }
    
    fun updateAutoPlay(enabled: Boolean) {
        viewModelScope.launch {
            prefs.edit().putBoolean("auto_play", enabled).apply()
            _state.value = _state.value.copy(
                settings = _state.value.settings.copy(autoPlay = enabled)
            )
        }
    }
    
    fun updateNotifications(notifications: NotificationSettings) {
        viewModelScope.launch {
            _state.value = _state.value.copy(
                settings = _state.value.settings.copy(notifications = notifications)
            )
        }
    }
    
    fun clearCache(onComplete: () -> Unit) {
        viewModelScope.launch {
            // Clear app cache
            kotlinx.coroutines.delay(1000)
            onComplete()
        }
    }
    
    fun deleteAccount(onSuccess: () -> Unit, onError: (String) -> Unit) {
        viewModelScope.launch {
            try {
                // Call API to delete account
                kotlinx.coroutines.delay(1500)
                onSuccess()
            } catch (e: Exception) {
                onError(e.message ?: "Failed to delete account")
            }
        }
    }
    
    fun logout() {
        viewModelScope.launch {
            // Clear all data
            prefs.edit().clear().apply()
            // Navigate to login
        }
    }
}

// Settings Options
object SettingsOptions {
    val videoQualities = listOf("auto", "1080p", "720p", "480p", "360p")
    val downloadQualities = listOf("1080p", "720p", "480p", "360p")
    val languages = listOf(
        "ar" to "العربية",
        "en" to "English",
        "tr" to "Türkçe",
        "ko" to "한국어"
    )
}