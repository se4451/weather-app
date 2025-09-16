"use client"

import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts"
import type { ForecastData } from "@/types/weather"

interface ForecastChartProps {
  forecast: ForecastData
}

export function ForecastChart({ forecast }: ForecastChartProps) {
  // Process forecast data for the next 5 days
  const dailyData = forecast.list
    .reduce((acc: any[], item) => {
      const date = new Date(item.dt * 1000)
      const dayKey = date.toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric" })

      const existingDay = acc.find((d) => d.day === dayKey)
      if (existingDay) {
        existingDay.temps.push(Math.round(item.main.temp))
        existingDay.minTemp = Math.min(existingDay.minTemp, Math.round(item.main.temp_min))
        existingDay.maxTemp = Math.max(existingDay.maxTemp, Math.round(item.main.temp_max))
      } else {
        acc.push({
          day: dayKey,
          temps: [Math.round(item.main.temp)],
          minTemp: Math.round(item.main.temp_min),
          maxTemp: Math.round(item.main.temp_max),
          avgTemp: Math.round(item.main.temp),
          icon: item.weather[0].icon,
          description: item.weather[0].description,
        })
      }

      return acc
    }, [])
    .slice(0, 5)

  // Calculate average temperature for each day
  const chartData = dailyData.map((day) => ({
    ...day,
    avgTemp: Math.round(day.temps.reduce((sum: number, temp: number) => sum + temp, 0) / day.temps.length),
  }))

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
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-center">5-Day Forecast</h2>

      {/* Chart */}
      <div className="h-64">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
            <XAxis dataKey="day" stroke="var(--foreground)" fontSize={12} />
            <YAxis stroke="var(--foreground)" fontSize={12} domain={["dataMin - 2", "dataMax + 2"]} />
            <Tooltip
              contentStyle={{
                backgroundColor: "var(--card)",
                border: "1px solid var(--border)",
                borderRadius: "8px",
                backdropFilter: "blur(10px)",
              }}
              labelStyle={{ color: "var(--foreground)" }}
            />
            <Line
              type="monotone"
              dataKey="avgTemp"
              stroke="var(--primary)"
              strokeWidth={3}
              dot={{ fill: "var(--primary)", strokeWidth: 2, r: 6 }}
              activeDot={{ r: 8, stroke: "var(--primary)", strokeWidth: 2 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* Daily Cards */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
        {chartData.map((day, index) => (
          <div key={index} className="glass-card rounded-lg p-4 text-center">
            <p className="text-sm font-medium mb-2">{day.day}</p>
            <div className="text-2xl mb-2">{getWeatherIcon(day.icon)}</div>
            <p className="text-lg font-bold">{day.avgTemp}°</p>
            <p className="text-xs text-muted-foreground">
              {day.minTemp}° / {day.maxTemp}°
            </p>
          </div>
        ))}
      </div>
    </div>
  )
}
