import { ArrowRight, MonitorPlay, Printer, Users, Video } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { Arc, Grid, Halo, Logotype, SectionLabel, SignalDot, Tag } from "@/components/brand";
import { ThemeToggle } from "@/components/theme/ThemeToggle";
import { DELEGATIONS, DELEGATION_STATUS_LABEL } from "@/lib/collectivites";
import { getFiches, getFormation, getModules } from "@/lib/content";

export const metadata: Metadata = {
  title: "IA pour les élus",
  description:
    "Formations IA de 7 heures pour les élus des collectivités : socle commun, une formation par délégation, référent IA. En présentiel ou en visio.",
};

const SLUG = "elus-socle";

/** Hub V3 : parcours N1 → N2 → N3 pour les collectivités (ADR-023). */
export default function CollectivitesPage() {
  const formation = getFormation(SLUG);
  const modules = getModules(SLUG).filter((module) => module.kind !== "pause");
  const fiches = getFiches(SLUG);
  const morning = modules.filter((module) => parseInt(module.id, 10) <= 7);
  const afternoon = modules.filter((module) => parseInt(module.id, 10) > 7);
  const minutes = (list: typeof modules) => list.reduce((sum, module) => sum + module.duration, 0);

  return (
    <div className="relative min-h-dvh overflow-hidden">
      <Grid cell={56} />
      <Halo className="-right-48 -top-48 size-[40rem]" />
      <Arc className="absolute -bottom-80 -right-56 size-[36rem]" />

      <header className="relative z-10 mx-auto flex w-full max-w-6xl items-center justify-between gap-4 px-6 py-6">
        <div className="flex items-center gap-6">
          <Link href="/" className="rounded-md no-underline" aria-label="Accueil">
            <Logotype size="sm" className="text-xl" />
          </Link>
          <div className="hidden sm:block">
            <SectionLabel as="p">Collectivités</SectionLabel>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <Link
            href="/formations"
            className="rounded-pill px-3 py-1.5 text-sm font-medium text-text-muted no-underline hover:bg-surface-2 hover:text-text"
          >
            Catalogue
          </Link>
          <ThemeToggle compact />
        </div>
      </header>

      <main className="relative z-10 mx-auto grid w-full max-w-6xl gap-20 px-6 pb-28 pt-8">
        <section aria-labelledby="hero-title" className="grid gap-6">
          <SectionLabel>IA pour les élus</SectionLabel>
          <h1 id="hero-title" className="type-display max-w-3xl text-5xl sm:text-6xl">
            L&apos;IA, vue de la mairie<span className="text-accent">.</span>
          </h1>
          <p className="max-w-2xl text-xl text-text-muted">
            Des formations de 7 heures pour les élus, en présentiel ou en visio. Théorie avec quiz sur téléphone, puis des
            cas de mairie en direct.
          </p>
          <div className="flex flex-wrap items-center gap-3">
            <Link
              href={`/formations/${SLUG}/configurer?public=elus&format=journee`}
              className="inline-flex items-center gap-3 rounded-pill bg-accent px-6 py-3 text-base font-bold text-on-accent no-underline transition-transform hover:scale-105"
            >
              <MonitorPlay size={18} aria-hidden="true" />
              Lancer la session
            </Link>
            <Tag arrow href={`/formations/${SLUG}/fiches`}>
              Fiches de démo
            </Tag>
          </div>
        </section>

        <section aria-labelledby="principle-title" className="grid gap-3 rounded-card border border-border bg-surface/80 p-6 backdrop-blur sm:p-8">
          <SectionLabel>Le principe</SectionLabel>
          <h2 id="principle-title" className="type-subtitle text-2xl sm:text-3xl">
            On ne met pas l&apos;IA dans les mains de la salle<span className="text-accent">.</span>
          </h2>
          <ol className="grid gap-3 text-lg sm:grid-cols-3">
            <li className="rounded-card border border-border bg-surface p-4">
              <strong className="block">Le formateur pilote</strong>
              <span className="text-text-muted">Il tient la machine, projetée au tableau.</span>
            </li>
            <li className="rounded-card border border-border bg-surface p-4">
              <strong className="block">Un élu dicte</strong>
              <span className="text-text-muted">À voix haute, avec ses mots.</span>
            </li>
            <li className="rounded-card border border-border bg-surface p-4">
              <strong className="block">La salle vote</strong>
              <span className="text-text-muted">Elle commente, pose des questions, choisit les cas.</span>
            </li>
          </ol>
        </section>

        <section aria-labelledby="path-title" className="grid gap-6">
          <div className="grid gap-2">
            <SectionLabel>Le parcours</SectionLabel>
            <h2 id="path-title" className="type-subtitle text-2xl sm:text-3xl">
              Trois niveaux, chacun une journée de 7 heures
            </h2>
          </div>
          <ol className="grid gap-4 lg:grid-cols-3">
            <li className="relative grid content-start gap-3 rounded-card border border-primary bg-surface p-6">
              <span className="type-eyebrow text-text-muted">N1 · Disponible</span>
              <p className="type-subtitle text-xl">{formation?.title ?? "L'IA au quotidien"}</p>
              <p className="text-text-muted">La base pour tous les élus : comprendre, voir ce qu&apos;elle fait aujourd&apos;hui, se protéger.</p>
              <div className="mt-2 flex flex-wrap gap-2">
                <Link
                  href={`/formations/${SLUG}/configurer?public=elus&format=journee`}
                  className="inline-flex items-center gap-2 rounded-pill bg-primary px-4 py-2 text-sm font-semibold text-on-primary no-underline"
                >
                  Lancer <ArrowRight size={14} aria-hidden="true" />
                </Link>
                <Link
                  href={`/formations/${SLUG}/fiches`}
                  className="inline-flex items-center gap-2 rounded-pill border border-border px-4 py-2 text-sm font-semibold no-underline hover:border-primary"
                >
                  <Printer size={14} aria-hidden="true" /> {fiches.length} fiches
                </Link>
              </div>
              <SignalDot size="sm" className="absolute right-5 top-5" />
            </li>
            <li className="grid content-start gap-3 rounded-card border border-border bg-surface p-6">
              <span className="type-eyebrow text-text-muted">N2 · Par délégation</span>
              <p className="type-subtitle text-xl">Une formation par délégation</p>
              <p className="text-text-muted">Finances, culture, vie locale, urbanisme, social, écoles, sécurité… Voir la liste ci-dessous.</p>
              <a href="#delegations" className="text-sm font-semibold text-link">
                {DELEGATIONS.length} délégations
              </a>
            </li>
            <li className="grid content-start gap-3 rounded-card border border-border bg-surface p-6">
              <span className="type-eyebrow text-text-muted">N3 · En préparation</span>
              <p className="type-subtitle text-xl">Référent IA de la collectivité</p>
              <p className="text-text-muted">Cadrer les usages, choisir un outil, rédiger une charte d&apos;usage, former ses équipes.</p>
            </li>
          </ol>
        </section>

        <section aria-labelledby="day-title" className="grid gap-6">
          <div className="grid gap-2">
            <SectionLabel>Niveau 1 · la journée</SectionLabel>
            <h2 id="day-title" className="type-subtitle text-2xl sm:text-3xl">
              Le matin on comprend, l&apos;après-midi on voit
            </h2>
          </div>
          <div className="grid gap-4 lg:grid-cols-2">
            <DayColumn title="Matin : théorie avec quiz" minutes={minutes(morning)} items={morning} />
            <DayColumn title="Après-midi : cas en direct" minutes={minutes(afternoon)} items={afternoon} />
          </div>
        </section>

        <section id="delegations" aria-labelledby="delegations-title" className="grid scroll-mt-8 gap-6">
          <div className="grid gap-2">
            <SectionLabel>Niveau 2</SectionLabel>
            <h2 id="delegations-title" className="type-subtitle text-2xl sm:text-3xl">
              Une formation par délégation
            </h2>
          </div>
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {DELEGATIONS.map((delegation) => (
              <li key={delegation.id} className="grid content-start gap-2 rounded-card border border-border bg-surface p-5">
                <span className="type-eyebrow text-text-muted">{DELEGATION_STATUS_LABEL[delegation.status]}</span>
                <p className="type-subtitle text-lg">{delegation.label}</p>
                <p className="text-sm text-text-muted">{delegation.text}</p>
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="formats-title" className="grid gap-6">
          <div className="grid gap-2">
            <SectionLabel>Formats</SectionLabel>
            <h2 id="formats-title" className="type-subtitle text-2xl sm:text-3xl">
              Présentiel ou visio, le même programme
            </h2>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="flex gap-4 rounded-card border border-border bg-surface p-5">
              <Users aria-hidden="true" size={22} strokeWidth={1.5} className="mt-1 shrink-0 text-link" />
              <div>
                <p className="type-subtitle text-lg">En salle</p>
                <p className="text-text-muted">5 à 40 personnes, un téléphone, une feuille et un stylo. Binômes pour les essais.</p>
              </div>
            </div>
            <div className="flex gap-4 rounded-card border border-border bg-surface p-5">
              <Video aria-hidden="true" size={22} strokeWidth={1.5} className="mt-1 shrink-0 text-link" />
              <div>
                <p className="type-subtitle text-lg">En visio</p>
                <p className="text-text-muted">Une pause toutes les 45 minutes, un seul écran partagé, le code de séance écrit dans le chat.</p>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}

function DayColumn({
  title,
  minutes,
  items,
}: {
  title: string;
  minutes: number;
  items: { id: string; title: string; duration: number }[];
}) {
  return (
    <div className="grid content-start gap-3 rounded-card border border-border bg-surface p-5">
      <p className="type-subtitle text-lg">
        {title} <span className="text-sm font-normal text-text-muted">· {Math.floor(minutes / 60)} h {String(minutes % 60).padStart(2, "0")}</span>
      </p>
      <ul className="grid gap-2">
        {items.map((item) => (
          <li key={item.id} className="flex items-baseline justify-between gap-4 border-t border-border pt-2 first:border-t-0 first:pt-0">
            <span>{item.title}</span>
            <span className="shrink-0 text-sm tabular-nums text-text-muted">{item.duration} min</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
