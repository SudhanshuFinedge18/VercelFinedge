import { createFileRoute } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { getMyRoles, listAuditLog } from "@/lib/admin.functions";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export const Route = createFileRoute("/_authenticated/admin/")({
  component: AdminDashboard,
});

function AdminDashboard() {
  const rolesFn = useServerFn(getMyRoles);
  const auditFn = useServerFn(listAuditLog);

  const { data: me } = useQuery({ queryKey: ["admin", "me"], queryFn: () => rolesFn() });
  const isAdmin = me?.roles?.includes("admin");

  const { data: events } = useQuery({
    queryKey: ["admin", "audit", "recent"],
    queryFn: () => auditFn(),
    enabled: isAdmin,
  });

  return (
    <div className="space-y-6 max-w-5xl">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">Dashboard</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Foundation layer is live. CMS modules will appear in the sidebar as we
          build them.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              You are signed in as
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-base font-medium break-all">{me?.email ?? "…"}</div>
            <div className="mt-2 flex flex-wrap gap-1">
              {(me?.roles ?? []).map((r) => (
                <span
                  key={r}
                  className="rounded bg-primary/10 px-1.5 py-0.5 text-[10px] uppercase tracking-wider text-primary"
                >
                  {r}
                </span>
              ))}
              {me && me.roles.length === 0 && (
                <span className="text-xs text-muted-foreground">No roles assigned</span>
              )}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Next module
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-base font-medium">Global Variables</div>
            <p className="mt-1 text-xs text-muted-foreground">
              AUM, clients, cities — edit once, reflected everywhere.
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Backend
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-base font-medium">Lovable Cloud</div>
            <p className="mt-1 text-xs text-muted-foreground">
              Postgres, Auth, Storage. RLS enforced.
            </p>
          </CardContent>
        </Card>
      </div>

      {isAdmin && (
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Recent activity</CardTitle>
          </CardHeader>
          <CardContent className="p-0">
            <div className="divide-y">
              {(events ?? []).slice(0, 8).map((e) => (
                <div key={e.id} className="flex items-center justify-between px-6 py-3 text-sm">
                  <div className="min-w-0">
                    <div className="font-medium truncate">{e.action}</div>
                    <div className="text-xs text-muted-foreground truncate">
                      {e.actor_email ?? e.actor_id ?? "system"}
                      {e.entity_type ? ` — ${e.entity_type}` : ""}
                    </div>
                  </div>
                  <div className="text-xs text-muted-foreground whitespace-nowrap pl-4">
                    {new Date(e.occurred_at).toLocaleString()}
                  </div>
                </div>
              ))}
              {(!events || events.length === 0) && (
                <div className="px-6 py-6 text-sm text-muted-foreground">
                  No audit events yet.
                </div>
              )}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
