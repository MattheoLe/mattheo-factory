import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { Logotype, SectionLabel } from "@/components/brand";
import { ThemeToggle } from "@/components/theme/ThemeToggle";
import { getFormation } from "@/lib/content";
import { RESOURCE_GROUPS } from "@/lib/resources.generated";
import { resourceSlugs } from "@/lib/resources";

type Params = PageProps<"/formations/[slug]/ressources">["params"];

export function generateStaticParams() {
  return resourceSlugs().map((slug) => ({ slug }));
}

export const metadata: Metadata = { title: "Ressources des cas", robots: { index: false } };

export default function ResourcesIndexPage({ params }: { params: Params }) {
  return (
    <Suspense fallback={<p className="p-8 text-text-muted">Chargement…</p>}>
      <ResourcesIndex params={params} />
    </Suspense>
  );
}

async function ResourcesIndex({ params }: { params: Params }) {
  const { slug } = await params;
  const formation = getFormation(slug);
  if (!formation || !resourceSlugs().includes(slug)) notFound();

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
          <SectionLabel>Ressources des cas</SectionLabel>
          <h1 className="type-display text-4xl">{formation.title}</h1>
          <p className="text-text-muted">
            Les données fournies pour chaque cas : à imprimer ou à télécharger (texte, tableur). Toutes les données sont fictives (commune de Valmont-sur-Aure).
          </p>
        </div>
        <ul className="grid gap-3">
          {RESOURCE_GROUPS.map((group) => (
            <li key={group.id}>
              <Link
                href={`/formations/${slug}/ressources/${group.id}`}
                className="grid gap-1 rounded-card border border-border bg-surface px-5 py-4 no-underline hover:border-primary"
              >
                <span className="type-subtitle text-lg">{group.title}</span>
                <span className="text-sm text-text-muted">
                  {group.files.length} document{group.files.length > 1 ? "s" : ""} :{" "}
                  {group.files.map((file) => file.title).join(" · ")}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </main>
    </div>
  );
}
