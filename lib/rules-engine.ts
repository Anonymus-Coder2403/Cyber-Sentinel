// lib/rules-engine.ts
// Lightweight “if–else via JSON” matcher for your Scam Shield demo.
// Works on both client (fetch /public/data/rules.json) and Node server (fs).

export type Channel = "call" | "sms" | "whatsapp";
export type Lang = "en" | "hi" | "hinglish" | string;

export type Rule = {
  id: string;
  priority: number; // higher first
  when: {
    channel?: Channel[];
    lang?: Lang[];
    contains?: string[]; // case-insensitive substrings
    regex?: string[];    // string patterns compiled to RegExp
  };
  then: {
    risk_level: "Low" | "Medium" | "High";
    confidence: number; // 0..1
    reasons: { code: string; detail: string }[];
    advice: string[];
    kb_refs?: string[];
    notify_template?: string;
  };
};

export type DecisionInput = {
  text: string;
  channel: Channel;
  lang?: Lang;
};

export type DecisionOutput =
  | (Rule["then"] & { matched_rule: string | null })
  | null;

/** Normalize text for case-insensitive, basic matching. */
function normalize(s: string): string {
  return s
    .toLowerCase()
    .normalize("NFKD")
    // remove diacritics
    .replace(/[\u0300-\u036f]/g, "");
}

function matchChannel(rule: Rule, channel: Channel): boolean {
  if (!rule.when.channel || rule.when.channel.length === 0) return true;
  return rule.when.channel.includes(channel);
}

function matchLang(rule: Rule, lang?: Lang): boolean {
  if (!rule.when.lang || rule.when.lang.length === 0) return true;
  if (!lang) return true; // if you’re not detecting language, don’t block matches
  const l = normalize(lang);
  return rule.when.lang.map(normalize).includes(l);
}

function matchContains(rule: Rule, text: string): boolean {
  if (!rule.when.contains || rule.when.contains.length === 0) return true;
  const t = normalize(text);
  return rule.when.contains.some((frag) => t.includes(normalize(frag)));
}

function matchRegex(rule: Rule, text: string): boolean {
  if (!rule.when.regex || rule.when.regex.length === 0) return true;
  const t = text; // keep original case for regex by using /i
  return rule.when.regex.some((pattern) => {
    try {
      const re = new RegExp(pattern, "i");
      return re.test(t);
    } catch {
      // bad pattern: skip
      return false;
    }
  });
}

/**
 * Decide using top-1 rule (highest priority wins).
 * Pass rules explicitly (preferred), or call loadRules() first.
 */
export function decide(input: DecisionInput, rules: Rule[]): DecisionOutput {
  if (!input?.text) return null;
  if (!Array.isArray(rules) || rules.length === 0) return null;

  // already saved sorted in JSON, but be safe:
  const sorted = [...rules].sort((a, b) => b.priority - a.priority);
  for (const rule of sorted) {
    if (
      matchChannel(rule, input.channel) &&
      matchLang(rule, input.lang) &&
      matchContains(rule, input.text) &&
      matchRegex(rule, input.text)
    ) {
      return { ...rule.then, matched_rule: rule.id };
    }
  }
  return null;
}

/** Load rules from /public/data/rules.json (client) or filesystem (server). */
export async function loadRules(): Promise<Rule[]> {
  // Client/browser path:
  if (typeof window !== "undefined") {
    const res = await fetch("/data/rules.json", { cache: "no-store" });
    if (!res.ok) throw new Error(`Failed to fetch rules.json (${res.status})`);
    const json = await res.json();
    return (json.rules || []) as Rule[];
  }

  // Node server path (Vercel Node runtime):
  try {
    // Avoid fs in edge runtimes
    // eslint-disable-next-line @typescript-eslint/no-var-requires
    const fs = require("fs");
    // eslint-disable-next-line @typescript-eslint/no-var-requires
    const path = require("path");
    const p = path.join(process.cwd(), "public", "data", "rules.json");
    const buf = fs.readFileSync(p, "utf-8");
    const json = JSON.parse(buf);
    return (json.rules || []) as Rule[];
  } catch {
    // Fallback to fetch even on server (works on dev)
    const res = await fetch("http://localhost:3000/data/rules.json").catch(() => null);
    if (res && res.ok) {
      const json = await res.json();
      return (json.rules || []) as Rule[];
    }
    return [];
  }
}
