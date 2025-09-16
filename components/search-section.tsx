"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Search, MapPin, Sun, Moon, Volume2, VolumeX } from "lucide-react"
import { useTheme } from "next-themes"

interface SearchSectionProps {
  onSearch: (city: string) => void
  onLocationSearch: (lat: number, lon: number) => void
}

export function SearchSection({ onSearch, onLocationSearch }: SearchSectionProps) {
  const [searchTerm, setSearchTerm] = useState("")
  const [soundEnabled, setSoundEnabled] = useState(true)
  const { theme, setTheme } = useTheme()

  const handleSearch = () => {
    if (searchTerm.trim()) {
      onSearch(searchTerm.trim())
      setSearchTerm("")
    }
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      handleSearch()
    }
  }

  const handleLocationSearch = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          onLocationSearch(position.coords.latitude, position.coords.longitude)
        },
        (error) => {
          console.error("Error getting location:", error)
          alert("Unable to get your location. Please check your browser settings.")
        },
      )
    } else {
      alert("Geolocation is not supported by this browser.")
    }
  }

  const toggleTheme = () => {
    setTheme(theme === "dark" ? "light" : "dark")
  }

  const toggleSound = () => {
    setSoundEnabled(!soundEnabled)
  }

  return (
    <div className="glass-card rounded-xl p-6">
      <div className="space-y-4">
        {/* Search Row */}
        <div className="flex gap-2">
          <Input
            type="text"
            placeholder="Enter city name..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            onKeyPress={handleKeyPress}
            className="flex-1 bg-input/90 backdrop-blur-sm"
          />
          <Button onClick={handleSearch} size="icon">
            <Search className="h-4 w-4" />
          </Button>
        </div>

        {/* Control Buttons */}
        <div className="flex flex-col sm:flex-row gap-2">
          <Button variant="secondary" onClick={handleLocationSearch} className="flex-1 sm:flex-none">
            <MapPin className="h-4 w-4 mr-2" />
            Current Location
          </Button>

          <div className="flex gap-2 justify-center sm:justify-start">
            <Button variant="outline" size="icon" onClick={toggleTheme} className="bg-input/90 backdrop-blur-sm">
              {theme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </Button>

            <Button variant="outline" size="icon" onClick={toggleSound} className="bg-input/90 backdrop-blur-sm">
              {soundEnabled ? <Volume2 className="h-4 w-4" /> : <VolumeX className="h-4 w-4" />}
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
