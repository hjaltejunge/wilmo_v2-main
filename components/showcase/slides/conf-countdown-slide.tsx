"use client"

import { useState, useEffect, useCallback } from "react"
import { motion } from "framer-motion"
import { Clock, Play, Pause, RotateCcw } from "lucide-react"
import { Button } from "@/components/ui/button"

export function ConfCountdownSlide() {
  const [timeLeft, setTimeLeft] = useState(300) // 5 minutes = 300 seconds
  const [isRunning, setIsRunning] = useState(false)

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins}:${secs.toString().padStart(2, "0")}`
  }

  const handleStart = useCallback(() => {
    setIsRunning(true)
  }, [])

  const handlePause = useCallback(() => {
    setIsRunning(false)
  }, [])

  const handleReset = useCallback(() => {
    setIsRunning(false)
    setTimeLeft(300)
  }, [])

  useEffect(() => {
    if (!isRunning || timeLeft <= 0) return

    const interval = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          setIsRunning(false)
          return 0
        }
        return prev - 1
      })
    }, 1000)

    return () => clearInterval(interval)
  }, [isRunning, timeLeft])

  const progress = ((300 - timeLeft) / 300) * 100

  return (
    <section className="min-h-screen flex flex-col justify-center py-24 lg:py-32 bg-background relative overflow-hidden">
      {/* Animated background based on progress */}
      <motion.div
        className="absolute inset-0 bg-primary/5"
        initial={{ scaleX: 0 }}
        animate={{ scaleX: progress / 100 }}
        style={{ transformOrigin: "left" }}
        transition={{ duration: 0.5 }}
      />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative">
        {/* Header */}
        <div className="text-center mb-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 rounded-sm bg-primary/10 text-primary text-sm font-medium px-4 py-2 mb-6"
          >
            <Clock className="w-4 h-4" />
            Step 4
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl sm:text-5xl lg:text-6xl font-serif font-medium tracking-tight text-foreground"
          >
            Afvent...
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="mt-4 text-xl text-muted-foreground"
          >
            Wilmo arbejder på jeres tickets
          </motion.p>
        </div>

        {/* Timer */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="text-center"
        >
          <div
            className={`inline-block text-[12rem] sm:text-[16rem] lg:text-[20rem] font-mono font-medium leading-none tabular-nums ${
              timeLeft <= 60 ? "text-primary" : "text-foreground"
            } ${timeLeft <= 10 ? "animate-pulse" : ""}`}
            style={{ fontVariantNumeric: 'tabular-nums' }}
          >
            {formatTime(timeLeft)}
          </div>
        </motion.div>

        {/* Controls */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="mt-12 flex items-center justify-center gap-4"
        >
          {!isRunning ? (
            <Button
              variant="primary"
              size="lg"
              onClick={handleStart}
              className="gap-2 text-lg px-8"
              disabled={timeLeft === 0}
            >
              <Play className="w-5 h-5" />
              Start Timer
            </Button>
          ) : (
            <Button
              variant="secondary"
              size="lg"
              onClick={handlePause}
              className="gap-2 text-lg px-8"
            >
              <Pause className="w-5 h-5" />
              Pause
            </Button>
          )}
          <Button
            variant="outline"
            size="lg"
            onClick={handleReset}
            className="gap-2"
          >
            <RotateCcw className="w-5 h-5" />
            Reset
          </Button>
        </motion.div>

        {/* Progress bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="mt-12 w-full max-w-2xl mx-auto"
        >
          <div className="h-2 bg-muted rounded-full overflow-hidden w-full">
            <div
              className="h-full bg-primary transition-[width] duration-500"
              style={{ width: `${progress}%` }}
            />
          </div>
          <div className="mt-2 flex justify-between text-xs text-muted-foreground">
            <span>0:00</span>
            <span>5:00</span>
          </div>
        </motion.div>

        {/* Completed message */}
        {timeLeft === 0 && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="mt-12 text-center"
          >
            <div className="inline-flex items-center gap-3 px-6 py-4 bg-primary/10 border border-primary/30 rounded-sm">
              <span className="text-2xl">🎉</span>
              <span className="text-lg font-medium text-primary">Tiden er gået! Tjek jeres emails</span>
            </div>
          </motion.div>
        )}
      </div>
    </section>
  )
}
