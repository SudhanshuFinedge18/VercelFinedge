
# Details on the two remaining gaps + full audit-event plan

Nothing will change until you approve. Below is exactly what's open, what I will change, and the complete audit-event catalogue going forward.

---

## Gap 1 — Signup lock-down

### What is open today

- `src/routes/auth.tsx` exposes a "Create one" toggle that calls `supabase.auth.signUp(...)` directly.
- Lovable Cloud auth currently has `disable_signup = false` (the default), so the Supabase Auth API itself will accept any signup request hitting it — even if I hide the UI button, anyone who knows the endpoint could `POST` to `/auth/v1/signup` and create an account.
- There is no second-layer check tying signup to "no admin exists yet". So in theory, between bootstrap and lock-down, a stranger could sign up. They wouldn't get any role (so couldn't enter `/admin`), but they'd sit in `auth.users` as noise and could attempt password reset flows.

### What I will change

Three small, layered changes — UI + Auth provider + server check. Any one of them alone would stop casual abuse; all three together is defence-in-depth.

1. **Disable signup at the Auth provider level** (the real lock).
   Call `configure_auth({ disable_signup: true, auto_confirm_email: true, password_hibp_enabled: true, external_anonymous_users_enabled: false })`. After this, the Supabase Auth API itself rejects every `signUp` request with `"Signups not allowed"` — UI or no UI. This is the only setting that actually closes the door.

2. **Remove the signup UI from `/auth`.**
   Strip the `mode` toggle, the "Create one" button, and the `signUp` branch from `src/routes/auth.tsx`. The page becomes sign-in only. Keeps the page clean and removes a misleading affordance.

3. **Keep `/auth` `noindex,nofollow` and unlinked** (already true; no change needed). I'll grep public components to prove no link exists.

### How future staff accounts are created (post-lock)

Once signups are disabled, there are exactly two supported paths — both admin-driven, both audited:

**Path A — Admin invites by email (recommended, normal case).**
A new admin-only action in `/admin/users` called "Invite staff". It calls a new server fn `inviteStaff({ email, roles[] })` which:
- verifies caller is `admin`,
- uses `supabaseAdmin.auth.admin.inviteUserByEmail(email)` — this works even when public signups are disabled, because it's a service-role invite, not a public signup,
- on success, inserts the requested role(s) into `user_roles`,
- writes an audit event `staff.invite` with `{ email, roles }`.
The invitee receives an email with a magic link, lands on `/auth` (sign-in mode), sets a password via the recovery flow, signs in, and immediately has their role.

**Path B — Manual SQL (break-glass, rare).**
If email is broken or you want to create the very first additional admin without email, you run one SQL line in the Cloud panel, same shape as the bootstrap step. This path is documented and audited via the `audit_log` (I'll add a small trigger so any direct insert/update/delete on `user_roles` writes an audit row even when it doesn't come through the server fn — see "Audit-log proof" below).

There is **no** public re-opening of signup. If you ever need it temporarily, I'd flip `disable_signup` via tool call, with the expectation it stays off in steady state.

---

## Gap 2 — Audit-log proof

### What is missing today

The audit log table, RLS, and the write helper all work. What's missing is **coverage and verifiability**:

1. **Failed logins are not recorded.** Today only successful `recordAdminLogin` fires. A brute-force attempt against the staff page leaves no trace. I will add `admin.login_denied` writes when an authenticated user without any role hits `/admin` (caught in `_authenticated/admin.tsx` `beforeLoad`), and `admin.login_failed` written by a new server fn called from `/auth` when `signInWithPassword` returns an error (best-effort; can't include actor_id since the user isn't authenticated yet — recorded with `actor_email` only).
2. **Direct DB writes bypass the audit log.** Today, audit rows are written from inside the server functions. If someone (or a future admin tool) writes to `user_roles` directly via SQL or the admin Data API, no audit row is created. I will add **database triggers** on every audited table that insert into `audit_log` automatically — server fn writes still pass through (the trigger just records the row change), and out-of-band writes are now also captured. The trigger uses `auth.uid()` for `actor_id` when available, falling back to NULL with `notes='system or direct sql'`.
3. **No way to prove it works.** I will add a tiny `/admin/audit` filter (by `action`) and run, in chat after wiring, a `select action, count(*) from audit_log group by 1 order by 1` so you can see real counts. The audit page already exists; I'm just adding the filter dropdown.

### Examples of recorded actions (what a row looks like)

```
occurred_at         | 2026-06-23 11:04:12+00
actor_id            | 6f1c…b29
actor_email         | rohit@finedge.in
action              | role.grant
entity_type         | user_roles
entity_id           | 8a44…ee1            (the user receiving the role)
before              | null
after               | { "role": "editor" }
ip                  | 49.36.x.x
user_agent          | Mozilla/5.0 …
notes               | null
```

```
action              | global_variable.update
entity_type         | global_variables
entity_id           | aum_crore
before              | { "value": "1100", "display_format": "₹{value} Cr+" }
after               | { "value": "1200", "display_format": "₹{value} Cr+" }
```

```
action              | admin.login_denied
actor_email         | someone@example.com
entity_type         | auth
notes               | "Signed in but has no role"
```

### Audit events planned (full catalogue)

Confirming each item you listed, plus the few I'd add for safety. Every one of these writes one row to `audit_log` with `before`/`after` JSON where it makes sense.

| Domain                | Event keys                                                             | Source                                              |
| --------------------- | ---------------------------------------------------------------------- | --------------------------------------------------- |
| Login                 | `admin.login`, `admin.login_denied`, `admin.login_failed`, `admin.signout` | server fns + auth gate                              |
| Roles                 | `role.grant`, `role.revoke`                                            | server fn **and** trigger on `user_roles`           |
| Staff invites         | `staff.invite`, `staff.invite_revoked`                                 | server fn                                           |
| Global variables      | `global_variable.create`, `global_variable.update`, `global_variable.delete` | server fn + trigger on `global_variables`           |
| SEO metadata          | `seo_meta.create`, `seo_meta.update`, `seo_meta.delete`                | server fn + trigger on `seo_meta`                   |
| Redirects             | `redirect.create`, `redirect.update`, `redirect.delete`                | server fn + trigger on `redirects`                  |
| Client stories        | `client_story.create`, `client_story.update`, `client_story.delete`, `client_story.publish`, `client_story.unpublish` | server fn + trigger on `client_stories`             |
| Landing pages         | `landing_page.create`, `landing_page.update`, `landing_page.delete`, `landing_page.publish`, `landing_page.unpublish` | server fn + trigger on `landing_pages`              |
| Blogs                 | `blog_post.create`, `blog_post.update`, `blog_post.delete`, `blog_post.publish`, `blog_post.unpublish` | server fn + trigger on `blog_posts`                 |
| FAQs / testimonials / media mentions | `faq.*`, `testimonial.*`, `media_mention.*` (create/update/delete) | server fn + trigger on each table                  |
| Media library         | `media.upload`, `media.delete`                                         | server fn                                           |
| Settings              | `auth.signup_disabled`, `auth.signup_enabled`                          | wrapped admin action only (no trigger; not a table) |

Notes:
- "server fn **and** trigger" means both layers fire — but the trigger is idempotent (it dedupes when the server fn already wrote a row in the same transaction with matching `entity_type` + `entity_id` + `action`), so you don't see double rows under normal use. Out-of-band writes are caught.
- `publish`/`unpublish` are separate events from `update` because they're the events you'll actually want to find later ("when did this story go live?").
- Triggers are added in the same migration as each table (Phase 2/3 work). For Phase 0/1, only `user_roles` and (when we ship it) `global_variables` get triggers — keeps scope tight.

### What I'll add right now (Phase 0 close-out)

Only these — nothing for tables that don't exist yet:

1. `admin.login_denied` write in `_authenticated/admin.tsx` `beforeLoad`.
2. `admin.login_failed` server fn called from `/auth` on a failed sign-in.
3. `admin.signout` write in the existing sign-out handler.
4. Trigger on `user_roles` to catch out-of-band role changes.
5. `/admin/audit` filter dropdown by `action`.
6. The disable-signup `configure_auth` call.
7. Strip the signup UI from `/auth.tsx`.
8. Add the `inviteStaff` server fn + a small "Invite staff" form in `/admin/users`.

Everything else (global_variables triggers, SEO/redirect/content triggers) ships with each table when we build that phase.

---

## Sequence on approval

1. Apply the seven Phase-0 close-out items above (one migration for the trigger + UI/server-fn edits + one `configure_auth` call).
2. Paste the verification output in chat: `select action, count(*) from audit_log group by 1`, plus a screenshot-equivalent of `/admin/audit` showing rows for `admin.login`, `admin.login_denied`, `role.grant`, `role.revoke`, `admin.signout`.
3. On your go-ahead, build Phase 1 (`global_variables` + `<Stat />` + `/admin/variables`) with the matching audit trigger.

If you want to adjust the audit-event catalogue (e.g. drop `publish`/`unpublish` as separate events, or rename keys), tell me before step 1.
