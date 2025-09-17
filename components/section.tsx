"use client"

import type React from "react"

import { motion } from "framer-motion"

interface SectionProps {
  title: string
  subtitle?: string
  children: React.ReactNode
}

export default function Section({ title, subtitle, children }: SectionProps) {
  return (
    <section className="relative px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12 lg:mb-16"
        >
          <h2 className="text-3xl font-semibold tracking-tight text-white mb-4">{title}</h2>
          {subtitle && <p className="text-lg sm:text-xl text-white/70 text-pretty max-w-3xl mx-auto">{subtitle}</p>}
        </motion.div>

        {children}
      </div>
    </section>
  )
}
