"use client";

import { Check, Copy } from "lucide-react";
import { useState } from "react";

/** Copies a prompt to the clipboard, with a short confirmation. */
export function CopyButton({ text }: { text: string }) {
  const [copied, setCopied] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard blocked (old browser, insecure context): the text stays selectable.
    }
  }

  return (
    <button
      type="button"
      onClick={copy}
      className="inline-flex items-center gap-2 rounded-pill border border-border bg-surface px-4 py-2 text-sm font-semibold hover:border-primary"
    >
      {copied ? <Check aria-hidden="true" size={16} /> : <Copy aria-hidden="true" size={16} />}
      {copied ? "Copié" : "Copier la demande"}
    </button>
  );
}
