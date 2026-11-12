import type { Metadata } from "next";
import Link from "next/link";
import { Halo, Logotype, SectionLabel, SignalDot } from "@/components/brand";
import { ThemeToggle } from "@/components/theme/ThemeToggle";
import guide from "@/content/guides/ia-au-quotidien.json";
import { CopyButton } from "./CopyButton";

export const metadata: Metadata = {
  title: guide.title,
  description: guide.intro,
};

const toolUrl = new Map(guide.tools.map((tool) => [tool.name, tool.url]));
toolUrl.set("Google Lens", "https://lens.google");
toolUrl.set("Suno", "https://suno.com");

/** Public, printable guide handed out by QR code at the end of the course (V2, séquence 04). */
export default function GuidePage() {
  return (
    <div className="relative min-h-dvh overflow-hidden">
      <Halo className="-right-40 -top-56 size-[36rem]" />
      <header className="relative mx-auto flex max-w-4xl items-center justify-between px-4 py-6 sm:px-6">
        <Link href="/" className="rounded-md no-underline" aria-label="Accueil">
          <Logotype size="sm" className="text-xl" />
        </Link>
        <ThemeToggle compact />
      </header>

      <main className="relative mx-auto max-w-4xl px-4 pb-24 sm:px-6">
        <SectionLabel className="mb-4">Guide pratique</SectionLabel>
        <h1 className="type-display text-4xl sm:text-5xl">{guide.title}</h1>
        <p className="mt-6 max-w-2xl text-lg text-text-muted">{guide.intro}</p>

        <section aria-labelledby="reflexes" className="mt-10">
          <h2 id="reflexes" className="type-eyebrow mb-4 text-text-muted">
            Trois réflexes, toujours
          </h2>
          <ol className="grid gap-4 sm:grid-cols-3">
            {guide.reflexes.map((reflex, index) => (
              <li key={reflex.title} className="rounded-card border border-border bg-surface p-5">
                <p className="flex items-center gap-2 font-semibold">
                  {index === guide.reflexes.length - 1 && <SignalDot size="sm" />}
                  {index + 1}. {reflex.title}
                </p>
                <p className="mt-2 text-text-muted">{reflex.text}</p>
              </li>
            ))}
          </ol>
        </section>

        <nav aria-label="Les situations" className="mt-10">
          <h2 className="type-eyebrow mb-4 text-text-muted">Les 12 situations</h2>
          <ul className="flex flex-wrap gap-2">
            {guide.cases.map((item) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  className="inline-block rounded-pill border border-border bg-surface px-4 py-2 text-sm font-medium no-underline hover:border-primary"
                >
                  {item.title}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="mt-12 grid gap-8">
          {guide.cases.map((item, index) => (
            <article
              key={item.id}
              id={item.id}
              className="scroll-mt-6 rounded-card border border-border bg-surface p-5 sm:p-8"
            >
              <p className="type-eyebrow text-text-muted">
                {String(index + 1).padStart(2, "0")} · {item.theme}
              </p>
              <h2 className="type-display mt-2 text-2xl sm:text-3xl">{item.title}</h2>
              <p className="mt-3 text-text-muted">{item.situation}</p>

              <h3 className="mt-6 font-semibold">Pas à pas</h3>
              <ol className="mt-2 list-decimal space-y-1 pl-6">
                {item.steps.map((step) => (
                  <li key={step}>{step}</li>
                ))}
              </ol>

              <h3 className="mt-6 font-semibold">La demande à copier</h3>
              <blockquote className="mt-2 rounded-card border border-border bg-surface-2 p-4 text-base">
                {item.prompt}
              </blockquote>
              <div className="mt-3">
                <CopyButton text={item.prompt} />
              </div>

              <h3 className="mt-6 font-semibold">Avec quel outil</h3>
              <ul className="mt-2 flex flex-wrap gap-2">
                {item.tools.map((tool) => (
                  <li key={tool}>
                    <a
                      href={toolUrl.get(tool) ?? "#outils"}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-block rounded-pill border border-border px-3 py-1 text-sm"
                    >
                      {tool}
                    </a>
                  </li>
                ))}
              </ul>

              <div className="mt-6 rounded-card border border-border bg-surface-2 p-4">
                <p className="flex items-center gap-2 font-semibold">
                  <SignalDot size="sm" /> À vérifier
                </p>
                <p className="mt-1 text-text-muted">{item.verify}</p>
              </div>

              {item.resources.length > 0 && (
                <>
                  <h3 className="mt-6 font-semibold">Pour aller plus loin</h3>
                  <ul className="mt-2 space-y-1">
                    {item.resources.map((resource) => (
                      <li key={resource.url}>
                        <a href={resource.url} target="_blank" rel="noopener noreferrer">
                          {resource.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                </>
              )}
            </article>
          ))}
        </div>

        <section id="outils" aria-labelledby="outils-title" className="mt-16 scroll-mt-6">
          <h2 id="outils-title" className="type-display text-2xl sm:text-3xl">
            Les assistants gratuits
          </h2>
          <p className="mt-2 text-text-muted">Aucun n&apos;est obligatoire. Tous ont une offre gratuite, avec des limites.</p>
          <ul className="mt-6 grid gap-4 sm:grid-cols-2">
            {guide.tools.map((tool) => (
              <li key={tool.name} className="rounded-card border border-border bg-surface p-5">
                <a href={tool.url} target="_blank" rel="noopener noreferrer" className="font-semibold">
                  {tool.name}
                </a>
                <p className="mt-1 text-text-muted">{tool.note}</p>
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="secours" className="mt-16 rounded-card border border-border bg-surface p-5 sm:p-8">
          <h2 id="secours" className="type-display text-2xl">
            Victime d&apos;une arnaque ?
          </h2>
          <ul className="mt-4 space-y-2">
            <li>
              <strong>Votre argent</strong> : appelez votre banque (numéro au dos de la carte) et faites opposition.
            </li>
            <li>
              <strong>Être aidé</strong> :{" "}
              <a href="https://17cyber.gouv.fr" target="_blank" rel="noopener noreferrer">
                17cyber.gouv.fr
              </a>
              , ou Info Escroqueries au 0 805 805 817 (gratuit).
            </li>
            <li>
              <strong>Signaler</strong> : SMS ou appel au 33700, contenu illicite sur{" "}
              <a href="https://www.internet-signalement.gouv.fr" target="_blank" rel="noopener noreferrer">
                Pharos
              </a>
              , jeunes et cyberharcèlement au 3018.
            </li>
          </ul>
        </section>

        <p className="mt-10 text-sm text-text-muted">Mis à jour en {guide.updated}. Les offres gratuites et leurs limites changent souvent.</p>
      </main>
    </div>
  );
}
