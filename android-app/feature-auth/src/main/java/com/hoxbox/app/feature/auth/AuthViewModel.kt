/**
 * HOXBOX Android - Auth Feature Module
 * Modular architecture for authentication
 */

package com.hoxbox.app.feature.auth

import androidx.lifecycle.ViewModel
import androidx.lifecycle.viewModelScope
import kotlinx.coroutines.flow.MutableStateFlow
import kotlinx.coroutines.flow.StateFlow
import kotlinx.coroutines.flow.asStateFlow
import kotlinx.coroutines.launch

// Auth States
sealed class AuthState {
    object Idle : AuthState()
    object Loading : AuthState()
    data class Success(val userId: String) : AuthState()
    data class Error(val message: String) : AuthState()
}

// Auth ViewModel
class AuthViewModel : ViewModel() {
    
    private val _authState = MutableStateFlow<AuthState>(AuthState.Idle)
    val authState: StateFlow<AuthState> = _authState.asStateFlow()
    
    private val _email = MutableStateFlow("")
    val email: StateFlow<String> = _email.asStateFlow()
    
    private val _password = MutableStateFlow("")
    val password: StateFlow<String> = _password.asStateFlow()
    
    fun updateEmail(value: String) {
        _email.value = value
    }
    
    fun updatePassword(value: String) {
        _password.value = value
    }
    
    fun login() {
        viewModelScope.launch {
            _authState.value = AuthState.Loading
            try {
                // Simulate login
                kotlinx.coroutines.delay(1000)
                _authState.value = AuthState.Success("user_${System.currentTimeMillis()}")
            } catch (e: Exception) {
                _authState.value = AuthState.Error(e.message ?: "Login failed")
            }
        }
    }
}

// Auth Repository
interface AuthRepository {
    suspend fun login(email: String, password: String): AuthResult
    suspend fun register(email: String, password: String, displayName: String): AuthResult
    suspend fun logout()
    suspend fun refreshToken(): String
}

data class AuthResult(
    val userId: String,
    val accessToken: String,
    val refreshToken: String
)

// Guest Mode Manager
object GuestModeManager {
    private const val GUEST_ID_KEY = "hoxbox_guest_id"
    private const val GUEST_WATCHES_KEY = "hoxbox_guest_watches"
    private const val MAX_FREE_WATCHES = 5
    
    var isGuest: Boolean = true
    var guestWatchCount: Int = 0
    
    fun canWatch(): Boolean = guestWatchCount < MAX_FREE_WATCHES
    fun recordWatch() { guestWatchCount++ }
    fun remainingWatches(): Int = MAX_FREE_WATCHES - guestWatchCount
}