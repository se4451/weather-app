"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { fetchMultipleCitiesWeather } from "@/lib/weather-actions"

interface CityListProps {
  title: string
  cities: string[]
  onCitySelect: (city: string) => void
}

interface CityWeather {
  name: string
  temp: number
  icon: string
}

export function CityList({ title, cities, onCitySelect }: CityListProps) {
  const [cityWeather, setCityWeather] = useState<{ [key: string]: CityWeather }>({})
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchCityWeather = async () => {
      setLoading(true)
      const weatherData = await fetchMultipleCitiesWeather(cities)
      setCityWeather(weatherData)
      setLoading(false)
    }

    fetchCityWeather()
  }, [cities])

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
      <h3 className="text-lg font-semibold mb-4">{title}</h3>

      {loading ? (
        <div className="space-y-2">
          {cities.map((city, index) => (
            <div key={index} className="animate-pulse">
              <div className="h-12 bg-muted/50 rounded-lg"></div>
            </div>
          ))}
        </div>
      ) : (
        <div className="space-y-2 max-h-80 overflow-y-auto">
          {cities.map((city) => {
            const weather = cityWeather[city]
            return (
              <Button
                key={city}
                variant="ghost"
                className="w-full justify-between p-3 h-auto hover:bg-accent/20"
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
            )
          })}
        </div>
      )}
    </div>
  )
}
