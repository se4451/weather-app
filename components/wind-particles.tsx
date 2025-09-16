"use client"

import { useEffect, useState } from "react"

export function WindParticles() {
  const [particles, setParticles] = useState<Array<{ id: number; top: number; delay: number }>>([])

  useEffect(() => {
    const particleCount = 20
    const newParticles = Array.from({ length: particleCount }, (_, i) => ({
      id: i,
      top: Math.random() * 100,
      delay: Math.random() * 15,
    }))
    setParticles(newParticles)
  }, [])

  return (
    <div className="wind-particles">
      {particles.map((particle) => (
        <div
          key={particle.id}
          className="wind-particle"
          style={{
            top: `${particle.top}%`,
            animationDelay: `${particle.delay}s`,
          }}
        />
      ))}
    </div>
  )
}
