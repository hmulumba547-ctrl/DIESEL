package com.example.data.api

import com.example.BuildConfig
import com.squareup.moshi.Moshi
import com.squareup.moshi.kotlin.reflect.KotlinJsonAdapterFactory
import okhttp3.Interceptor
import okhttp3.OkHttpClient
import okhttp3.Response
import okhttp3.logging.HttpLoggingInterceptor
import retrofit2.Retrofit
import retrofit2.converter.moshi.MoshiConverterFactory
import java.util.concurrent.TimeUnit

/**
 * Security & Abstraction Layer for Football API Access.
 * Ensures API keys are:
 * 1. Injected securely at build time or runtime (never hardcoded in source code).
 * 2. Transmitted exclusively through encrypted headers (X-Auth-Token).
 * 3. Protected against log leaks and credential exposure.
 */
object FootballApiClient {

    private var customApiKeyProvider: (() -> String?)? = null

    /**
     * Allows setting a dynamic secure token provider (e.g. EncryptedSharedPreferences, Backend Token Exchange).
     */
    fun setApiKeyProvider(provider: () -> String?) {
        customApiKeyProvider = provider
    }

    /**
     * Interceptor to inject API authentication header without hardcoding the key.
     */
    private val authInterceptor = Interceptor { chain ->
        val originalRequest = chain.request()

        // Securely retrieve token: 1) Custom secure provider, 2) BuildConfig injected via Secrets Gradle Plugin
        val token = customApiKeyProvider?.invoke()
            ?: runCatching {
                // Read from BuildConfig safely if injected via .env / secrets gradle plugin
                val field = BuildConfig::class.java.getDeclaredField("FOOTBALL_DATA_API_KEY")
                field.isAccessible = true
                field.get(null) as? String
            }.getOrNull()

        val requestBuilder = originalRequest.newBuilder()
            .header("Accept", "application/json")
            .header("User-Agent", "DIESEL-X-Football-Intelligence/1.0")

        if (!token.isNullOrBlank() && token.length > 5 && !token.contains("MY_")) {
            requestBuilder.header("X-Auth-Token", token.trim())
        }

        val response: Response = chain.proceed(requestBuilder.build())
        response
    }

    private val loggingInterceptor = HttpLoggingInterceptor().apply {
        level = if (BuildConfig.DEBUG) {
            HttpLoggingInterceptor.Level.BASIC
        } else {
            HttpLoggingInterceptor.Level.NONE
        }
    }

    private val okHttpClient = OkHttpClient.Builder()
        .addInterceptor(authInterceptor)
        .addInterceptor(loggingInterceptor)
        .connectTimeout(15, TimeUnit.SECONDS)
        .readTimeout(15, TimeUnit.SECONDS)
        .writeTimeout(15, TimeUnit.SECONDS)
        .retryOnConnectionFailure(true)
        .build()

    private val moshi = Moshi.Builder()
        .add(KotlinJsonAdapterFactory())
        .build()

    private val retrofit = Retrofit.Builder()
        .baseUrl(FootballApiService.BASE_URL)
        .client(okHttpClient)
        .addConverterFactory(MoshiConverterFactory.create(moshi))
        .build()

    /**
     * Thread-safe singleton service instance.
     */
    val service: FootballApiService by lazy {
        retrofit.create(FootballApiService::class.java)
    }
}
