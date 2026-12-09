/**
 * Builds the printable and downloadable case resources from the case kits
 * (docs/formations/elus-socle/cas/*.md, sections « Données fournies »).
 * Output: public/ressources/<formation>/<group>/<file> and lib/resources.generated.ts.
 * Run: node scripts/build-resources.mjs   (generated files are committed)
 * Fictitious data only (commune of Valmont-sur-Aure). Teacher keys (« corrigé », pitfalls) are never extracted.
 */
import { mkdirSync, readFileSync, writeFileSync, rmSync } from "node:fs";
import path from "node:path";

const FORMATION = "elus-socle";
const KITS = "docs/formations/elus-socle/cas";
const OUT = `public/ressources/${FORMATION}`;

/** group → title, case id in lib/cases.ts (or null), files: [kit, heading prefix, name, title] */
const GROUPS = [
  { id: "conseil", title: "Le conseil : compte rendu de la réunion", caseId: "conseil", files: [["mini-bus-dgs", "### 1. Transcript complet", "transcript-reunion", "Transcript de la réunion de pilotage"]] },
  { id: "vehicule", title: "Choisir un véhicule : les contraintes", caseId: "vehicule", files: [["mini-bus-dgs", "### 2. Tableau des contraintes", "contraintes-vehicule", "Tableau des contraintes"]] },
  {
    id: "finances", title: "Finances : appel à projets et budget", caseId: "finances",
    files: [
      ["finances-subventions", "### 3.1 Règlement", "reglement-appel-a-projets", "Règlement de l'appel à projets"],
      ["finances-subventions", "### 3.2 Extrait fictif du budget", "budget-fonctionnement", "Extrait du budget de fonctionnement"],
      ["finances-subventions", "### 3.3 Fiche projet", "fiche-projet-ecole", "Fiche projet : rénovation de l'école"],
    ],
  },
  {
    id: "culture", title: "Culture : créneaux, salles et associations", caseId: "culture",
    files: [
      ["planning-salles-culture", "### 3.1 Les créneaux", "creneaux", "Les créneaux"],
      ["planning-salles-culture", "### 3.2 Les 4 salles", "salles", "Les quatre salles"],
      ["planning-salles-culture", "### 3.3 Les 15 associations", "associations", "Les quinze associations"],
      ["planning-salles-culture", "### 3.4 Règles de priorité", "regles-priorite", "Règles de priorité"],
    ],
  },
  {
    id: "social", title: "Social : un courrier à rendre clair", caseId: "social",
    files: [
      ["social-falc-canicule", "### 1. Le courrier jargonneux", "courrier-jargonneux", "Le courrier à réécrire"],
      ["social-falc-canicule", "### 2. Trame de plan canicule", "trame-plan-canicule", "Trame de plan canicule"],
    ],
  },
  {
    id: "urbanisme", title: "Urbanisme : observations d'habitants et règlement", caseId: "urbanisme",
    files: [
      ["urbanisme-enquete", "### 3.1 Les 20 observations", "observations-habitants", "Les vingt observations d'habitants", { cut: /^\*\*Découpage de référence/ }],
      ["urbanisme-enquete", "### 3.2 Article de règlement", "article-reglement", "Article de règlement"],
      ["urbanisme-enquete", "### 3.3 Lettre du riverain", "lettre-riverain", "Lettre du riverain"],
      ["urbanisme-plu", "### 3.4 Extrait du règlement de la zone UB", "reglement-zone-ub", "Règlement de la zone UB (plan local d'urbanisme)", { drop: /Cette phrase est le fil conducteur/ }],
    ],
  },
  {
    id: "vie-locale", title: "Vie locale : le courriel de la commune jumelle", caseId: "vie-locale",
    files: [
      ["mail-agenda-connecte", "### 1. Le mail reçu", "courriel-recu", "Le courriel reçu (en anglais)", { cut: /À savoir pour le formateur/ }],
      ["mail-agenda-connecte", "### 2. Faux agenda", "agenda-maire", "Agenda de la maire"],
      ["mail-agenda-connecte", "### 3. Agenda de la semaine de vacances", "agenda-vacances", "Agenda de la semaine de vacances", { cut: /^\(Le conseil du mercredi/ }],
    ],
  },
  { id: "creation", title: "Création : le programme de la fête", caseId: "creation", files: [["affiches-ia", "## 3. Données fournies", "programme-fete", "Programme fictif de la fête du village", { replace: [[/s*(fichier fourni par le formateur[^)]*)/, ""]] }]] },
  { id: "ecoles", title: "Écoles : données fictives", caseId: null, files: [["ecoles", "## 4. Données fictives complètes", "donnees-ecoles", "Données fictives complètes", { cut: /^\*\*Les 5 règles simples/, replace: [[/ Ces données servent à repérer les erreurs de l'IA\./, ""], [/ \(données de référence[^)]*\)/, ""], [/ \(à adapter par le formateur[^)]*\)/, ""]] }]] },
  { id: "securite", title: "Sécurité et tranquillité : données fictives", caseId: null, files: [["securite-tranquillite", "## Données fictives complètes", "donnees-securite", "Données fictives complètes", { cut: /^### Tableau comparatif/ }]] },
];

const level = (line) => (line.match(/^(#+) /) ?? [, ""])[1].length;

function section(kit, prefix) {
  const lines = readFileSync(path.join(KITS, `${kit}.md`), "utf8").split(/\r?\n/);
  const start = lines.findIndex((line) => line.startsWith(prefix));
  if (start < 0) throw new Error(`Section introuvable : ${kit} « ${prefix} »`);
  const depth = level(lines[start]);
  let end = lines.length;
  for (let i = start + 1; i < lines.length; i++) {
    const d = level(lines[i]);
    if (d > 0 && d <= depth) { end = i; break; }
  }
  return lines.slice(start + 1, end);
}

const clean = (text) =>
  text.replace(/\*\*(.+?)\*\*/g, "$1").replace(/__(.+?)__/g, "$1").replace(/(?<![\w*])\*(?!\s)(.+?)\*(?!\w)/g, "$1").replace(/`([^`]+)`/g, "$1");

const isRow = (line) => /^\s*\|.*\|\s*$/.test(line);
const isSep = (line) => /^\s*\|[\s:|-]+\|\s*$/.test(line);
const cells = (line) => line.trim().replace(/^\||\|$/g, "").split("|").map((cell) => clean(cell.trim()));

/** Splits a section into blocks: text paragraphs and tables. */
function blocks(lines) {
  const out = [];
  let i = 0;
  while (i < lines.length) {
    if (isRow(lines[i])) {
      const rows = [];
      while (i < lines.length && isRow(lines[i])) { if (!isSep(lines[i])) rows.push(cells(lines[i])); i++; }
      out.push({ type: "table", head: rows[0], rows: rows.slice(1) });
    } else {
      const text = [];
      while (i < lines.length && !isRow(lines[i])) { text.push(lines[i]); i++; }
      const joined = clean(text.map((line) => line.replace(/^>\s?/, "")).join("\n")).replace(/<!--[\s\S]*?-->/g, "").trim();
      if (joined) out.push({ type: "text", text: joined });
    }
  }
  return out;
}

const csvCell = (value) => (/[",;\n]/.test(value) ? `"${value.replace(/"/g, '""')}"` : value);
const toCsv = (head, rows) => "﻿" + [head, ...rows].map((row) => row.map(csvCell).join(";")).join("\r\n") + "\r\n";

rmSync(OUT, { recursive: true, force: true });
const generated = [];
for (const group of GROUPS) {
  mkdirSync(`${OUT}/${group.id}`, { recursive: true });
  const files = [];
  for (const [kit, prefix, name, title, options = {}] of group.files) {
    let raw = section(kit, prefix);
    if (options.cut) { const at = raw.findIndex((line) => options.cut.test(line)); if (at >= 0) raw = raw.slice(0, at); }
    if (options.drop) raw = raw.filter((line) => !options.drop.test(line));
    for (const [pattern, to] of options.replace ?? []) raw = raw.map((line) => line.replace(pattern, to));
    const parts = blocks(raw);
    const tables = parts.filter((part) => part.type === "table");
    const texts = parts.filter((part) => part.type === "text").map((part) => part.text);
    const downloads = [];
    // Text of the section (introduction + prose) as a .txt file
    if (texts.length && (tables.length === 0 || texts.join("").length > 300)) {
      const file = `${name}.txt`;
      writeFileSync(`${OUT}/${group.id}/${file}`, "﻿" + title + "\r\n\r\n" + texts.join("\r\n\r\n").replace(/\n/g, "\r\n") + "\r\n");
      downloads.push({ file, label: "Texte" });
    }
    tables.forEach((table, index) => {
      const file = tables.length > 1 ? `${name}-${index + 1}.csv` : `${name}.csv`;
      writeFileSync(`${OUT}/${group.id}/${file}`, toCsv(table.head, table.rows));
      downloads.push({ file, label: "Tableau (CSV)" });
    });
    files.push({ name, title, parts, downloads });
  }
  generated.push({ id: group.id, title: group.title, caseId: group.caseId, files });
}

// Human-or-AI game grid: numbers and types only, never the answers.
{
  const lines = readFileSync(path.join(KITS, "jeu-humain-ou-ia.md"), "utf8").split(/\r?\n/);
  const items = lines.filter((line) => /^### Élément \d+ - /.test(line)).map((line) => {
    const [, n, type] = line.match(/^### Élément (\d+) - ([^-]+?) - /);
    return [n, type.trim()];
  });
  const head = ["N°", "Type", "Humain", "IA", "Je ne sais pas", "Pourquoi, en quelques mots"];
  const rows = items.map(([n, type]) => [n, type, "☐", "☐", "☐", ""]);
  mkdirSync(`${OUT}/humain-ou-ia`, { recursive: true });
  writeFileSync(`${OUT}/humain-ou-ia/grille.csv`, toCsv(head, rows));
  generated.push({
    id: "humain-ou-ia",
    title: "Jeu « Humain ou IA ? » : la grille du participant",
    caseId: null,
    files: [{ name: "grille", title: "Grille à cocher (sans les réponses)", parts: [{ type: "table", head, rows }], downloads: [{ file: "grille.csv", label: "Tableau (CSV)" }] }],
  });
}

const header = `// GENERATED by scripts/build-resources.mjs from docs/formations/elus-socle/cas/*.md : do not edit.\n// Fictitious data only (commune of Valmont-sur-Aure).\n`;
const types = `export type ResourcePart = { type: "text"; text: string } | { type: "table"; head: string[]; rows: string[][] };
export type ResourceFile = { name: string; title: string; parts: ResourcePart[]; downloads: { file: string; label: string }[] };
export type ResourceGroup = { id: string; title: string; caseId: string | null; files: ResourceFile[] };
`;
writeFileSync("lib/resources.generated.ts", `${header}${types}\nexport const RESOURCE_GROUPS: ResourceGroup[] = ${JSON.stringify(generated, null, 2)};\n`);
console.log(`${generated.length} groupes, ${generated.reduce((n, g) => n + g.files.length, 0)} documents`);
