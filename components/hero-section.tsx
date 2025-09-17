"use client"

import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { ExternalLink } from "lucide-react"

const fadeUp = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, ease: "easeOut" },
}

const staggerContainer = {
  animate: {
    transition: {
      staggerChildren: 0.2,
    },
  },
}

export function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-background">
      {/* Grid overlay */}
      <div className="absolute inset-0 bg-grid opacity-20" />

      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-background/50 to-background" />

      {/* Content */}
      <motion.div
        className="relative z-10 container mx-auto px-4 py-20 text-center"
        variants={staggerContainer}
        initial="initial"
        animate="animate"
      >
        <motion.h1
          className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6 max-w-3xl mx-auto text-balance"
          variants={fadeUp}
        >
          AI Scam Shield for <span className="text-cyan-400 glow-cyan">Calls</span>,{" "}
          <span className="text-cyan-400 glow-cyan">SMS</span> &{" "}
          <span className="text-cyan-400 glow-cyan">WhatsApp</span>
        </motion.h1>

        <motion.p
          className="text-lg md:text-xl text-muted-foreground mb-8 max-w-2xl mx-auto text-balance leading-relaxed"
          variants={fadeUp}
        >
          Real-time RAG-powered LLM protection against fraud, threat, and scam calls.
        </motion.p>

        <motion.div className="flex flex-col sm:flex-row gap-4 justify-center items-center" variants={fadeUp}>
          <Button
            size="lg"
            className="bg-cyan-500 hover:bg-cyan-600 text-black font-semibold px-8 py-3 rounded-lg transition-all duration-300 hover:shadow-lg hover:shadow-cyan-500/25"
            asChild
          >
            <a href="/demo">Try Demo</a>
          </Button>

          <Button
            variant="outline"
            size="lg"
            className="border-cyan-500/30 text-cyan-400 hover:bg-cyan-500/10 hover:border-cyan-500/50 px-8 py-3 rounded-lg transition-all duration-300 bg-transparent"
            asChild
          >
            <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2">
              GitHub
              <ExternalLink className="w-4 h-4" />
            </a>
          </Button>
        </motion.div>
      </motion.div>
    </section>
  )
}
