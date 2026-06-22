package com.hoxbox.app.data.repository

import com.hoxbox.app.data.remote.HoxboxApi
import com.hoxbox.app.data.local.UserLocalDataSource
import com.hoxbox.app.domain.model.User
import kotlinx.coroutines.flow.Flow

class UserRepository(
    private val api: HoxboxApi,
    private val local: UserLocalDataSource
) {
    suspend fun login(email: String, password: String): Result<User> = runCatching {
        val response = api.login(email, password)
        local.saveUser(response.toUser())
        response.toUser()
    }

    suspend fun register(name: String, email: String, password: String): Result<User> = runCatching {
        val response = api.register(name, email, password)
        local.saveUser(response.toUser())
        response.toUser()
    }

    fun getCurrentUser(): Flow<User?> = local.getCurrentUser()

    suspend fun logout() {
        local.clearUser()
    }
}
