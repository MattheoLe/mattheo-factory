"use client";

import type { ReactNode } from "react";
import { matches, useSession } from "@/components/presenter/SessionContext";
import type { Format as FormatKey } from "@/lib/session";

type FormatFilter = { is?: FormatKey | FormatKey[]; not?: FormatKey | FormatKey[] };

/** Shows its content only for the matching session format(s), e.g. a second demo in 2h and longer. */
export function Format({ is, not, children }: FormatFilter & { children: ReactNode }) {
  const { config } = useSession();
  return matches(config.format, is, not) ? <>{children}</> : null;
}
