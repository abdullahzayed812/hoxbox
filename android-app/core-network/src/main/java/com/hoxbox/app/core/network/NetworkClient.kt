/**
 * HOXBOX Android - Core Network Module
 * Centralized API networking layer
 */

package com.hoxbox.app.core.network

import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.withContext
import java.net.HttpURLConnection
import java.net.URL
import org.json.JSONObject

// API Configuration
object ApiConfig {
    const val BASE_URL = "https://api.hoxbox.app/v1"
    const val TIMEOUT_MS = 30000
    const val MAX_RETRIES = 3
}

// API Response wrapper
sealed class ApiResult<out T> {
    data class Success<T>(val data: T) : ApiResult<T>()
    data class Error(val code: Int, val message: String) : ApiResult<Nothing>()
    object Loading : ApiResult<Nothing>()
}

// HTTP Methods
enum class HttpMethod { GET, POST, PUT, DELETE, PATCH }

// Network Client
class NetworkClient {
    
    private var accessToken: String? = null
    
    fun setAccessToken(token: String?) {
        accessToken = token
    }
    
    suspend fun <T> request(
        endpoint: String,
        method: HttpMethod = HttpMethod.GET,
        body: Map<String, Any>? = null,
        headers: Map<String, String> = emptyMap()
    ): ApiResult<T> = withContext(Dispatchers.IO) {
        try {
            val url = URL("${ApiConfig.BASE_URL}$endpoint")
            val connection = url.openConnection() as HttpURLConnection
            
            connection.requestMethod = method.name
            connection.connectTimeout = ApiConfig.TIMEOUT_MS
            connection.readTimeout = ApiConfig.TIMEOUT_MS
            connection.setRequestProperty("Content-Type", "application/json")
            connection.setRequestProperty("Accept", "application/json")
            
            // Add auth token
            accessToken?.let {
                connection.setRequestProperty("Authorization", "Bearer $it")
            }
            
            // Add custom headers
            headers.forEach { (key, value) ->
                connection.setRequestProperty(key, value)
            }
            
            // Write body
            body?.let {
                connection.doOutput = true
                connection.outputStream.write(JSONObject(it).toString().toByteArray())
            }
            
            val responseCode = connection.responseCode
            val responseBody = connection.inputStream.bufferedReader().readText()
            
            if (responseCode in 200..299) {
                @Suppress("UNCHECKED_CAST")
                ApiResult.Success(JSONObject(responseBody) as T)
            } else {
                ApiResult.Error(responseCode, parseError(responseBody))
            }
        } catch (e: Exception) {
            ApiResult.Error(-1, e.message ?: "Network error")
        }
    }
    
    private fun parseError(body: String): String {
        return try {
            JSONObject(body).optString("message", "Unknown error")
        } catch (e: Exception) {
            "Unknown error"
        }
    }
}

// API Service
class ApiService {
    
    private val client = NetworkClient()
    
    fun setAuthToken(token: String) {
        client.setAccessToken(token)
    }
    
    // Auth endpoints
    suspend fun login(email: String, password: String): ApiResult<Map<String, Any>> {
        return client.request(
            endpoint = "/auth/login",
            method = HttpMethod.POST,
            body = mapOf("email" to email, "password" to password)
        )
    }
    
    suspend fun register(email: String, password: String, displayName: String): ApiResult<Map<String, Any>> {
        return client.request(
            endpoint = "/auth/register",
            method = HttpMethod.POST,
            body = mapOf(
                "email" to email,
                "password" to password,
                "displayName" to displayName
            )
        )
    }
    
    // Drama endpoints
    suspend fun getDramas(page: Int = 1, pageSize: Int = 20): ApiResult<Map<String, Any>> {
        return client.request(
            endpoint = "/drama/list?page=$page&pageSize=$pageSize"
        )
    }
    
    suspend fun getDramaById(id: String): ApiResult<Map<String, Any>> {
        return client.request(endpoint = "/drama/detail/$id")
    }
    
    suspend fun getTrending(): ApiResult<Map<String, Any>> {
        return client.request(endpoint = "/drama/trending")
    }
    
    // Watch endpoints
    suspend fun verifyWatch(episodeId: String): ApiResult<Map<String, Any>> {
        return client.request(
            endpoint = "/watch/verify",
            method = HttpMethod.POST,
            body = mapOf("episodeId" to episodeId)
        )
    }
    
    suspend fun unlockEpisode(episodeId: String, paymentMethod: String): ApiResult<Map<String, Any>> {
        return client.request(
            endpoint = "/watch/unlock",
            method = HttpMethod.POST,
            body = mapOf(
                "episodeId" to episodeId,
                "paymentMethod" to paymentMethod
            )
        )
    }
    
    // Wallet endpoints
    suspend fun getWalletBalance(): ApiResult<Map<String, Any>> {
        return client.request(endpoint = "/wallet/balance")
    }
    
    suspend fun purchaseCoins(packageId: String): ApiResult<Map<String, Any>> {
        return client.request(
            endpoint = "/wallet/purchase",
            method = HttpMethod.POST,
            body = mapOf("packageId" to packageId)
        )
    }
}

// Singleton instance
val apiService = ApiService()