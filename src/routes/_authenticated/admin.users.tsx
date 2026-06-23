import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import {
  findUserByEmail,
  getMyRoles,
  grantRole,
  inviteStaff,
  listStaff,
  revokeRole,
} from "@/lib/admin.functions";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { toast } from "sonner";
import { Trash2 } from "lucide-react";

type RoleName = "admin" | "editor" | "seo_manager";

export const Route = createFileRoute("/_authenticated/admin/users")({
  component: StaffPage,
});

function StaffPage() {
  const qc = useQueryClient();
  const meFn = useServerFn(getMyRoles);
  const listFn = useServerFn(listStaff);
  const findFn = useServerFn(findUserByEmail);
  const grantFn = useServerFn(grantRole);
  const revokeFn = useServerFn(revokeRole);
  const inviteFn = useServerFn(inviteStaff);

  const { data: me } = useQuery({ queryKey: ["admin", "me"], queryFn: () => meFn() });
  const isAdmin = me?.roles?.includes("admin");

  const { data: staff, isLoading } = useQuery({
    queryKey: ["admin", "staff"],
    queryFn: () => listFn(),
    enabled: isAdmin,
  });

  const [inviteEmail, setInviteEmail] = useState("");
  const [inviteRole, setInviteRole] = useState<RoleName>("editor");
  const [email, setEmail] = useState("");
  const [role, setRole] = useState<RoleName>("editor");

  const inviteMut = useMutation({
    mutationFn: () => inviteFn({ data: { email: inviteEmail, roles: [inviteRole] } }),
    onSuccess: (r) => {
      toast.success(
        r.alreadyExisted ? "User already existed — role granted" : "Invite sent",
      );
      setInviteEmail("");
      qc.invalidateQueries({ queryKey: ["admin", "staff"] });
      qc.invalidateQueries({ queryKey: ["admin", "audit"] });
    },
    onError: (e: Error) => toast.error(e.message),
  });

  const grantMut = useMutation({
    mutationFn: async () => {
      const f = await findFn({ data: { email } });
      if (!f.found) throw new Error("No user with that email. They must sign up first.");
      await grantFn({ data: { userId: f.userId, role } });
    },
    onSuccess: () => {
      toast.success("Role granted");
      setEmail("");
      qc.invalidateQueries({ queryKey: ["admin", "staff"] });
      qc.invalidateQueries({ queryKey: ["admin", "audit", "recent"] });
    },
    onError: (e: Error) => toast.error(e.message),
  });

  const revokeMut = useMutation({
    mutationFn: (v: { userId: string; role: RoleName }) =>
      revokeFn({ data: v }) as Promise<unknown>,
    onSuccess: () => {
      toast.success("Role revoked");
      qc.invalidateQueries({ queryKey: ["admin", "staff"] });
      qc.invalidateQueries({ queryKey: ["admin", "audit", "recent"] });
    },
    onError: (e: Error) => toast.error(e.message),
  });

  if (!isAdmin) {
    return (
      <div className="text-sm text-muted-foreground">
        Only admins can view this page.
      </div>
    );
  }

  return (
    <div className="space-y-6 max-w-4xl">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">Staff &amp; Roles</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Public sign-ups are disabled. Invite new staff by email — they will
          receive a magic link to set their password.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">Invite new staff</CardTitle>
        </CardHeader>
        <CardContent>
          <form
            className="flex flex-col gap-3 sm:flex-row"
            onSubmit={(e) => {
              e.preventDefault();
              if (!inviteEmail) return;
              inviteMut.mutate();
            }}
          >
            <Input
              type="email"
              placeholder="new.staff@finedge.in"
              value={inviteEmail}
              onChange={(e) => setInviteEmail(e.target.value)}
              className="flex-1"
              required
            />
            <Select value={inviteRole} onValueChange={(v) => setInviteRole(v as RoleName)}>
              <SelectTrigger className="sm:w-44">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="admin">admin</SelectItem>
                <SelectItem value="editor">editor</SelectItem>
                <SelectItem value="seo_manager">seo_manager</SelectItem>
              </SelectContent>
            </Select>
            <Button type="submit" disabled={inviteMut.isPending}>
              {inviteMut.isPending ? "Inviting…" : "Send invite"}
            </Button>
          </form>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">Grant role to existing user</CardTitle>
        </CardHeader>
        <CardContent>
          <form
            className="flex flex-col gap-3 sm:flex-row"
            onSubmit={(e) => {
              e.preventDefault();
              if (!email) return;
              grantMut.mutate();
            }}
          >
            <Input
              type="email"
              placeholder="user@finedge.in"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="flex-1"
              required
            />
            <Select value={role} onValueChange={(v) => setRole(v as RoleName)}>
              <SelectTrigger className="sm:w-44">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="admin">admin</SelectItem>
                <SelectItem value="editor">editor</SelectItem>
                <SelectItem value="seo_manager">seo_manager</SelectItem>
              </SelectContent>
            </Select>
            <Button type="submit" disabled={grantMut.isPending}>
              {grantMut.isPending ? "Granting…" : "Grant"}
            </Button>
          </form>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">Staff</CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          {isLoading && (
            <div className="px-6 py-6 text-sm text-muted-foreground">Loading…</div>
          )}
          {!isLoading && (staff ?? []).length === 0 && (
            <div className="px-6 py-6 text-sm text-muted-foreground">
              No staff yet.
            </div>
          )}
          <div className="divide-y">
            {(staff ?? []).map((s) => (
              <div key={s.userId} className="px-6 py-3">
                <div className="text-sm font-medium break-all">
                  {s.email ?? s.userId}
                </div>
                <div className="mt-2 flex flex-wrap gap-2">
                  {s.roles.map((r) => (
                    <span
                      key={r.role}
                      className="inline-flex items-center gap-1 rounded bg-primary/10 px-2 py-0.5 text-xs uppercase tracking-wider text-primary"
                    >
                      {r.role}
                      <button
                        type="button"
                        className="text-primary/70 hover:text-primary"
                        title="Revoke"
                        onClick={() =>
                          revokeMut.mutate({
                            userId: s.userId,
                            role: r.role as RoleName,
                          })
                        }
                      >
                        <Trash2 className="h-3 w-3" />
                      </button>
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
