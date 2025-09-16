"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { X, Heart } from "lucide-react"
import { fetchMultipleCitiesWeather } from "@/lib/weather-actions"

interface FavoritesListProps {
  favorites: string[]
  onCitySelect: (city: string) => void
  onRemoveFavorite: (city: string) => void
}

interface CityWeather {
  name: string
  temp: number
  icon: string
}

export function FavoritesList({ favorites, onCitySelect, onRemoveFavorite }: FavoritesListProps) {
  const [cityWeather, setCityWeather] = useState<{ [key: string]: CityWeather }>({})
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    if (favorites.length === 0) return

    const fetchFavoriteWeather = async () => {
      setLoading(true)
      const weatherData = await fetchMultipleCitiesWeather(favorites)
      setCityWeather(weatherData)
      setLoading(false)
    }

    fetchFavoriteWeather()
  }, [favorites])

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
    <div className="glass-card rounded-xl p-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold flex items-center">
          <Heart className="h-5 w-5 mr-2 text-secondary" />
          Favorite Cities
        </h3>
      </div>

      {favorites.length === 0 ? (
        <p className="text-center text-muted-foreground py-8">
          No favorite cities yet. Add some by clicking the heart icon!
        </p>
      ) : loading ? (
        <div className="space-y-2">
          {favorites.map((city, index) => (
            <div key={index} className="animate-pulse">
              <div className="h-12 bg-muted/50 rounded-lg"></div>
            </div>
          ))}
        </div>
      ) : (
        <div className="space-y-2 max-h-80 overflow-y-auto">
          {favorites.map((city) => {
            const weather = cityWeather[city]
            return (
              <div
                key={city}
                className="flex items-center justify-between p-3 rounded-lg hover:bg-accent/20 transition-colors"
              >
                <Button
                  variant="ghost"
                  className="flex-1 justify-between p-0 h-auto"
                  onClick={() => onCitySelect(city)}
                >
                  <span className="font-medium">{weather?.name || city}</span>
                  <div className="flex items-center space-x-2">
                    {weather && (
                      <>
                        <span className="text-sm font-semibold">{weather.temp}°</span>
                        <span className="text-lg">{getWeatherIcon(weather.icon)}</span>
                      </>
                    )}
                  </div>
                </Button>
                <Button
                  variant="ghost"
                  size="icon"
                  className="ml-2 h-8 w-8 text-destructive hover:text-destructive"
                  onClick={() => onRemoveFavorite(city)}
                >
                  <X className="h-4 w-4" />
                </Button>
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}
