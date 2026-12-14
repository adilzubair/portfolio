"use client";

import { useEffect, useRef, useState } from "react";
import { Check, Copy, Link2 } from "lucide-react";

export function CopyButton({ email }: { email?: string }) {
  const [feedback, setFeedback] = useState("");
  const reset = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  useEffect(() => () => clearTimeout(reset.current), []);

  async function copy() {
    clearTimeout(reset.current);
    try {
      await navigator.clipboard.writeText(email ?? window.location.href);
      setFeedback("Copied");
    } catch {
      setFeedback(email ? "Select the address to copy it." : "Copy the link from your address bar.");
    }
    reset.current = setTimeout(() => setFeedback(""), 2500);
  }

  const Icon = email ? Copy : Link2;
  const label = email ? "Copy email address" : "Copy project link";
  return (
    <div className="relative inline-flex">
      <button type="button" onClick={copy} className="icon-button" title={label} aria-label={label}>
        {feedback === "Copied" ? <Check className="text-accent" /> : <Icon />}
      </button>
      <span
        role="status"
        className={`absolute right-0 ${email ? "bottom-full" : "top-full"} w-max max-w-52 rounded-md bg-fg px-3 py-1.5 text-xs text-bg empty:hidden`}
      >
        {feedback}
      </span>
    </div>
  );
}
