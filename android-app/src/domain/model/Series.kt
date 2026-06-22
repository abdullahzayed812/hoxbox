package com.hoxbox.app.domain.model

data class Series(
    val id: String,
    val title: String,
    val description: String,
    val thumbnail: String,
    val banner: String,
    val year: Int,
    val rating: Float,
    val episodes: Int,
    val duration: Int,
    val genre: List<String>,
    val world: String,
    val isTrending: Boolean = false,
    val isPopular: Boolean = false,
    val progress: Float = 0f
)

data class Episode(
    val id: String,
    val seriesId: String,
    val number: Int,
    val title: String,
    val thumbnail: String,
    val duration: Int,
    val description: String = "",
    val isWatched: Boolean = false
)
