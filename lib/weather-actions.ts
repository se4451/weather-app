"use server"

import type { WeatherData, ForecastData } from "@/types/weather"

const API_KEY = process.env.OPENWEATHER_API_KEY || "bae27068c8f146464842d344afc80c3a"

export async function fetchWeatherByCity(
  city: string,
): Promise<{ weather: WeatherData | null; forecast: ForecastData | null; error: string | null }> {
  if (!city.trim()) {
    return { weather: null, forecast: null, error: "Please enter a city name." }
  }

  try {
    const [currentRes, forecastRes] = await Promise.all([
      fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`),
      fetch(`https://api.openweathermap.org/data/2.5/forecast?q=${city}&appid=${API_KEY}&units=metric`),
    ])

    if (!currentRes.ok) {
      return {
        weather: null,
        forecast: null,
        error: currentRes.status === 404 ? "City not found. Please check the name." : "Error fetching weather data",
      }
    }

    const currentData = await currentRes.json()
    const forecastData = await forecastRes.json()

    return { weather: currentData, forecast: forecastData, error: null }
  } catch (error) {
    return {
      weather: null,
      forecast: null,
      error: error instanceof Error ? error.message : "An error occurred",
    }
  }
}

export async function fetchWeatherByCoordinates(
  lat: number,
  lon: number,
): Promise<{ weather: WeatherData | null; forecast: ForecastData | null; error: string | null }> {
  try {
    const [currentRes, forecastRes] = await Promise.all([
      fetch(`https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric`),
      fetch(`https://api.openweathermap.org/data/2.5/forecast?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric`),
    ])

    if (!currentRes.ok) {
      return { weather: null, forecast: null, error: "Error fetching weather data" }
    }

    const currentData = await currentRes.json()
    const forecastData = await forecastRes.json()

    return { weather: currentData, forecast: forecastData, error: null }
  } catch (error) {
    return {
      weather: null,
      forecast: null,
      error: error instanceof Error ? error.message : "An error occurred",
    }
  }
}

export async function fetchCityWeather(city: string): Promise<{ name: string; temp: number; icon: string } | null> {
  try {
    const response = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`,
    )
    if (response.ok) {
      const data = await response.json()
      return {
        name: data.name,
        temp: Math.round(data.main.temp),
        icon: data.weather[0].icon,
      }
    }
    return null
  } catch (error) {
    console.error(`Error fetching weather for ${city}:`, error)
    return null
  }
}

export async function fetchMultipleCitiesWeather(
  cities: string[],
): Promise<{ [key: string]: { name: string; temp: number; icon: string } }> {
  const weatherData: { [key: string]: { name: string; temp: number; icon: string } } = {}

  try {
    const promises = cities.map(async (city) => {
      const result = await fetchCityWeather(city)
      if (result) {
        weatherData[city] = result
      }
    })

    await Promise.all(promises)
  } catch (error) {
    console.error("Error fetching multiple cities weather:", error)
  }

  return weatherData
}
