import { createFileRoute, Link } from "@tanstack/react-router";
import { AdminUnauthorizedNotice } from "./admin";

export const Route = createFileRoute("/_authenticated/admin/unauthorized")({
  component: () => (
    <div>
      <AdminUnauthorizedNotice />
      <div className="text-center mt-4">
        <Link to="/" className="text-sm text-primary underline">
          Back to site
        </Link>
      </div>
    </div>
  ),
});
