import { queryOptions, useQuery } from "@tanstack/react-query";
import { listPublicGlobalVariables } from "./global-variables.functions";

export type PublicGlobalVariable = {
  key: string;
  value: string | null;
  value_type: "string" | "number" | "url" | "email" | "phone" | "text";
  display_format: string | null;
  label: string;
  category: string;
};

/**
 * Format a value using its display_format template.
 * Format: a free-form string containing "{value}", e.g. "{value} Cr+".
 * If no format, returns the raw value.
 */
export function formatGlobalValue(v: Pick<PublicGlobalVariable, "value" | "display_format">) {
  if (v.value == null || v.value === "") return "";
  if (!v.display_format) return v.value;
  return v.display_format.replace(/\{value\}/g, v.value);
}

/** TanStack Query options — cached for ~60s on the client. */
export const globalVariablesQueryOptions = queryOptions({
  queryKey: ["global_variables", "public"],
  queryFn: () => listPublicGlobalVariables(),
  staleTime: 60_000,
  gcTime: 5 * 60_000,
});

/**
 * Read one variable by key. Returns the variable record (or undefined while
 * loading / when missing). Never throws on a missing key — the page renders
 * the fallback instead.
 */
export function useGlobalVariable(key: string) {
  const { data } = useQuery(globalVariablesQueryOptions);
  return data?.find((v) => v.key === key);
}
