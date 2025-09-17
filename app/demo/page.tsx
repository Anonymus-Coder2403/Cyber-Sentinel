"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";

import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";

import { motionPresets } from "@/lib/motion";

type Decision = {
  risk_level: "Low" | "Medium" | "High";
  confidence: number;
  reasons: { code: string; detail: string }[];
  advice?: string[];
  kb_refs?: string[];
  notify_template?: string;
  matched_rule?: string | null;
} | null;

export default function DemoPage() {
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
    <div className="min-h-screen bg-[#0B0F14] text-white">
      <div className="fixed inset-0 bg-grid opacity-30 pointer-events-none" />

      <main className="relative px-4 sm:px-6 lg:px-8 py-16">
        <div className="max-w-3xl mx-auto">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={motionPresets.sectionReveal}
            className="space-y-6"
          >
            <motion.h1
              variants={motionPresets.fadeUp}
              className="text-3xl sm:text-4xl font-bold text-glow-cyan"
            >
              ScamShield — Live Demo
            </motion.h1>

            <motion.p variants={motionPresets.fadeUp} className="text-white/80">
              Paste a suspicious message or call transcript. Select the channel and click <b>Check</b>.
            </motion.p>

            <motion.div
              variants={motionPresets.fadeUp}
              className="rounded-2xl border border-white/10 bg-white/5 p-4"
            >
              <label className="block text-sm text-white/70 mb-2">
                Message / Transcript
              </label>
              <textarea
                className="w-full rounded-md bg-black/30 p-3 text-sm outline-none border border-white/10 focus:border-[#00E5FF]/50"
                rows={5}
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

              {result && (
                <div className={`mt-3 inline-flex items-center gap-3 rounded-full border px-3 py-1 text-sm ${riskColor}`}>
                  <strong>Risk:</strong> {result.risk_level} • {Math.round(result.confidence * 100)}%
                  {result.matched_rule && <span className="opacity-70">({result.matched_rule})</span>}
                </div>
              )}
            </motion.div>

            <motion.div variants={motionPresets.fadeUp} className="pt-2">
              <Link href="/" className="text-white/70 hover:text-white underline underline-offset-4">
                ← Back to Home
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </main>

      {/* Modal with details */}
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
    </div>
  );
}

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
