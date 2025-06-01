"use client"

import { useEffect, useRef } from "react"
import { motion } from "framer-motion"

export default function ParticleBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext("2d")
    if (!ctx) return

    const setCanvasDimensions = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }

    setCanvasDimensions()
    window.addEventListener("resize", setCanvasDimensions)

    class Particle {
      x: number
      y: number
      size: number
      speedX: number
      speedY: number
      color: string
      opacity: number
      pulseSpeed: number
      pulsePhase: number

      constructor() {
        this.x = Math.random() * canvas.width
        this.y = Math.random() * canvas.height
        this.size = Math.random() * 3 + 1
        this.speedX = (Math.random() - 0.5) * 0.3 // Slower movement
        this.speedY = (Math.random() - 0.5) * 0.3 // Slower movement
        this.opacity = Math.random() * 0.4 + 0.1
        this.pulseSpeed = Math.random() * 0.01 + 0.005 // Slower pulse
        this.pulsePhase = Math.random() * Math.PI * 2
        this.color = `rgba(${200 + Math.random() * 55}, ${Math.random() * 40 + 20}, ${Math.random() * 40 + 20}, ${this.opacity})`
      }

      update() {
        this.x += this.speedX
        this.y += this.speedY
        this.pulsePhase += this.pulseSpeed

        // Bounce off edges
        if (this.x > canvas.width || this.x < 0) {
          this.speedX = -this.speedX
        }

        if (this.y > canvas.height || this.y < 0) {
          this.speedY = -this.speedY
        }

        // Update opacity with pulse effect
        this.opacity = (Math.sin(this.pulsePhase) * 0.2 + 0.3) * 0.5 // 50% max opacity
      }

      draw() {
        if (!ctx) return

        const currentOpacity = this.opacity
        ctx.fillStyle = `rgba(${200 + Math.random() * 55}, ${Math.random() * 40 + 20}, ${Math.random() * 40 + 20}, ${currentOpacity})`

        ctx.beginPath()
        // Draw diamond shape (ruby-like)
        ctx.moveTo(this.x, this.y - this.size)
        ctx.lineTo(this.x + this.size, this.y)
        ctx.lineTo(this.x, this.y + this.size)
        ctx.lineTo(this.x - this.size, this.y)
        ctx.closePath()
        ctx.fill()

        // Add glow effect
        ctx.shadowColor = `rgba(255, 100, 100, ${currentOpacity * 0.3})`
        ctx.shadowBlur = this.size * 1.5
        ctx.fill()
        ctx.shadowBlur = 0
      }
    }

    // Create particles
    const particles: Particle[] = []
    const particleCount = Math.min(150, Math.floor((canvas.width * canvas.height) / 8000))

    for (let i = 0; i < particleCount; i++) {
      particles.push(new Particle())
    }

    // Animation loop
    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)

      // Draw connections between particles (50% opacity)
      ctx.strokeStyle = "rgba(220, 50, 50, 0.08)"
      ctx.lineWidth = 0.6

      for (let i = 0; i < particles.length; i++) {
        for (let j = i; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x
          const dy = particles[i].y - particles[j].y
          const distance = Math.sqrt(dx * dx + dy * dy)

          if (distance < 150) {
            const opacity = ((150 - distance) / 150) * 0.15
            ctx.strokeStyle = `rgba(220, 50, 50, ${opacity})`
            ctx.beginPath()
            ctx.moveTo(particles[i].x, particles[i].y)
            ctx.lineTo(particles[j].x, particles[j].y)
            ctx.stroke()
          }
        }
      }

      // Update and draw particles
      particles.forEach((particle) => {
        particle.update()
        particle.draw()
      })

      requestAnimationFrame(animate)
    }

    animate()

    return () => {
      window.removeEventListener("resize", setCanvasDimensions)
    }
  }, [])

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 0.5 }} // 50% opacity
      transition={{ duration: 2 }}
      className="fixed inset-0 z-0 pointer-events-none"
    >
      <canvas ref={canvasRef} className="absolute inset-0 bg-gradient-to-br from-black via-black to-red-950/40" />
    </motion.div>
  )
}
