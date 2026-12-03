import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { Logotype } from "@/components/brand";
import { MDXContent } from "@/components/mdx/MDXContent";
import { ThemeToggle } from "@/components/theme/ThemeToggle";
import { fichesParams, getFiche, getFormation } from "@/lib/content";
import { SheetControls, SheetFrame } from "../SheetControls";

type Params = PageProps<"/formations/[slug]/fiches/[fiche]">["params"];

export function generateStaticParams() {
  return fichesParams();
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { slug, fiche: id } = await params;
  const fiche = getFiche(slug, id);
  return { title: fiche ? `Fiche · ${fiche.title}` : "Fiche", robots: { index: false } };
}

export default function SheetPage({ params }: { params: Params }) {
  return (
    <Suspense fallback={<p className="p-8 text-text-muted">Chargement de la fiche…</p>}>
      <Sheet params={params} />
    </Suspense>
  );
}

async function Sheet({ params }: { params: Params }) {
  const { slug, fiche: id } = await params;
  const formation = getFormation(slug);
  const fiche = getFiche(slug, id);
  if (!formation || !fiche) notFound();

  return (
    <div className="sheet-page">
      <header className="sheet-bar">
        <div className="flex items-center gap-4">
          <Link href="/" aria-label="Accueil" className="no-underline">
            <Logotype size="sm" className="text-xl" />
          </Link>
          <Link href={`/formations/${slug}/fiches`} className="sheet-button">
            Toutes les fiches
          </Link>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <Suspense>
            <SheetControls />
          </Suspense>
          <ThemeToggle compact />
        </div>
      </header>

      <Suspense>
        <SheetFrame>
          <header className="grid gap-2">
            <p className="sheet-eyebrow">
              {formation.title} · {fiche.tool} · {fiche.duration} min
            </p>
            <h1>{fiche.title}</h1>
            <p>{fiche.objective}</p>
          </header>

          <section className="sheet-section">
            <h2>Étapes</h2>
            <ol className="sheet-steps">
              {fiche.steps.map((step) => (
                <li key={step}>{step}</li>
              ))}
            </ol>
          </section>

          <section className="sheet-section">
            <h2>{fiche.prompts.length > 1 ? "Les consignes" : "La consigne"}</h2>
            {fiche.prompts.map((prompt) => (
              <div key={prompt.label} className="grid gap-1">
                <p className="sheet-eyebrow">{prompt.label}</p>
                <p className="sheet-prompt">{prompt.text}</p>
              </div>
            ))}
          </section>

          <section className="sheet-section">
            <h2>Question à la salle</h2>
            <p>{fiche.question}</p>
          </section>

          <section className="sheet-section sheet-trainer">
            <h2>Réservé au formateur</h2>
            <div className="grid gap-1">
              <p className="sheet-eyebrow">Ce qu&apos;on observe</p>
              <ul className="sheet-list">
                {fiche.observe.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
            <div className="grid gap-1">
              <p className="sheet-eyebrow">Plan B</p>
              <p>{fiche.planB}</p>
            </div>
            {fiche.video && <p className="sheet-note">Vidéo préenregistrée : {fiche.video}</p>}
          </section>

          {fiche.body && (
            <section className="sheet-section sheet-data">
              <p className="sheet-eyebrow">Données fictives — aucune donnée réelle d&apos;habitant</p>
              <MDXContent code={fiche.body} />
            </section>
          )}
        </SheetFrame>
      </Suspense>
    </div>
  );
}
