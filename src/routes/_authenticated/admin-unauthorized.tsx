import { createFileRoute, Link, useRouter } from "@tanstack/react-router";
import { ShieldAlert } from "lucide-react";
import { Button } from "@/components/ui/button";
import { supabase } from "@/integrations/supabase/client";

export const Route = createFileRoute("/_authenticated/admin-unauthorized")({
  head: () => ({
    meta: [
      { title: "No admin access — FinEdge" },
      { name: "robots", content: "noindex,nofollow" },
    ],
  }),
  component: AdminUnauthorizedPage,
});

function AdminUnauthorizedPage() {
  const router = useRouter();

  const handleSignOut = async () => {
    await supabase.auth.signOut();
    router.navigate({ to: "/auth", replace: true });
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-muted/30 p-4">
      <div className="w-full max-w-md rounded-lg border bg-background p-8 text-center shadow-sm">
        <ShieldAlert className="mx-auto h-10 w-10 text-muted-foreground" />
        <h1 className="mt-4 text-xl font-semibold">No admin access</h1>
        <p className="mt-2 text-sm text-muted-foreground">
          You are signed in, but do not have CMS access yet. Please contact an
          admin to be granted a role.
        </p>
        <div className="mt-6 flex flex-col gap-2">
          <Button onClick={handleSignOut} variant="outline">
            Sign out
          </Button>
          <Link to="/" className="text-sm text-primary underline">
            Back to site
          </Link>
        </div>
      </div>
    </div>
  );
}
