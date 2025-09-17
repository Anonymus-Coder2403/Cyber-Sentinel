"use client"

import { motion, useInView } from "framer-motion"
import { useRef, useEffect, useState } from "react"
import { theme } from "@/lib/theme"

interface KpiRingProps {
  value: string
  label: string
  description?: string
  percentage: number
}

export default function KpiRing({ value, label, description, percentage }: KpiRingProps) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })
  const [animatedPercentage, setAnimatedPercentage] = useState(0)

  useEffect(() => {
    if (isInView) {
      const timer = setTimeout(() => {
        setAnimatedPercentage(percentage)
      }, 200)
      return () => clearTimeout(timer)
    }
  }, [isInView, percentage])

  const circumference = 2 * Math.PI * 45
  const strokeDasharray = circumference
  const strokeDashoffset = circumference - (animatedPercentage / 100) * circumference

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, scale: 0.8 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="group relative rounded-2xl border border-white/10 backdrop-blur-sm bg-white/5 hover:bg-white/10 transition-all duration-300 text-center"
      style={{
        padding: theme.spacing.largePadding,
        borderColor: "rgba(255, 255, 255, 0.1)",
      }}
    >
      {/* Hover Glow Effect */}
      <div
        className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        style={{
          background: theme.gradients.primarySubtle,
          borderRadius: theme.radius.card,
        }}
      />

      <div className="relative z-10">
        {/* Circular Progress */}
        <div className="relative w-24 h-24 mx-auto mb-4">
          <svg className="w-24 h-24 transform -rotate-90" viewBox="0 0 100 100">
            {/* Background Circle */}
            <circle cx="50" cy="50" r="45" stroke={theme.colors.white[10]} strokeWidth="8" fill="none" />

            {/* Progress Circle */}
            <motion.circle
              cx="50"
              cy="50"
              r="45"
              stroke="url(#ringGradient)"
              strokeWidth="8"
              fill="none"
              strokeLinecap="round"
              strokeDasharray={strokeDasharray}
              initial={{
                strokeDashoffset: circumference,
                pathLength: 0,
              }}
              animate={{
                strokeDashoffset: isInView ? strokeDashoffset : circumference,
                pathLength: isInView ? 1 : 0,
              }}
              transition={{
                strokeDashoffset: { duration: 1.5, delay: 0.3, ease: "easeOut" },
                pathLength: { duration: 1.2, delay: 0.3, ease: "easeOut" },
              }}
            />
          </svg>

          {/* Center Value */}
          <div className="absolute inset-0 flex items-center justify-center">
            <motion.span
              className="text-2xl font-mono font-bold"
              style={{
                color: theme.colors.primary.cyan,
                textShadow: theme.shadows.text.cyan,
              }}
              initial={{ opacity: 0 }}
              animate={{ opacity: isInView ? 1 : 0 }}
              transition={{ duration: 0.6, delay: 0.8 }}
            >
              {value}
            </motion.span>
          </div>
        </div>

        <h3 className="text-lg font-semibold text-white mb-2 text-balance">{label}</h3>

        {description && <p className="text-sm text-white/60 text-pretty">{description}</p>}
      </div>

      {/* SVG Gradient Definition */}
      <svg className="absolute inset-0 w-0 h-0">
        <defs>
          <linearGradient id="ringGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor={theme.colors.primary.cyan} />
            <stop offset="100%" stopColor={theme.colors.primary.purple} />
          </linearGradient>
        </defs>
      </svg>
    </motion.div>
  )
}
