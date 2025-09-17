"use client"

import { motion } from "framer-motion"
import { theme } from "@/lib/theme"
import { motionPresets } from "@/lib/motion"

export default function HeroArt() {
  return (
    <motion.div {...motionPresets.floatSlow} className="w-80 h-80 sm:w-96 sm:h-96">
      <svg
        viewBox="0 0 400 400"
        className="w-full h-full"
        role="img"
        aria-label="Phone with shield protection illustration"
      >
        {/* Phone Body */}
        <motion.rect
          x="120"
          y="80"
          width="160"
          height="280"
          rx="24"
          fill="url(#phoneGradient)"
          stroke={theme.colors.cyan[50]}
          strokeWidth="2"
          variants={motionPresets.scaleIn}
          initial="hidden"
          animate="visible"
          transition={{ delay: 0.2 }}
        />

        {/* Phone Screen */}
        <motion.rect
          x="130"
          y="100"
          width="140"
          height="240"
          rx="16"
          fill={theme.colors.background.dark}
          stroke={theme.colors.cyan[30]}
          strokeWidth="1"
          variants={motionPresets.fadeIn}
          initial="hidden"
          animate="visible"
          transition={{ delay: 0.4 }}
        />

        {/* Screen Content Lines */}
        <motion.rect
          x="140"
          y="120"
          width="80"
          height="4"
          rx="2"
          fill={theme.colors.cyan[60]}
          initial={{ width: 0 }}
          animate={{ width: 80 }}
          transition={{ duration: 0.8, delay: 0.6 }}
        />
        <motion.rect
          x="140"
          y="135"
          width="120"
          height="4"
          rx="2"
          fill={theme.colors.white[40]}
          initial={{ width: 0 }}
          animate={{ width: 120 }}
          transition={{ duration: 0.8, delay: 0.7 }}
        />
        <motion.rect
          x="140"
          y="150"
          width="100"
          height="4"
          rx="2"
          fill={theme.colors.white[40]}
          initial={{ width: 0 }}
          animate={{ width: 100 }}
          transition={{ duration: 0.8, delay: 0.8 }}
        />

        {/* Shield */}
        <motion.path
          d="M200 40 L180 50 L180 80 Q180 100 200 110 Q220 100 220 80 L220 50 Z"
          fill="url(#shieldGradient)"
          stroke={theme.colors.cyan[80]}
          strokeWidth="2"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
        />

        {/* Shield Check Mark */}
        <motion.path
          d="M190 75 L197 82 L210 65"
          stroke={theme.colors.background.dark}
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 0.6, delay: 1 }}
        />

        {/* Protective Waves */}
        {[1, 2, 3].map((i) => (
          <motion.circle
            key={i}
            cx="200"
            cy="200"
            r={60 + i * 30}
            fill="none"
            stroke={theme.colors.cyan[20]}
            strokeWidth="2"
            initial={{ scale: 0, opacity: 0 }}
            animate={{
              scale: [0, 1.2, 1],
              opacity: [0, 0.6, 0.2],
            }}
            transition={{
              duration: 2,
              delay: 0.8 + i * 0.3,
              repeat: Number.POSITIVE_INFINITY,
              repeatDelay: 2,
            }}
          />
        ))}

        {/* Floating Particles */}
        {[...Array(6)].map((_, i) => (
          <motion.circle
            key={i}
            cx={150 + (i % 3) * 50}
            cy={180 + Math.floor(i / 3) * 40}
            r="2"
            fill={theme.colors.purple[60]}
            initial={{ opacity: 0 }}
            animate={{
              opacity: [0, 1, 0],
              y: [0, -20, 0],
            }}
            transition={{
              duration: 3,
              delay: i * 0.5,
              repeat: Number.POSITIVE_INFINITY,
              ease: "easeInOut",
            }}
          />
        ))}

        {/* Gradients */}
        <defs>
          <linearGradient id="phoneGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor={theme.colors.white[10]} />
            <stop offset="100%" stopColor={theme.colors.white[5]} />
          </linearGradient>

          <linearGradient id="shieldGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor={theme.colors.primary.cyan} />
            <stop offset="100%" stopColor={theme.colors.primary.purple} />
          </linearGradient>
        </defs>
      </svg>
    </motion.div>
  )
}
