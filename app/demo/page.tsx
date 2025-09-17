import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Live Demo - AI Scam Shield",
  description:
    "Try AI Scam Shield's real-time scam detection technology. Test our advanced AI protection against fraud calls, SMS, and WhatsApp threats in a safe environment.",
  openGraph: {
    title: "Live Demo - AI Scam Shield",
    description: "Try AI Scam Shield's real-time scam detection technology in our interactive demo.",
    url: "https://scamshield.app/demo",
  },
  twitter: {
    title: "Live Demo - AI Scam Shield",
    description: "Try AI Scam Shield's real-time scam detection technology in our interactive demo.",
  },
  alternates: {
    canonical: "https://scamshield.app/demo",
  },
}

export default function DemoPage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-[#0B0F14] text-slate-200">
      <div className="text-center">
        <h1 className="text-3xl font-bold">Demo Coming Soon 🚧</h1>
        <p className="mt-2 text-slate-400">You'll be able to test real-time scam detection here.</p>
      </div>
    </main>
  )
}
