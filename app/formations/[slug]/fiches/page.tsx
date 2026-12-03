import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { Logotype, SectionLabel } from "@/components/brand";
import { ThemeToggle } from "@/components/theme/ThemeToggle";
import { getFiches, getFormation, ficheFormationSlugs } from "@/lib/content";

type Params = PageProps<"/formations/[slug]/fiches">["params"];

export function generateStaticParams() {
  return ficheFormationSlugs().map((slug) => ({ slug }));
}

export const metadata: Metadata = { title: "Fiches de démo", robots: { index: false } };

export default function SheetsIndexPage({ params }: { params: Params }) {
  return (
    <Suspense fallback={<p className="p-8 text-text-muted">Chargement…</p>}>
      <SheetsIndex params={params} />
    </Suspense>
  );
}

async function SheetsIndex({ params }: { params: Params }) {
  const { slug } = await params;
  const formation = getFormation(slug);
  const fiches = getFiches(slug);
  if (!formation || fiches.length === 0) notFound();

  return (
    <div className="sheet-page">
      <header className="sheet-bar">
        <Link href="/" aria-label="Accueil" className="no-underline">
          <Logotype size="sm" className="text-xl" />
        </Link>
        <ThemeToggle compact />
      </header>
      <main className="mx-auto grid max-w-3xl gap-6 px-6 pb-24">
        <div className="grid gap-2">
          <SectionLabel>Fiches de démo</SectionLabel>
          <h1 className="type-display text-4xl">{formation.title}</h1>
          <p className="text-text-muted">
            Une fiche par démo : à projeter dans la session, à imprimer (version formateur ou participants) depuis chaque fiche.
          </p>
        </div>
        <ul className="grid gap-3">
          {fiches.map((fiche) => (
            <li key={fiche.id}>
              <Link
                href={`/formations/${slug}/fiches/${fiche.id}`}
                className="grid gap-1 rounded-card border border-border bg-surface px-5 py-4 no-underline hover:border-primary"
              >
                <span className="type-subtitle text-lg">{fiche.title}</span>
                <span className="text-sm text-text-muted">
                  {fiche.tool} · {fiche.duration} min — {fiche.objective}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </main>
    </div>
  );
}
