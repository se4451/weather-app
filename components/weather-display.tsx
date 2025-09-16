"use client"

import { Button } from "@/components/ui/button"
import { Heart, Droplets, Wind, Sunrise, Sunset } from "lucide-react"
import type { WeatherData } from "@/types/weather"

interface WeatherDisplayProps {
  weather: WeatherData | null
  loading: boolean
  error: string | null
  onAddToFavorites: () => void
  canAddToFavorites: boolean
}

export function WeatherDisplay({ weather, loading, error, onAddToFavorites, canAddToFavorites }: WeatherDisplayProps) {
  if (loading) {
    return (
      <div className="glass-card rounded-xl p-8">
        <div className="flex flex-col items-center justify-center space-y-4">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
          <p className="text-muted-foreground">Loading weather data...</p>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="glass-card rounded-xl p-8">
        <div className="text-center text-destructive">
          <p>{error}</p>
        </div>
      </div>
    )
  }

  if (!weather) {
    return (
      <div className="glass-card rounded-xl p-8">
        <div className="text-center text-muted-foreground">
          <p>Search for a city to see weather information</p>
        </div>
      </div>
    )
  }

  const formatTime = (timestamp: number) => {
    return new Date(timestamp * 1000).toLocaleTimeString("en-US", {
      hour: "2-digit",
      minute: "2-digit",
    })
  }

  const getWeatherIcon = (iconCode: string) => {
    const iconMap: { [key: string]: string } = {
      "01d": "☀️",
      "01n": "🌙",
      "02d": "⛅",
      "02n": "☁️",
      "03d": "☁️",
      "03n": "☁️",
      "04d": "☁️",
      "04n": "☁️",
      "09d": "🌧️",
      "09n": "🌧️",
      "10d": "🌦️",
      "10n": "🌧️",
      "11d": "⛈️",
      "11n": "⛈️",
      "13d": "❄️",
      "13n": "❄️",
      "50d": "🌫️",
      "50n": "🌫️",
    }
    return iconMap[iconCode] || "☁️"
  }

  return (
    <div className="glass-card rounded-xl p-8">
      <div className="text-center space-y-6">
        {/* City Name and Favorite Button */}
        <div className="flex items-center justify-between">
          <h1 className="text-3xl font-bold">{weather.name}</h1>
          {canAddToFavorites && (
            <Button variant="outline" size="icon" onClick={onAddToFavorites} className="bg-input/90 backdrop-blur-sm">
              <Heart className="h-4 w-4" />
            </Button>
          )}
        </div>

        {/* Main Weather Display */}
        <div className="flex items-center justify-center space-x-6">
          <div className="text-6xl weather-icon">{getWeatherIcon(weather.weather[0].icon)}</div>
          <div className="text-6xl font-bold">{Math.round(weather.main.temp)}°C</div>
        </div>

        <p className="text-xl text-muted-foreground capitalize">{weather.weather[0].description}</p>

        {/* Weather Details Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-8">
          <div className="glass-card rounded-lg p-4 text-center">
            <Droplets className="h-6 w-6 mx-auto mb-2 text-primary" />
            <p className="text-sm text-muted-foreground">Humidity</p>
            <p className="text-lg font-semibold">{weather.main.humidity}%</p>
          </div>

          <div className="glass-card rounded-lg p-4 text-center">
            <Wind className="h-6 w-6 mx-auto mb-2 text-primary" />
            <p className="text-sm text-muted-foreground">Wind Speed</p>
            <p className="text-lg font-semibold">{Math.round(weather.wind.speed * 3.6)} km/h</p>
          </div>

          <div className="glass-card rounded-lg p-4 text-center">
            <Sunrise className="h-6 w-6 mx-auto mb-2 text-primary" />
            <p className="text-sm text-muted-foreground">Sunrise</p>
            <p className="text-lg font-semibold">{formatTime(weather.sys.sunrise)}</p>
          </div>

          <div className="glass-card rounded-lg p-4 text-center">
            <Sunset className="h-6 w-6 mx-auto mb-2 text-primary" />
            <p className="text-sm text-muted-foreground">Sunset</p>
            <p className="text-lg font-semibold">{formatTime(weather.sys.sunset)}</p>
          </div>
        </div>
      </div>
    </div>
  )
}
