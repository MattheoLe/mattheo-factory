"use client";

import { Printer } from "lucide-react";
import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { useEffect, type ReactNode } from "react";

/** Version switch (trainer / participants) and print button. The version lives in the URL. */
export function SheetControls() {
  const pathname = usePathname();
  const version = useSearchParams().get("version") === "eleve" ? "eleve" : "formateur";
  return (
    <div className="sheet-actions">
      <Link href={pathname} className="sheet-button" aria-current={version === "formateur"}>
        Version formateur
      </Link>
      <Link href={`${pathname}?version=eleve`} className="sheet-button" aria-current={version === "eleve"}>
        Version participants
      </Link>
      <button type="button" className="sheet-button" onClick={() => window.print()}>
        <Printer size={16} aria-hidden="true" /> Imprimer
      </button>
    </div>
  );
}

/** Wraps a sheet and applies the chosen version (CSS hides the trainer part for participants). */
export function SheetFrame({ children }: { children: ReactNode }) {
  const version = useSearchParams().get("version") === "eleve" ? "eleve" : "formateur";
  useEffect(() => {
    document.title = document.title.replace(/ · (formateur|participants)$/, "") + (version === "eleve" ? " · participants" : " · formateur");
  }, [version]);
  return (
    <article className="sheet" data-version={version}>
      {children}
    </article>
  );
}
