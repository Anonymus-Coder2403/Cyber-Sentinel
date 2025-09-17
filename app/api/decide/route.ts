import { NextResponse } from "next/server";
import { decide, loadRules } from "@/lib/rules-engine";

export async function POST(req: Request) {
  const { text, channel = "call", lang = "en" } = await req.json();
  const rules = await loadRules();
  const result = decide({ text, channel, lang }, rules);
  return NextResponse.json({ result });
}
