import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";

const ValueTypeSchema = z.enum(["string", "number", "url", "email", "phone", "text"]);

export type GlobalVariable = {
  id: string;
  key: string;
  label: string;
  value: string | null;
  value_type: z.infer<typeof ValueTypeSchema>;
  display_format: string | null;
  description: string | null;
  category: string;
  updated_by: string | null;
  created_at: string;
  updated_at: string;
};

/**
 * Public, no-auth read of every global variable. Used by the website to
 * render editable values (stats, contact info, store links, ...).
 * Backed by the publishable key + the table's public SELECT policy.
 */
export const listPublicGlobalVariables = createServerFn({ method: "GET" }).handler(async () => {
  const { createClient } = await import("@supabase/supabase-js");
  const client = createClient(
    process.env.SUPABASE_URL!,
    process.env.SUPABASE_PUBLISHABLE_KEY!,
    { auth: { storage: undefined, persistSession: false, autoRefreshToken: false } },
  );
  const { data, error } = await client
    .from("global_variables")
    .select("key, value, value_type, display_format, label, category")
    .order("category")
    .order("key");
  if (error) throw new Error(error.message);
  return (data ?? []) as Pick<
    GlobalVariable,
    "key" | "value" | "value_type" | "display_format" | "label" | "category"
  >[];
});

/** Admin/editor/seo_manager — list every variable with full metadata. */
export const listGlobalVariablesAdmin = createServerFn({ method: "GET" })
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }) => {
    const { data, error } = await context.supabase
      .from("global_variables")
      .select("*")
      .order("category")
      .order("key");
    if (error) throw new Error(error.message);
    return (data ?? []) as GlobalVariable[];
  });

const UpsertSchema = z.object({
  id: z.string().uuid().optional(),
  key: z
    .string()
    .min(2)
    .max(60)
    .regex(/^[a-z0-9_]+$/, "Use lowercase letters, digits and underscores only"),
  label: z.string().min(1).max(120),
  value: z.string().max(2000).nullable().optional(),
  value_type: ValueTypeSchema,
  display_format: z.string().max(120).nullable().optional(),
  description: z.string().max(500).nullable().optional(),
  category: z.string().min(1).max(40),
});

/**
 * Admin creates new variables. Editors can update an existing variable's
 * value/label/format but cannot change its key, and cannot create new ones.
 * RLS enforces this in the database; the server fn surfaces a friendly error.
 */
export const upsertGlobalVariable = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((input) => UpsertSchema.parse(input))
  .handler(async ({ data, context }) => {
    const { data: isAdmin } = await context.supabase.rpc("has_role", {
      _user_id: context.userId,
      _role: "admin",
    });
    const { data: isEditor } = await context.supabase.rpc("has_role", {
      _user_id: context.userId,
      _role: "editor",
    });
    if (!isAdmin && !isEditor) throw new Error("Forbidden");

    if (data.id) {
      // Update existing.
      const patch = {
        label: data.label,
        value: data.value ?? null,
        value_type: data.value_type,
        display_format: data.display_format ?? null,
        description: data.description ?? null,
        category: data.category,
      };
      const { error } = await context.supabase
        .from("global_variables")
        .update(patch)
        .eq("id", data.id);
      if (error) throw new Error(error.message);
      return { ok: true, mode: "update" as const };
    }

    if (!isAdmin) throw new Error("Only admins can create new variables");
    const { error } = await context.supabase.from("global_variables").insert({
      key: data.key,
      label: data.label,
      value: data.value ?? null,
      value_type: data.value_type,
      display_format: data.display_format ?? null,
      description: data.description ?? null,
      category: data.category,
    });
    if (error) throw new Error(error.message);
    return { ok: true, mode: "create" as const };
  });

/** Admin-only delete. */
export const deleteGlobalVariable = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((input) => z.object({ id: z.string().uuid() }).parse(input))
  .handler(async ({ data, context }) => {
    const { data: isAdmin } = await context.supabase.rpc("has_role", {
      _user_id: context.userId,
      _role: "admin",
    });
    if (!isAdmin) throw new Error("Only admins can delete variables");

    const { error } = await context.supabase
      .from("global_variables")
      .delete()
      .eq("id", data.id);
    if (error) throw new Error(error.message);
    return { ok: true };
  });
