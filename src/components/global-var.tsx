import { type ReactNode } from "react";
import { formatGlobalValue, useGlobalVariable } from "@/lib/global-variables";

type Props = {
  /** Variable key (matches global_variables.key). */
  varKey: string;
  /**
   * What to render if the variable is missing or has no value yet.
   * Pages should always pass a sensible fallback so they don't break.
   */
  fallback?: ReactNode;
  /**
   * Receive the raw string value instead of rendering it. Useful for stats
   * where the page needs the number to drive a counter animation.
   */
  children?: (formatted: string, raw: string | null) => ReactNode;
};

/**
 * Reusable global-variable reader. Pulls from the cached public list
 * (refreshed every ~60s). Never blows up if a variable is missing — falls
 * back to the provided node.
 */
export function GlobalVar({ varKey, fallback = null, children }: Props) {
  const v = useGlobalVariable(varKey);
  const formatted = v ? formatGlobalValue(v) : "";
  if (children) return <>{children(formatted, v?.value ?? null)}</>;
  if (!formatted) return <>{fallback}</>;
  return <>{formatted}</>;
}
