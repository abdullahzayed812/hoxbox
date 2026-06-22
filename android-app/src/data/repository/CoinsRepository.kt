package com.hoxbox.app.data.repository

import com.hoxbox.app.data.remote.HoxboxApi
import com.hoxbox.app.data.local.CoinsLocalDataSource
import kotlinx.coroutines.flow.Flow

class CoinsRepository(
    private val api: HoxboxApi,
    private val local: CoinsLocalDataSource
) {
    suspend fun getBalance(): Result<Int> = runCatching {
        val balance = api.getCoinsBalance()
        local.saveBalance(balance)
        balance
    }

    suspend fun earnCoins(episodeId: String, seconds: Int): Result<Int> = runCatching {
        val earned = api.earnCoins(episodeId, seconds)
        local.addCoins(earned)
        earned
    }

    suspend fun claimDailyBonus(): Result<Int> = runCatching {
        val bonus = api.claimDailyBonus()
        local.addCoins(bonus)
        bonus
    }

    fun getBalanceFlow(): Flow<Int> = local.getBalanceFlow()
}
