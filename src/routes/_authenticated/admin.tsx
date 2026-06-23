import { createFileRoute, Link, Outlet, redirect, useRouter } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { checkAdminAccess, getMyRoles, recordAdminLogin } from "@/lib/admin.functions";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import {
  LayoutDashboard,
  Variable,
  Link2,
  Search,
  FileText,
  Users,
  ScrollText,
  LogOut,
  ShieldAlert,
} from "lucide-react";

export const Route = createFileRoute("/_authenticated/admin")({
  beforeLoad: async () => {
    try {
      const { allowed } = await checkAdminAccess();
      if (!allowed) throw redirect({ to: "/_authenticated/admin/unauthorized" as never });
    } catch (e) {
      // If the call itself fails (network, etc.), send to unauthorized rather than crash.
      if (e && typeof e === "object" && "to" in e) throw e;
      throw redirect({ to: "/_authenticated/admin/unauthorized" as never });
    }
  },
  component: AdminLayout,
});

const NAV: Array<{
  label: string;
  to?: string;
  icon: typeof LayoutDashboard;
  status: "live" | "soon" | "later";
}> = [
  { label: "Dashboard", to: "/_authenticated/admin", icon: LayoutDashboard, status: "live" },
  { label: "Global Variables", icon: Variable, status: "soon" },
  { label: "Redirects & Sitemap", icon: Link2, status: "soon" },
  { label: "SEO Manager", icon: Search, status: "soon" },
  { label: "Content", icon: FileText, status: "later" },
  { label: "Staff & Roles", to: "/_authenticated/admin/users", icon: Users, status: "live" },
  { label: "Audit Log", to: "/_authenticated/admin/audit", icon: ScrollText, status: "live" },
];

function AdminLayout() {
  const router = useRouter();
  const rolesFn = useServerFn(getMyRoles);
  const loginFn = useServerFn(recordAdminLogin);
  const [didRecord, setDidRecord] = useState(false);

  const { data: me } = useQuery({
    queryKey: ["admin", "me"],
    queryFn: () => rolesFn(),
  });

  // Fire-and-forget audit event the first time the admin shell mounts in a session.
  useEffect(() => {
    if (didRecord) return;
    const k = "finedge.admin.login.recorded";
    if (typeof sessionStorage !== "undefined" && sessionStorage.getItem(k)) {
      setDidRecord(true);
      return;
    }
    loginFn()
      .then(() => {
        sessionStorage.setItem(k, "1");
        setDidRecord(true);
      })
      .catch(() => setDidRecord(true));
  }, [didRecord, loginFn]);

  const handleSignOut = async () => {
    await supabase.auth.signOut();
    sessionStorage.removeItem("finedge.admin.login.recorded");
    router.navigate({ to: "/auth", replace: true });
  };

  return (
    <div className="flex min-h-screen bg-muted/30">
      <aside className="w-64 shrink-0 border-r bg-background">
        <div className="border-b px-5 py-4">
          <div className="text-xs uppercase tracking-wider text-muted-foreground">FinEdge</div>
          <div className="mt-0.5 text-base font-semibold">Admin</div>
        </div>
        <nav className="p-2 space-y-0.5">
          {NAV.map((item) => {
            const Icon = item.icon;
            const content = (
              <span className="flex items-center justify-between gap-2 w-full">
                <span className="flex items-center gap-2">
                  <Icon className="h-4 w-4" />
                  <span>{item.label}</span>
                </span>
                {item.status !== "live" && (
                  <span className="text-[10px] uppercase tracking-wider text-muted-foreground">
                    {item.status === "soon" ? "Next" : "Later"}
                  </span>
                )}
              </span>
            );
            if (item.to && item.status === "live") {
              return (
                <Link
                  key={item.label}
                  to={item.to as never}
                  className="block rounded-md px-3 py-2 text-sm text-foreground hover:bg-accent"
                  activeProps={{ className: "block rounded-md px-3 py-2 text-sm bg-accent font-medium" }}
                  activeOptions={{ exact: item.to === "/_authenticated/admin" }}
                >
                  {content}
                </Link>
              );
            }
            return (
              <div
                key={item.label}
                className="rounded-md px-3 py-2 text-sm text-muted-foreground cursor-not-allowed"
                aria-disabled
              >
                {content}
              </div>
            );
          })}
        </nav>
      </aside>
      <div className="flex-1 flex flex-col min-w-0">
        <header className="flex items-center justify-between border-b bg-background px-6 py-3">
          <div className="text-sm text-muted-foreground">
            {me?.email ?? "…"}{" "}
            {me?.roles?.length ? (
              <span className="ml-2 inline-flex gap-1">
                {me.roles.map((r) => (
                  <span
                    key={r}
                    className="rounded bg-primary/10 px-1.5 py-0.5 text-[10px] uppercase tracking-wider text-primary"
                  >
                    {r}
                  </span>
                ))}
              </span>
            ) : null}
          </div>
          <Button variant="ghost" size="sm" onClick={handleSignOut}>
            <LogOut className="mr-2 h-4 w-4" /> Sign out
          </Button>
        </header>
        <main className="flex-1 p-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
}

export function AdminUnauthorizedNotice() {
  return (
    <div className="flex min-h-[60vh] items-center justify-center">
      <div className="max-w-md text-center">
        <ShieldAlert className="mx-auto h-10 w-10 text-muted-foreground" />
        <h1 className="mt-4 text-xl font-semibold">No admin access</h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Your account is signed in but has no admin role assigned. Ask an existing
          admin to grant you access.
        </p>
      </div>
    </div>
  );
}
