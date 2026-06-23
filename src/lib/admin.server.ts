// Server-only helpers for the admin module. The `.server.ts` extension makes it
// impossible for client bundles to reach this file — perfect home for the
// service-role insert path into the audit log.

import { supabaseAdmin } from "@/integrations/supabase/client.server";

export type AuditEvent = {
  actorId: string | null;
  actorEmail: string | null;
  action: string;
  entityType?: string | null;
  entityId?: string | null;
  before?: Record<string, unknown> | null;
  after?: Record<string, unknown> | null;
  ip?: string | null;
  userAgent?: string | null;
  notes?: string | null;
};

export async function recordAuditEvent(event: AuditEvent): Promise<void> {
  const { error } = await supabaseAdmin.from("audit_log").insert({
    actor_id: event.actorId,
    actor_email: event.actorEmail,
    action: event.action,
    entity_type: event.entityType ?? null,
    entity_id: event.entityId ?? null,
    before: (event.before ?? null) as never,
    after: (event.after ?? null) as never,
    ip: event.ip ?? null,
    user_agent: event.userAgent ?? null,
    notes: event.notes ?? null,
  });
  if (error) {
    // Audit failures must never break the calling action; log and continue.
    console.error("[audit_log] insert failed:", error.message);
  }
}
