import type { Metadata } from "next";
import { Suspense } from "react";
import { PlayClient } from "./PlayClient";

export const metadata: Metadata = {
  title: "Répondre",
  description: "Répondez aux questions de la formation depuis votre téléphone.",
  robots: { index: false },
};

/** Phone page opened by the QR code shown on the slides (ADR-016). */
export default function PlayPage() {
  return (
    <Suspense fallback={<p className="p-6 text-text-muted">Chargement…</p>}>
      <PlayClient />
    </Suspense>
  );
}
