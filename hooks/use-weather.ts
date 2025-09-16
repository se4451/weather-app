"use client"

import { useState, useCallback } from "react"
import type { WeatherData, ForecastData } from "@/types/weather"
import { fetchWeatherByCity, fetchWeatherByCoordinates } from "@/lib/weather-actions"

export function useWeather() {
  const [currentWeather, setCurrentWeather] = useState<WeatherData | null>(null)
  const [forecast, setForecast] = useState<ForecastData | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const fetchWeather = useCallback(async (city: string) => {
    setLoading(true)
    setError(null)

    const result = await fetchWeatherByCity(city)

    if (result.error) {
      setError(result.error)
    } else {
      setCurrentWeather(result.weather)
      setForecast(result.forecast)
    }

    setLoading(false)
  }, [])

  const fetchWeatherByCoordinatesAction = useCallback(async (lat: number, lon: number) => {
    setLoading(true)
    setError(null)

    const result = await fetchWeatherByCoordinates(lat, lon)

    if (result.error) {
      setError(result.error)
    } else {
      setCurrentWeather(result.weather)
      setForecast(result.forecast)
    }

    setLoading(false)
  }, [])

  return {
    currentWeather,
    forecast,
    loading,
    error,
    fetchWeather,
    fetchWeatherByCoordinates: fetchWeatherByCoordinatesAction,
  }
}
