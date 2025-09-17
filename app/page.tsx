"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";

import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Shield, AlertTriangle, MessageCircle, Github } from "lucide-react";

import HeroArt from "@/components/hero-art";
import FeatureCard from "@/components/feature-card";
import KpiRing from "@/components/kpi-ring";
import Section from "@/components/section";
import { motionPresets, viewportSettings } from "@/lib/motion";

type Decision = {
  risk_level: "Low" | "Medium" | "High";
  confidence: number;
  reasons: { code: string; detail: string }[];
  advice?: string[];
  kb_refs?: string[];
  notify_template?: string;
  matched_rule?: string | null;
} | null;

const features = [
  { icon: Shield, title: "Real-time Voice & Text Protection", description: "Detects scams in calls, SMS, WhatsApp instantly." },
  { icon: AlertTriangle, title: "Explainable Alerts", description: "Risk level, confidence, and reason codes." },
  { icon: MessageCircle, title: "One-Tap Safe Actions", description: "Safe replies, helplines, evidence logging." },
];

const workflowSteps = ["Capture", "AI Analysis", "KB Cross-Check (CERT-In/RBI)", "User Alert", "Safe Responses"];

const kpis = [
  { value: "≤1.5s", label: "Alert Speed Target", percentage: 85 },
  { value: "3", label: "Channels Secured", description: "Calls, SMS, WhatsApp", percentage: 100 },
  { value: "50+", label: "Advisory Patterns Mapped", percentage: 75 },
];

export default function HomePage() {
  // --- Detection form state ---
  const [text, setText] = useState("Your KYC is expired. Click this link to update now.");
  const [channel, setChannel] = useState<"call" | "sms" | "whatsapp">("sms");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<Decision>(null);
  const [open, setOpen] = useState(false);

  async function onCheck() {
    setLoading(true);
    try {
      const res = await fetch("/api/decide", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text, channel, lang: "en" }),
      });
      const data = await res.json();
      setResult(data?.result || null);
      setOpen(true);
    } catch (e) {
      console.error(e);
      setResult(null);
      setOpen(true);
    } finally {
      setLoading(false);
    }
  }

  const riskColor =
    result?.risk_level === "High"
      ? "bg-rose-500/15 text-rose-300 border-rose-400/30"
      : result?.risk_level === "Medium"
      ? "bg-amber-500/15 text-amber-300 border-amber-400/30"
      : "bg-emerald-500/15 text-emerald-300 border-emerald-400/30";

  return (
    <div className="min-h-screen bg-[#0B0F14] text-white overflow-x-hidden">
      {/* Background Grid */}
      <div className="fixed inset-0 bg-grid opacity-30 pointer-events-none" />

      {/* Header */}
      <header className="relative z-10 px-4 sm:px-6 lg:px-8 py-6">
        <nav className="flex items-center justify-between max-w-7xl mx-auto" role="navigation" aria-label="Main navigation">
          <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6 }}>
            <h1 className="text-2xl font-bold text-glow-cyan">ScamShield</h1>
          </motion.div>

          <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6, delay: 0.1 }}>
            <Button
              variant="outline"
              asChild
              className="border-white/20 text-white hover:bg-white/10 hover:border-white/40 focus-visible:ring-2 focus-visible:ring-[#00E5FF] transition-all duration-300 bg-transparent"
            >
              <Link
                href="https://github.com/Anonymus-Coder2403/CyberSentinel-1w"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2"
              >
                <Github className="w-4 h-4" aria-hidden="true" />
                <span>GitHub</span>
              </Link>
            </Button>
          </motion.div>
        </nav>
      </header>

      <main>
        {/* Hero Section */}
        <motion.section
          className="relative px-4 sm:px-6 lg:px-8 min-h-[calc(100vh-120px)] flex items-center"
          initial="hidden"
          animate="visible"
          variants={motionPresets.sectionReveal}
        >
          <div className="max-w-7xl mx-auto w-full">
            <div className="grid lg:grid-cols-2 gap-16 lg:gap-20 justify-center items-center min-h-[60vh]">
              <motion.div variants={motionPresets.staggerContainer} className="text-center flex flex-col justify-center items-center">
                <motion.h1
                  variants={motionPresets.fadeUp}
                  className="text-4xl sm:text-5xl lg:text-6xl font-bold text-balance text-glow-cyan max-w-xl mx-auto mb-6 mt-4 px-0 py-0 text-center"
                >
                  AI Scam Shield
                </motion.h1>

                <motion.p
                  variants={motionPresets.fadeUp}
                  className="text-lg sm:text-xl text-white/80 text-pretty mb-8 max-w-xl mx-auto text-center"
                >
                  Real-time RAG-powered LLM protection against fraud, threat, and scam calls.
                </motion.p>

                {/* CTA buttons */}
                <motion.div variants={motionPresets.fadeUp} className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                  <Button
                    size="lg"
                    asChild
                    className="bg-[#00E5FF] text-[#0B0F14] hover:bg-[#00E5FF]/90 glow-cyan font-semibold px-8 py-3 w-full sm:w-auto focus-visible:ring-2 focus-visible:ring-[#00E5FF] transition-all duration-300"
                  >
                    <Link href="/demo">Try Demo</Link>
                  </Button>

                  <Button
                    variant="outline"
                    size="lg"
                    asChild
                    className="border-white/20 text-white hover:bg-white/10 hover:border-white/40 px-8 py-3 w-full sm:w-auto focus-visible:ring-2 focus-visible:ring-[#00E5FF] transition-all duration-300 bg-transparent"
                  >
                    <Link href="https://github.com/Anonymus-Coder2403/CyberSentinel-1w" target="_blank" rel="noopener noreferrer">
                      View GitHub
                    </Link>
                  </Button>
                </motion.div>

                {/* === New: Quick Checker box === */}
                <motion.div
                  variants={motionPresets.fadeUp}
                  className="mt-8 w-full max-w-xl rounded-2xl border border-white/10 bg-white/5 p-4 text-left"
                >
                  <label className="block text-sm text-white/70 mb-2">Paste a suspicious message or call transcript</label>
                  <textarea
                    className="w-full rounded-md bg-black/30 p-3 text-sm outline-none border border-white/10 focus:border-[#00E5FF]/50"
                    rows={4}
                    value={text}
                    onChange={(e) => setText(e.target.value)}
                    placeholder="e.g., Your account will be blocked. Share OTP now to continue."
                  />
                  <div className="mt-3 flex flex-wrap items-center gap-2">
                    <ChannelChip value="call" active={channel === "call"} onClick={() => setChannel("call")} />
                    <ChannelChip value="sms" active={channel === "sms"} onClick={() => setChannel("sms")} />
                    <ChannelChip value="whatsapp" active={channel === "whatsapp"} onClick={() => setChannel("whatsapp")} />
                    <div className="grow" />
                    <Button onClick={onCheck} disabled={loading} className="glow-cyan">
                      {loading ? "Checking..." : "Check"}
                    </Button>
                  </div>

                  {/* Inline compact result pill */}
                  {result && (
                    <div className={`mt-3 inline-flex items-center gap-3 rounded-full border px-3 py-1 text-sm ${riskColor}`}>
                      <strong>Risk:</strong> {result.risk_level} • {Math.round(result.confidence * 100)}%
                      {result.matched_rule && <span className="opacity-70">({result.matched_rule})</span>}
                    </div>
                  )}
                </motion.div>
              </motion.div>

              <motion.div variants={motionPresets.scaleIn} transition={{ delay: 0.3 }} className="flex justify-center lg:justify-center">
                <div className="relative">
                  <div className="absolute inset-0 bg-gradient-to-r from-[#00E5FF]/20 to-[#7C4DFF]/20 rounded-full blur-3xl" />
                  <HeroArt />
                </div>
              </motion.div>
            </div>
          </div>
        </motion.section>

        {/* Features Section */}
        <motion.section initial="hidden" whileInView="visible" viewport={viewportSettings} variants={motionPresets.sectionReveal}>
          <Section title="Advanced Protection Features" subtitle="Comprehensive security across all communication channels">
            <motion.div variants={motionPresets.staggerContainer} className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
              {features.map((feature, index) => (
                <motion.div key={index} variants={motionPresets.fadeUp}>
                  <FeatureCard {...feature} />
                </motion.div>
              ))}
            </motion.div>
          </Section>
        </motion.section>

        {/* How It Works Section */}
        <motion.section initial="hidden" whileInView="visible" viewport={viewportSettings} variants={motionPresets.sectionReveal}>
          <Section title="How It Works" subtitle="5-step intelligent protection process">
            <motion.div variants={motionPresets.staggerContainer} className="space-y-6">
              {/* Desktop timeline */}
              <div className="hidden lg:flex items-center justify-between relative">
                <div className="absolute top-1/2 left-0 right-0 h-0.5 bg-gradient-to-r from-[#00E5FF] to-[#7C4DFF] -translate-y-1/2" />
                {workflowSteps.map((step, index) => (
                  <motion.div
                    key={index}
                    variants={motionPresets.fadeUp}
                    className="relative bg-[#0B0F14] px-4 py-2 rounded-2xl border border-white/10 backdrop-blur-sm glow-cyan"
                  >
                    <div className="absolute -top-2 left-1/2 w-4 h-4 bg-[#00E5FF] rounded-full -translate-x-1/2 glow-cyan" />
                    <span className="text-sm font-medium text-white">{step}</span>
                  </motion.div>
                ))}
              </div>

              {/* Mobile list */}
              <div className="lg:hidden space-y-4">
                {workflowSteps.map((step, index) => (
                  <motion.div
                    key={index}
                    variants={motionPresets.fadeUp}
                    className="flex items-center gap-4 p-4 rounded-2xl border border-white/10 backdrop-blur-sm bg-white/5 hover:bg-white/10 transition-colors duration-300"
                  >
                    <div className="w-8 h-8 bg-[#00E5FF] rounded-full flex items-center justify-center text-[#0B0F14] font-bold text-sm glow-cyan">
                      {index + 1}
                    </div>
                    <span className="font-medium text-white">{step}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </Section>
        </motion.section>

        {/* KPIs Section */}
        <motion.section initial="hidden" whileInView="visible" viewport={viewportSettings} variants={motionPresets.sectionReveal}>
          <Section title="Performance Metrics" subtitle="Real-time protection statistics">
            <motion.div variants={motionPresets.staggerContainer} className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
              {kpis.map((kpi, index) => (
                <motion.div key={index} variants={motionPresets.fadeUp}>
                  <KpiRing {...kpi} />
                </motion.div>
              ))}
            </motion.div>
          </Section>
        </motion.section>

        {/* Final CTA Section */}
        <motion.section
          className="relative px-4 sm:px-6 lg:px-8 py-16 sm:py-24"
          initial="hidden"
          whileInView="visible"
          viewport={viewportSettings}
          variants={motionPresets.sectionReveal}
        >
          <div className="max-w-4xl mx-auto text-center">
            <motion.div variants={motionPresets.staggerContainer} className="space-y-8">
              <motion.h2 variants={motionPresets.fadeUp} className="text-3xl sm:text-4xl lg:text-5xl font-bold text-balance text-glow-cyan">
                Pause, Verify, Act — Stay Scam Free.
              </motion.h2>

              <motion.div variants={motionPresets.fadeUp}>
                <Button
                  size="lg"
                  asChild
                  className="bg-[#00E5FF] text-[#0B0F14] hover:bg-[#00E5FF]/90 glow-cyan font-semibold px-12 py-4 text-lg w-full sm:w-auto focus-visible:ring-2 focus-visible:ring-[#00E5FF] transition-all duration-300"
                >
                  <Link href="/demo">Try ScamShield Demo</Link>
                </Button>
              </motion.div>
            </motion.div>
          </div>
        </motion.section>
      </main>

      {/* Modal alert with decision details */}
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="sm:max-w-md border-white/10 bg-[#0B0F14]/95 text-slate-200">
          <DialogHeader>
            <DialogTitle className="text-white">Decision</DialogTitle>
            <DialogDescription className="text-slate-400">
              {result ? "Based on your input, here’s the assessment:" : "No decision available."}
            </DialogDescription>
          </DialogHeader>

          {result ? (
            <div className="space-y-3">
              <div className={`inline-flex items-center gap-3 rounded-full border px-3 py-1 text-sm ${riskColor}`}>
                <strong>Risk:</strong> {result.risk_level} • {Math.round(result.confidence * 100)}%
                {result.matched_rule && <span className="opacity-70">({result.matched_rule})</span>}
              </div>

              <div className="rounded-xl border border-white/10 bg-white/5 p-3 text-sm">
                <div className="mb-1 font-medium text-slate-200">Reasons</div>
                <ul className="list-disc pl-5 text-slate-300">
                  {result.reasons.map((r) => (
                    <li key={r.code}>
                      <span className="font-semibold text-slate-200">{r.code}</span> — {r.detail}
                    </li>
                  ))}
                </ul>
              </div>

              {result.advice?.length ? (
                <div className="rounded-xl border border-white/10 bg-white/5 p-3 text-sm">
                  <div className="mb-1 font-medium text-slate-200">Advice</div>
                  <ul className="list-disc pl-5 text-slate-300">
                    {result.advice.map((a, i) => (
                      <li key={i}>{a}</li>
                    ))}
                  </ul>
                </div>
              ) : null}

              {result.notify_template && (
                <div className="rounded-xl border border-white/10 bg-white/5 p-3 text-sm">
                  <div className="mb-1 font-medium text-slate-200">Alert</div>
                  <p className="text-slate-300">{result.notify_template}</p>
                </div>
              )}
            </div>
          ) : (
            <p className="text-sm text-slate-300">Could not compute a decision.</p>
          )}
        </DialogContent>
      </Dialog>

      {/* Footer */}
      <footer className="relative px-4 sm:px-6 lg:px-8 py-12 border-t border-white/10" role="contentinfo">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col sm:flex-row justify-between items-center gap-6">
            <div className="text-2xl font-bold text-glow-cyan">ScamShield</div>

            <nav className="flex flex-wrap justify-center gap-6" role="navigation" aria-label="Footer navigation">
              <Link
                href="https://github.com/Anonymus-Coder2403/CyberSentinel-1w"
                target="_blank"
                rel="noopener noreferrer"
                className="text-white/70 hover:text-white transition-colors duration-300 focus-visible:ring-2 focus-visible:ring-[#00E5FF] rounded px-2 py-1"
              >
                GitHub
              </Link>
              <Link
                href="/docs"
                className="text-white/70 hover:text-white transition-colors duration-300 focus-visible:ring-2 focus-visible:ring-[#00E5FF] rounded px-2 py-1"
              >
                Docs
              </Link>
              <Link
                href="/contact"
                className="text-white/70 hover:text-white transition-colors duration-300 focus-visible:ring-2 focus-visible:ring-[#00E5FF] rounded px-2 py-1"
              >
                Contact
              </Link>
            </nav>
          </div>

          <div className="mt-8 pt-8 border-t border-white/10 text-center text-white/60">
            <p>© 2025 Team Jugaar_Dev. Built with ❤️ at HackShastra.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

/* Small chip for channel selection */
function ChannelChip({
  value,
  active,
  onClick,
}: {
  value: "call" | "sms" | "whatsapp";
  active: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`rounded-full border px-3 py-1 text-xs uppercase tracking-wide ${
        active
          ? "border-[#00E5FF]/60 bg-[#00E5FF]/15 text-[#7CE9F7]"
          : "border-white/15 bg-white/5 text-white/70 hover:bg-white/10"
      }`}
    >
      {value}
    </button>
  );
}
