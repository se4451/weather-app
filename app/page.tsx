"use client"

import { useState, useEffect } from "react"
import { SearchSection } from "@/components/search-section"
import { WeatherDisplay } from "@/components/weather-display"
import { ForecastChart } from "@/components/forecast-chart"
import { CityList } from "@/components/city-list"
import { FavoritesList } from "@/components/favorites-list"
import { WindParticles } from "@/components/wind-particles"
import { useWeather } from "@/hooks/use-weather"
import { useFavorites } from "@/hooks/use-favorites"

export default function WeatherApp() {
  const { currentWeather, forecast, loading, error, fetchWeather, fetchWeatherByCoordinates } = useWeather()

  const { favorites, addFavorite, removeFavorite } = useFavorites()
  const [selectedCity, setSelectedCity] = useState<string>("")

  useEffect(() => {
    // Load default city (London) on app start
    fetchWeather("London")
  }, [fetchWeather])

  const handleCitySelect = (city: string) => {
    setSelectedCity(city)
    fetchWeather(city)
  }

  const handleAddToFavorites = () => {
    if (currentWeather) {
      addFavorite(currentWeather.name)
    }
  }

  return (
    <div className="min-h-screen relative">
      <WindParticles />

      <div className="container mx-auto p-4 max-w-7xl">
        <div className="grid gap-6">
          {/* Mobile Layout - Single Column */}
          <div className="lg:hidden space-y-6">
            {/* Search Section - Always at top for mobile */}
            <SearchSection onSearch={fetchWeather} onLocationSearch={fetchWeatherByCoordinates} />

            {/* Main Weather Display */}
            <WeatherDisplay
              weather={currentWeather}
              loading={loading}
              error={error}
              onAddToFavorites={handleAddToFavorites}
              canAddToFavorites={currentWeather && !favorites.includes(currentWeather.name)}
            />

            {/* Forecast Chart */}
            {forecast && (
              <div className="glass-card rounded-xl p-6">
                <ForecastChart forecast={forecast} />
              </div>
            )}

            {/* Favorites */}
            <FavoritesList favorites={favorites} onCitySelect={handleCitySelect} onRemoveFavorite={removeFavorite} />

            {/* City Lists */}
            <CityList
              title="Popular Cities"
              cities={["New York", "London", "Tokyo", "Paris", "Sydney", "Dubai"]}
              onCitySelect={handleCitySelect}
            />

            <CityList
              title="World Capitals"
              cities={[
                "Washington",
                "London",
                "Tokyo",
                "Paris",
                "Berlin",
                "Rome",
                "Madrid",
                "Ottawa",
                "Beijing",
                "Moscow",
              ]}
              onCitySelect={handleCitySelect}
            />
          </div>

          {/* Desktop Layout - Three Columns */}
          <div className="hidden lg:grid lg:grid-cols-12 gap-6 min-h-[calc(100vh-2rem)]">
            {/* Left Sidebar */}
            <div className="col-span-3 space-y-6">
              <FavoritesList favorites={favorites} onCitySelect={handleCitySelect} onRemoveFavorite={removeFavorite} />
            </div>

            {/* Main Content */}
            <div className="col-span-6 space-y-6">
              <SearchSection onSearch={fetchWeather} onLocationSearch={fetchWeatherByCoordinates} />

              <WeatherDisplay
                weather={currentWeather}
                loading={loading}
                error={error}
                onAddToFavorites={handleAddToFavorites}
                canAddToFavorites={currentWeather && !favorites.includes(currentWeather.name)}
              />

              {forecast && (
                <div className="glass-card rounded-xl p-6">
                  <ForecastChart forecast={forecast} />
                </div>
              )}
            </div>

            {/* Right Sidebar */}
            <div className="col-span-3 space-y-6">
              <CityList
                title="Popular Cities"
                cities={["New York", "London", "Tokyo", "Paris", "Sydney", "Dubai"]}
                onCitySelect={handleCitySelect}
              />

              <CityList
                title="World Capitals"
                cities={[
                  "Washington",
                  "London",
                  "Tokyo",
                  "Paris",
                  "Berlin",
                  "Rome",
                  "Madrid",
                  "Ottawa",
                  "Beijing",
                  "Moscow",
                ]}
                onCitySelect={handleCitySelect}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
