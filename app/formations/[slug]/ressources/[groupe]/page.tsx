import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { Download, Printer } from "lucide-react";
import { Logotype } from "@/components/brand";
import { ThemeToggle } from "@/components/theme/ThemeToggle";
import { getFormation } from "@/lib/content";
import { RESOURCE_GROUPS } from "@/lib/resources.generated";
import { downloadHref, getResourceGroup, resourceSlugs, resourcesBase } from "@/lib/resources";
import { PrintButton } from "../PrintButton";

type Params = PageProps<"/formations/[slug]/ressources/[groupe]">["params"];

export function generateStaticParams() {
  return resourceSlugs().flatMap((slug) => RESOURCE_GROUPS.map((group) => ({ slug, groupe: group.id })));
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { groupe } = await params;
  const group = getResourceGroup(groupe);
  return { title: group ? `Ressources · ${group.title}` : "Ressources", robots: { index: false } };
}

export default function ResourcePage({ params }: { params: Params }) {
  return (
    <Suspense fallback={<p className="p-8 text-text-muted">Chargement…</p>}>
      <Resource params={params} />
    </Suspense>
  );
}

async function Resource({ params }: { params: Params }) {
  const { slug, groupe } = await params;
  const formation = getFormation(slug);
  const group = getResourceGroup(groupe);
  if (!formation || !group || !resourceSlugs().includes(slug)) notFound();

  return (
    <div className="sheet-page">
      <header className="sheet-bar">
        <div className="flex items-center gap-4">
          <Link href="/" aria-label="Accueil" className="no-underline">
            <Logotype size="sm" className="text-xl" />
          </Link>
          <Link href={resourcesBase(slug)} className="sheet-button">
            Toutes les ressources
          </Link>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <PrintButton />
          <ThemeToggle compact />
        </div>
      </header>

      <div className="sheet res">
        <header className="grid gap-2">
          <p className="sheet-eyebrow">{formation.title} · Données fictives</p>
          <h1>{group.title}</h1>
        </header>

        {group.files.map((file) => (
          <section key={file.name} className="sheet-section res-file">
            <div className="res-head">
              <h2>{file.title}</h2>
              <div className="res-downloads">
                {file.downloads.map((d) => (
                  <a key={d.file} href={downloadHref(slug, group.id, d.file)} download className="sheet-button">
                    <Download size={16} aria-hidden="true" /> {d.label}
                  </a>
                ))}
              </div>
            </div>
            {file.parts.map((part, i) =>
              part.type === "text" ? (
                <p key={i} className="res-text">
                  {part.text}
                </p>
              ) : (
                <div key={i} className="res-table-wrap">
                  <table className="res-table">
                    <thead>
                      <tr>
                        {part.head.map((h, c) => (
                          <th key={c}>{h}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {part.rows.map((row, r) => (
                        <tr key={r}>
                          {row.map((cell, c) => (
                            <td key={c}>{cell}</td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ),
            )}
          </section>
        ))}
        <p className="sheet-note">
          <Printer size={12} aria-hidden="true" className="inline" /> Données entièrement fictives : aucune personne ni aucun document réel.
        </p>
      </div>
    </div>
  );
}
