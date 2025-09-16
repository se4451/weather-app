"use client"

import { useState, useEffect } from "react"

export function useFavorites() {
  const [favorites, setFavorites] = useState<string[]>([])

  useEffect(() => {
    const savedFavorites = localStorage.getItem("weatherFavorites")
    if (savedFavorites) {
      setFavorites(JSON.parse(savedFavorites))
    }
  }, [])

  const addFavorite = (city: string) => {
    if (!favorites.includes(city)) {
      const newFavorites = [...favorites, city]
      setFavorites(newFavorites)
      localStorage.setItem("weatherFavorites", JSON.stringify(newFavorites))
    }
  }

  const removeFavorite = (city: string) => {
    const newFavorites = favorites.filter((fav) => fav !== city)
    setFavorites(newFavorites)
    localStorage.setItem("weatherFavorites", JSON.stringify(newFavorites))
  }

  return {
    favorites,
    addFavorite,
    removeFavorite,
  }
}
