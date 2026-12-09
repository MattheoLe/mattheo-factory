import { RESOURCE_GROUPS, type ResourceGroup } from "./resources.generated";

/** Formations that ship resource files (generated from their case kits). */
const RESOURCE_FORMATIONS = ["elus-socle"];

export const resourceSlugs = () => RESOURCE_FORMATIONS;

export const getResourceGroup = (id: string): ResourceGroup | undefined => RESOURCE_GROUPS.find((group) => group.id === id);

/** Resource group of a case (null when the case has no file). */
export const groupForCase = (caseId: string): ResourceGroup | undefined => RESOURCE_GROUPS.find((group) => group.caseId === caseId);

export const resourcesBase = (slug: string) => `/formations/${slug}/ressources`;
export const downloadHref = (slug: string, group: string, file: string) => `/ressources/${slug}/${group}/${file}`;
