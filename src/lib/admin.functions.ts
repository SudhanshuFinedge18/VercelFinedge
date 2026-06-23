import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";

const RoleSchema = z.enum(["admin", "editor", "seo_manager"]);

/** Roles held by the currently signed-in user. */
export const getMyRoles = createServerFn({ method: "GET" })
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }) => {
    const { data, error } = await context.supabase
      .from("user_roles")
      .select("role")
      .eq("user_id", context.userId);
    if (error) throw new Error(error.message);
    return {
      userId: context.userId,
      email: (context.claims.email as string | undefined) ?? null,
      roles: (data ?? []).map((r) => r.role as z.infer<typeof RoleSchema>),
    };
  });

/** Quick "is this user allowed in admin at all?" check (admin/editor/seo_manager). */
export const checkAdminAccess = createServerFn({ method: "GET" })
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }) => {
    const { data, error } = await context.supabase.rpc("has_any_admin_role", {
      _user_id: context.userId,
    });
    if (error) throw new Error(error.message);
    return { allowed: Boolean(data) };
  });

/** Admin-only: list every staff member who has at least one role. */
export const listStaff = createServerFn({ method: "GET" })
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }) => {
    const { data: isAdmin } = await context.supabase.rpc("has_role", {
      _user_id: context.userId,
      _role: "admin",
    });
    if (!isAdmin) throw new Error("Forbidden");

    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");

    // Pull all role rows (RLS on the authed client would also work for admins, but
    // we use admin to also fetch the email from auth.users in one round-trip).
    const { data: roleRows, error: rolesErr } = await supabaseAdmin
      .from("user_roles")
      .select("user_id, role, created_at")
      .order("created_at", { ascending: true });
    if (rolesErr) throw new Error(rolesErr.message);

    const userIds = Array.from(new Set((roleRows ?? []).map((r) => r.user_id)));
    const emailById = new Map<string, string>();
    // Resolve emails via Auth Admin (paged). For small staff lists this is fine.
    const { data: usersPage, error: usersErr } = await supabaseAdmin.auth.admin.listUsers({
      page: 1,
      perPage: 200,
    });
    if (usersErr) throw new Error(usersErr.message);
    for (const u of usersPage?.users ?? []) {
      if (userIds.includes(u.id) && u.email) emailById.set(u.id, u.email);
    }

    type Staff = {
      userId: string;
      email: string | null;
      roles: { role: string; createdAt: string }[];
    };
    const byUser = new Map<string, Staff>();
    for (const row of roleRows ?? []) {
      const existing = byUser.get(row.user_id) ?? {
        userId: row.user_id,
        email: emailById.get(row.user_id) ?? null,
        roles: [],
      };
      existing.roles.push({ role: row.role, createdAt: row.created_at });
      byUser.set(row.user_id, existing);
    }
    return Array.from(byUser.values());
  });

/** Admin-only: look up a user by email and return their id (for the grant form). */
export const findUserByEmail = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((input) => z.object({ email: z.string().email() }).parse(input))
  .handler(async ({ data, context }) => {
    const { data: isAdmin } = await context.supabase.rpc("has_role", {
      _user_id: context.userId,
      _role: "admin",
    });
    if (!isAdmin) throw new Error("Forbidden");

    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { data: page, error } = await supabaseAdmin.auth.admin.listUsers({
      page: 1,
      perPage: 200,
    });
    if (error) throw new Error(error.message);
    const match = (page?.users ?? []).find(
      (u) => u.email?.toLowerCase() === data.email.toLowerCase(),
    );
    if (!match) return { found: false as const };
    return { found: true as const, userId: match.id, email: match.email ?? null };
  });

/** Admin-only: grant a role. */
export const grantRole = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((input) =>
    z.object({ userId: z.string().uuid(), role: RoleSchema }).parse(input),
  )
  .handler(async ({ data, context }) => {
    const { data: isAdmin } = await context.supabase.rpc("has_role", {
      _user_id: context.userId,
      _role: "admin",
    });
    if (!isAdmin) throw new Error("Forbidden");

    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { recordAuditEvent } = await import("./admin.server");

    const { error } = await supabaseAdmin
      .from("user_roles")
      .insert({ user_id: data.userId, role: data.role });
    if (error && !/duplicate key/i.test(error.message)) throw new Error(error.message);

    await recordAuditEvent({
      actorId: context.userId,
      actorEmail: (context.claims.email as string | undefined) ?? null,
      action: "role.grant",
      entityType: "user_roles",
      entityId: data.userId,
      after: { role: data.role },
    });
    return { ok: true };
  });

/** Admin-only: revoke a role. */
export const revokeRole = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((input) =>
    z.object({ userId: z.string().uuid(), role: RoleSchema }).parse(input),
  )
  .handler(async ({ data, context }) => {
    const { data: isAdmin } = await context.supabase.rpc("has_role", {
      _user_id: context.userId,
      _role: "admin",
    });
    if (!isAdmin) throw new Error("Forbidden");

    // Prevent removing the last admin.
    if (data.role === "admin") {
      const { count } = await context.supabase
        .from("user_roles")
        .select("user_id", { count: "exact", head: true })
        .eq("role", "admin");
      if ((count ?? 0) <= 1) throw new Error("Cannot remove the last admin");
    }

    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { recordAuditEvent } = await import("./admin.server");

    const { error } = await supabaseAdmin
      .from("user_roles")
      .delete()
      .eq("user_id", data.userId)
      .eq("role", data.role);
    if (error) throw new Error(error.message);

    await recordAuditEvent({
      actorId: context.userId,
      actorEmail: (context.claims.email as string | undefined) ?? null,
      action: "role.revoke",
      entityType: "user_roles",
      entityId: data.userId,
      before: { role: data.role },
    });
    return { ok: true };
  });

/** Admin-only: list audit events (most recent first). */
export const listAuditLog = createServerFn({ method: "GET" })
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }) => {
    const { data: isAdmin } = await context.supabase.rpc("has_role", {
      _user_id: context.userId,
      _role: "admin",
    });
    if (!isAdmin) throw new Error("Forbidden");

    const { data, error } = await context.supabase
      .from("audit_log")
      .select("*")
      .order("occurred_at", { ascending: false })
      .limit(200);
    if (error) throw new Error(error.message);
    return data ?? [];
  });

/** Record an admin sign-in event. Caller must already be authenticated. */
export const recordAdminLogin = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }) => {
    const { recordAuditEvent } = await import("./admin.server");
    await recordAuditEvent({
      actorId: context.userId,
      actorEmail: (context.claims.email as string | undefined) ?? null,
      action: "admin.login",
      entityType: "auth",
      entityId: context.userId,
    });
    return { ok: true };
  });

/** Record an authenticated user being denied access to /admin (no role). */
export const recordAdminLoginDenied = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }) => {
    const { recordAuditEvent } = await import("./admin.server");
    await recordAuditEvent({
      actorId: context.userId,
      actorEmail: (context.claims.email as string | undefined) ?? null,
      action: "admin.login_denied",
      entityType: "auth",
      entityId: context.userId,
      notes: "Signed in but has no role",
    });
    return { ok: true };
  });

/** Record an admin sign-out event. Caller must still be authenticated. */
export const recordAdminSignout = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }) => {
    const { recordAuditEvent } = await import("./admin.server");
    await recordAuditEvent({
      actorId: context.userId,
      actorEmail: (context.claims.email as string | undefined) ?? null,
      action: "admin.signout",
      entityType: "auth",
      entityId: context.userId,
    });
    return { ok: true };
  });

/** Record a failed password sign-in. Best-effort; no auth required. */
export const recordAdminLoginFailed = createServerFn({ method: "POST" })
  .inputValidator((input) =>
    z.object({ email: z.string().email(), reason: z.string().max(200).optional() }).parse(input),
  )
  .handler(async ({ data }) => {
    const { recordAuditEvent } = await import("./admin.server");
    await recordAuditEvent({
      actorId: null,
      actorEmail: data.email,
      action: "admin.login_failed",
      entityType: "auth",
      notes: data.reason ?? null,
    });
    return { ok: true };
  });

/** Admin-only: invite a new staff member by email and grant initial roles. */
export const inviteStaff = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((input) =>
    z
      .object({
        email: z.string().email(),
        roles: z.array(RoleSchema).min(1),
      })
      .parse(input),
  )
  .handler(async ({ data, context }) => {
    const { data: isAdmin } = await context.supabase.rpc("has_role", {
      _user_id: context.userId,
      _role: "admin",
    });
    if (!isAdmin) throw new Error("Forbidden");

    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { recordAuditEvent } = await import("./admin.server");

    const { data: invited, error: inviteErr } =
      await supabaseAdmin.auth.admin.inviteUserByEmail(data.email);

    let userId: string | undefined;
    let alreadyExisted = false;

    if (inviteErr) {
      // If the user already exists, fetch them so we can still grant roles.
      const { data: page } = await supabaseAdmin.auth.admin.listUsers({ page: 1, perPage: 200 });
      const existing = (page?.users ?? []).find(
        (u) => u.email?.toLowerCase() === data.email.toLowerCase(),
      );
      if (!existing) throw new Error(inviteErr.message);
      userId = existing.id;
      alreadyExisted = true;
    } else {
      userId = invited.user?.id;
    }
    if (!userId) throw new Error("Invite succeeded but no user id returned");

    for (const role of data.roles) {
      const { error } = await supabaseAdmin
        .from("user_roles")
        .insert({ user_id: userId, role });
      if (error && !/duplicate key/i.test(error.message)) throw new Error(error.message);
    }
    await recordAuditEvent({
      actorId: context.userId,
      actorEmail: (context.claims.email as string | undefined) ?? null,
      action: "staff.invite",
      entityType: "auth.users",
      entityId: userId,
      after: { email: data.email, roles: data.roles, alreadyExisted },
    });
    return { ok: true, userId, alreadyExisted };
  });
