package com.hoxbox.app.domain.model

data class User(
    val id: String,
    val name: String,
    val email: String,
    val coins: Int,
    val world: String,
    val avatar: String? = null,
    val watchedHours: Int = 0,
    val favorites: Int = 0
)
