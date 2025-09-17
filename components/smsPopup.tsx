"use client";
import { useEffect, useState } from "react";
import { decide, loadRules } from "@/lib/rules-engine";
import { Dialog, DialogContent } from "./ui/dialog";

export default function SmsPopup() {
  const [result, setResult] = useState<any>(null);

  useEffect(() => {
    async function run() {
      const rules = await loadRules();
      const output = decide({
        text: "Your KYC is expired, click here",
        channel: "sms",
        lang: "en",
      }, rules);
      setResult(output);
    }
    run();
  }, []);

  return (
    <Dialog open={!!result}>
      <DialogContent>
        {result && (
          <div>
            <h2>Risk: {result.risk_level} ({Math.round(result.confidence*100)}%)</h2>
            <ul>
              {result.reasons.map((r: any) => (
                <li key={r.code}>{r.code} — {r.detail}</li>
              ))}
            </ul>
            <p>{result.notify_template}</p>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}
