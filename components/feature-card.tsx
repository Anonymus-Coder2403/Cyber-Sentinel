"use client"

import { motion } from "framer-motion"
import type { LucideIcon } from "lucide-react"
import { theme } from "@/lib/theme"

interface FeatureCardProps {
  icon: LucideIcon
  title: string
  description: string
}

export default function FeatureCard({ icon: Icon, title, description }: FeatureCardProps) {
  return (
    <motion.div
      whileHover={{
        scale: 1.05,
        y: -5,
        boxShadow: theme.shadows.glow.cyanMotion,
      }}
      transition={{ duration: 0.3 }}
      className="group relative rounded-2xl border border-white/10 backdrop-blur-sm bg-white/5 hover:bg-white/10 transition-all duration-300"
      style={{
        padding: theme.spacing.cardPadding,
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
        <div
          className="flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300"
          style={{
            width: theme.spacing.iconSize,
            height: theme.spacing.iconSize,
            borderRadius: theme.radius.icon,
            background: theme.gradients.primary,
          }}
        >
          <Icon
            style={{
              width: theme.spacing.iconSmall,
              height: theme.spacing.iconSmall,
              color: theme.colors.background.dark,
            }}
            aria-hidden="true"
          />
          <span className="sr-only">{title}</span>
        </div>

        <h3 className="text-xl font-semibold text-white mb-3 text-balance">{title}</h3>

        <p className="text-white/70 text-pretty leading-relaxed">{description}</p>
      </div>
    </motion.div>
  )
}
