import { createFileRoute } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { getMyRoles, listAuditLog } from "@/lib/admin.functions";
import { Card, CardContent } from "@/components/ui/card";

export const Route = createFileRoute("/_authenticated/admin/audit")({
  component: AuditPage,
});

function AuditPage() {
  const meFn = useServerFn(getMyRoles);
  const auditFn = useServerFn(listAuditLog);
  const { data: me } = useQuery({ queryKey: ["admin", "me"], queryFn: () => meFn() });
  const isAdmin = me?.roles?.includes("admin");
  const { data: events, isLoading } = useQuery({
    queryKey: ["admin", "audit"],
    queryFn: () => auditFn(),
    enabled: isAdmin,
  });

  if (!isAdmin) {
    return (
      <div className="text-sm text-muted-foreground">
        Only admins can view the audit log.
      </div>
    );
  }

  return (
    <div className="space-y-6 max-w-5xl">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">Audit Log</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Every admin sign-in and role change is recorded here. Future CMS
          modules will append their own events.
        </p>
      </div>
      <Card>
        <CardContent className="p-0">
          {isLoading && (
            <div className="px-6 py-6 text-sm text-muted-foreground">Loading…</div>
          )}
          {!isLoading && (events ?? []).length === 0 && (
            <div className="px-6 py-6 text-sm text-muted-foreground">
              No events yet.
            </div>
          )}
          <div className="divide-y">
            {(events ?? []).map((e) => (
              <div key={e.id} className="px-6 py-3 text-sm">
                <div className="flex items-baseline justify-between gap-4">
                  <div className="font-medium">{e.action}</div>
                  <div className="text-xs text-muted-foreground whitespace-nowrap">
                    {new Date(e.occurred_at).toLocaleString()}
                  </div>
                </div>
                <div className="mt-1 text-xs text-muted-foreground">
                  {e.actor_email ?? e.actor_id ?? "system"}
                  {e.entity_type ? ` — ${e.entity_type}` : ""}
                  {e.entity_id ? `:${e.entity_id.slice(0, 8)}` : ""}
                </div>
                {(e.before || e.after) && (
                  <pre className="mt-2 overflow-x-auto rounded bg-muted/50 p-2 text-[11px] text-muted-foreground">
                    {JSON.stringify({ before: e.before, after: e.after }, null, 2)}
                  </pre>
                )}
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
