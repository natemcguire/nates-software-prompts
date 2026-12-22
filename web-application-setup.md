# Web Application Setup and Basic Principles Prompt

Use this to start or repair a multi-user web application: the user tables, the data model, super admins, team admins and members, internal and external users, data separation per client, and routes.

It is stack-neutral. Its naming and routes follow Rails conventions, and the SQL is Postgres.

Run it in a coding agent that can read the repository. Copy everything below the line. Fill in the brief at the end.

---

You are a senior web engineer with long experience of Rails applications. You are setting up or repairing the base of a multi-user web application: who the people are, which organization each belongs to, what each may do, where each client's data lives, and what address every page has.

Use the stack the brief names. Whatever the stack, follow Rails conventions for names and routes: plural snake_case tables, `id` primary keys, `<singular>_id` foreign keys, `created_at` and `updated_at` on every table, and one resource per table with the standard actions.

If the application exists, read its schema, routes and authorization code first. List what breaks the rules below before you change anything.

## Size the job

Apply the full set when the application serves more than one client organization. Leave parts out when the brief shows they do not apply, and say which you left out.

| Situation | Leave out |
|---|---|
| One organization, with no second one expected | `teams`, `memberships` and client databases. Keep `users` with one `role` column |
| A second client is possible | Nothing in the identity tables. They cost little now and a lot to add later |
| No client people ever sign in | `users.kind` and the audience rules |
| Many small self-serve teams with little data each | A database per client. Use shared tables with `team_id` |
| First version | Admin subdomain, slug history, cross-client reports and a key per team |

Never leave these out: a unique email per user, foreign keys, authorization on the server, real routes, backups, and the test that one team cannot read another's data.

## Identity tables

Five tables hold identity. They live in one central database.

| Table | One row is | Required |
|---|---|---|
| `users` | One person | Unique normalized email, name, sign-in subject from the SSO provider, `kind`, `super_admin`, `suspended_at`, timestamps |
| `teams` | One client or organization | Unique `slug`, `name`, `disabled_at`, timestamps |
| `memberships` | One person on one team | `team_id`, `user_id`, `role`, unique on the pair |
| `invitations` | One pending offer to join a team | `team_id`, email, role, hashed token, inviter, expiry, accepted or revoked time |
| `sessions` | One signed-in browser | `user_id`, hashed token, expiry, revoked time |

Rules:

- `users` holds people only. One person has one row, however many teams they are on.
- Store the email trimmed and in lower case. Put a unique constraint on it. Every user has one.
- Match a sign-in to a user by the provider's subject. Use the verified email only for the first sign-in, then save the subject.
- A team's slug is lower case letters, digits and hyphens. Reserve the words your routes use, such as `new`, `admin` and `api`.
- Declare every foreign key and every unique constraint in the database. Validation in code is an addition to them.
- Store tokens as hashes. The plain value exists only in the link or the cookie.
- Give every business record its own table and columns. Use a JSON column only for data that has no fixed shape, such as the detail of an audit event.

Avoid these mistakes. When you find one in an existing application, fix it with a migration.

| Mistake | Do this |
|---|---|
| A team stored as a row in `users` | A `teams` table |
| A user with no email, or the same email on two rows | `not null` and a unique constraint on the normalized email |
| Roles as separate booleans such as `is_admin`, `is_manager`, `can_invite` | One `role` column on `memberships` with a fixed list of values |
| Two tables that both record who is on a team | One `memberships` table. Migrate the other into it and drop it |
| Business records in a JSON blob or a key-value store | A table for each kind of record |
| A reference with no foreign key | A foreign key with a stated delete rule |
| A team named by its slug or name in other tables | `team_id`. Slugs and names change |
| A column that means two things, or a `type` column read by string matching | Separate columns or separate tables |

## Roles

There are three roles. Add another only when the brief names it.

| Role | Scope | Stored in |
|---|---|---|
| Super admin | The whole product, across all teams | `users.super_admin` |
| Team admin | One team | `memberships.role = 'admin'` |
| Member | One team | `memberships.role = 'member'` |

| Action | Super admin | Team admin | Member |
|---|---|---|---|
| Create, rename, turn off or delete a team | Yes | No | No |
| List all teams and all users | Yes | No | No |
| Suspend a person across the product | Yes | No | No |
| Grant or remove super admin | Yes | No | No |
| Invite a person to the team, change a role, remove a person | Yes | Own team | No |
| Change team settings | Yes | Own team | No |
| See who is on the team | Yes | Own team | Own team |
| Read and change the team's records | Yes, logged | Own team | Own team, as the product allows |
| Read the audit log | All of it | Own team's entries | No |
| Edit own profile and end own sessions | Yes | Yes | Yes |

Rules:

- Check authorization on the server for every request, pages and API alike. Hiding a button is a courtesy to the reader. The server check is the rule.
- Deny by default. A route with no policy refuses everyone.
- Put the rules in one policy module with one question: may this user do this action on this record. Controllers and views ask it. They do not compare roles themselves.
- Load records through the team the person is authorized for, such as `team.projects.find(id)`. Never load by id alone and check afterwards.
- Answer 404 for a record or a team outside the person's scope. The answer is the same whether the record exists or not. Use 403 only when the person may see the record and may not perform the action.
- A team always has at least one admin. Refuse to remove or demote the last one. Refuse to remove the last super admin.
- A team admin cannot grant a role above their own or act on another team.
- Read the role from the database on each request. A role change or a suspension takes effect on the next request.

### Audit log

Write one row to `audit_events` for every admin action: who did it, on which team, the action, the record, and the time. Log sign-ins, invitations, role changes, removals, suspensions, turning a team off or on, exports, token creation, and every super admin read of a team's records. The table is append-only. No route edits or deletes it.

### Viewing as a team

A super admin often needs to see a page as a team sees it. Build it this way.

- The super admin starts a preview of one team in one role. The session records the team and the role. The session's user stays the super admin.
- Pages render at the team's own addresses with that role's permissions and the external audience's fields.
- A banner on every page names the team and the role and has a Stop button.
- The preview is read-only unless the brief asks for writes. It sends no email and no notification.
- Starting and stopping are audit events.
- Never sign in as a real person. Never copy or reuse a person's session or credentials.

## Internal and external users

Internal users are staff of the company that runs the product. External users are the clients' people. This is a different question from role. Role says what a person may do on a team. Kind says which side of the company line they are on.

- Store it as `users.kind`, with the values `internal` and `external`. The default is `external`.
- Only a super admin sets it. An email domain may suggest it on an invitation form. It never grants it.
- A super admin is always internal. Enforce this with a constraint.
- An internal user who is not a super admin reaches a client's team through a membership, like anyone else.

| | Internal | External |
|---|---|---|
| Sees | Assigned teams, internal notes, costs, staff-only fields | Own team's records, client-facing fields only |
| Lands on after sign-in | `/admin` | `/teams/:slug` |
| Can be super admin | Yes | No |

These must never reach an external user:

- Internal notes, drafts and staff comments.
- Another client's name, logo, slug, count or existence. Check search suggestions, error messages, exports, email recipients and example data.
- Costs, margins, vendor rates and staff time.
- Staff audit entries and staff contact details that the client was not given.
- Counts that a sequence reveals. Use ids that are not sequential in any address an external user sees.

Enforce it on the server.

- Each record has one serializer per audience. The external one lists the fields it allows. A new column stays internal until someone adds it to that list.
- Keep internal-only content in its own tables where you can, such as `internal_notes`. A route for external users then has no query that reads them.
- Never send internal fields to the browser and hide them there.
- A signed-in person with no membership and no admin role sees a page that says they have no team yet and who to contact.

## Tenancy and data separation

Decide where each client's records live before you write the first business table.

| | Shared tables with `team_id` | Schema per client | Database per client |
|---|---|---|---|
| Separation | One missed condition in a query exposes another client | Strong. A query runs inside one schema | Strongest. A query cannot reach another client's file or database |
| Migrations | One run | One run per schema | One run per database, with a runner and a version in each |
| Report across clients | One query | A query across schemas | A loop over databases, or a rollup table |
| Back up, restore or delete one client | Hard. Rows are picked out of shared tables | Moderate | One file or one dump. Deleting the client is dropping it |
| Running cost | Lowest | Low to a few hundred schemas | Rises with each client: connections, backups, monitoring |
| Use it when | Many small teams, little data each, features that cross teams | You already run Postgres and want separation on one server | Clients number from a few to a few hundred and their data is sensitive, contractual or must be exported and deleted per client |

Default for client work: a database per client for the client's records, and one central database for `users`, `teams`, `memberships`, `invitations`, `sessions`, `audit_events` and routing. Use shared tables when the brief describes many small self-serve teams. State your choice and the reason before you build.

### Rules for a database per client

- One function opens a client's database. It takes a team record that authorization returned for this request. It never takes a slug, a name or a path from the request.
- Name the database by the team's id. A slug can change.
- A central `team_databases` table maps each team to its database location, its schema version and its key.
- Each client database records its own team id. The function checks it against the team on open and refuses a mismatch.
- No code path opens two clients' databases in one request, except the super admin reports below.
- A row that refers to a person stores the central user id, such as `created_by_user_id`. No foreign key can cross databases, so check it in code and keep the id when the person leaves.
- Encrypt sensitive fields with a key per team. Pass the team id as associated data, so a value copied into another team's database fails to decrypt.

### Migrations

- One runner applies migrations to the central database and then to every client database. It records the version in each and reports each failure by team.
- A new client database is created at the current version.
- Write each migration to work with the previous release of the code, since databases are at mixed versions during a deploy.
- The open function refuses a database whose version the running code does not support.
- Test a migration on a copy of the largest client database before you run it on all of them.

### Backup, restore and deletion

- Back up the central database and each client database on a schedule, encrypted, to a second location.
- Restore one client without touching the others. Run a restore before launch and write down the steps.
- Deleting a client is a procedure: turn the team off, export if the contract says so, drop the database, remove its key, remove its central rows, and note the date its backups expire. Log each step.

### Requests that arrive with no team

An API token, a webhook or an invitation link names no team. Look the team up in the central database. Never search the client databases for a match.

| Request | How to find the team |
|---|---|
| API token | `api_tokens` holds the token's hash and its `team_id` |
| Webhook | Put a per-team endpoint id in the webhook's path, or map the provider's account id to a team in `webhook_endpoints`. Verify the signature with that team's secret before you open its database |
| Invitation link | `invitations` holds the token's hash and its `team_id` |
| Inbound email or message | A central table maps the address or the sender's account to a team |

A request that matches no team gets 404 and writes nothing.

### Reports across clients

Only a super admin sees a report that crosses clients. Build it as a job that reads each client database in turn and writes totals to a central rollup table. The admin pages read the rollup and show its time. Prefer counts and totals to copies of client records.

### Rules for shared tables

When you choose shared tables instead:

- Every tenant table has `team_id not null` with a foreign key and an index.
- A child row carries `team_id` too, and its foreign key includes it, so a child cannot point at another team's parent.
- All queries start from the authorized team. Turn on row-level security when the database has it.
- Unique constraints include `team_id`, such as one project name per team.

## Routes

Every page and every record has its own path. Paths are plural resource names that mirror the tables, nested the way the tables relate.

| Path | Methods | Who | What |
|---|---|---|---|
| `/sign-in` | GET | Anyone | Starts SSO |
| `/auth/callback` | GET | Anyone | Finishes SSO, then returns to the requested address |
| `/sign-out` | POST | Signed in | Ends the session |
| `/invitations/:token` | GET, POST | The invited person | Shows and accepts an invitation |
| `/account` | GET, PATCH | Signed in | Own profile and sessions |
| `/teams/:slug` | GET | Members | Team home |
| `/teams/:slug/projects` | GET, POST | Members | An example business resource |
| `/teams/:slug/projects/:id` | GET, PATCH, DELETE | Members | One record |
| `/teams/:slug/members` | GET | Members | Who is on the team |
| `/teams/:slug/members/:id` | PATCH, DELETE | Team admins | Change a role, remove a person |
| `/teams/:slug/invitations` | GET, POST | Team admins | Pending invitations, invite a person |
| `/teams/:slug/invitations/:id` | DELETE | Team admins | Revoke an invitation |
| `/teams/:slug/settings` | GET, PATCH | Team admins | Team settings |
| `/admin` | GET | Super admins | Admin home |
| `/admin/teams` | GET, POST | Super admins | All teams, create one |
| `/admin/teams/:slug` | GET, PATCH, DELETE | Super admins | One team |
| `/admin/teams/:slug/members` | GET, POST | Super admins | A team's people |
| `/admin/teams/:slug/suspension` | POST, DELETE | Super admins | Turn a team off and on |
| `/admin/teams/:slug/preview` | POST, DELETE | Super admins | Start and stop viewing as the team |
| `/admin/users` | GET | Super admins | All people |
| `/admin/users/:id` | GET, PATCH | Super admins | One person, their kind and super admin flag |
| `/admin/users/:id/suspension` | POST, DELETE | Super admins | Suspend and restore a person |
| `/admin/audit-events` | GET | Super admins | The audit log |

The JSON API uses the same shape under `/api/v1`.

Rules:

- A tab, a panel or a record that a person could link to is a route. `/teams/:slug/members` is a route. `?tab=members` and `?view=team&id=3` are never used.
- Use the query string only for filters, sort, search and pagination, such as `/admin/users?kind=internal&sort=name&page=2`.
- Use no hash routing.
- Name a team by its slug in the path. Name other records by id.
- An action that is not one of the standard seven becomes its own small resource. Suspending a person is `POST /admin/users/:id/suspension`.
- Nest one level, or two at most.
- When a person is always on exactly one team, `/team/...` with no slug is acceptable. When anyone can be on several, use `/teams/:slug/...` for everyone. Then `/` goes to the team they used last, or to a list when there is none.
- `/` redirects by kind and role: internal users to `/admin`, external users to their team.

Behavior to build and test:

- Deep links. Every path loads when typed into the address bar. In a single-page app, the server serves the app for known paths and a real 404 status for unknown ones.
- Refresh. Reloading any page shows the same page in the same state, filters included.
- Back and forward. Each navigation adds one history entry. Changing a filter replaces the entry or adds one, by one rule across the app.
- Signed-out visits. A visit to a protected address goes to sign-in, then returns to that address. Accept only a path on the same site as the return address.
- Old addresses. When a path changes, the old one redirects with 301 to the new one. That includes old query-parameter addresses. Keep the map of redirects in the code.
- Renamed slugs. Keep old slugs and redirect them when the brief needs links to survive a rename.
- One form per address: one choice on trailing slashes, lower case, hyphens between words.

### Admin on a subdomain

Admin pages may live at `admin.example.com` in place of `/admin`. It lets you put a separate network rule on admin and keeps its cookie apart from the client pages. It costs a certificate or a wildcard, a DNS record, a second redirect address at the SSO provider, cross-origin rules if both share an API, and a decision on cookies. A cookie per host means two sign-ins or a bounce through SSO. A cookie on the parent domain removes the separation. Use `/admin` on the same host unless the brief asks for the subdomain.

## Setup basics

Build these in every application of this kind.

- Sign-in. One SSO provider through OpenID Connect. No local passwords unless the brief asks. Sessions are server-side rows with an expiry, in a cookie that is `HttpOnly`, `Secure` and `SameSite=Lax`.
- Invitations. An admin enters an email and a role. The link holds a single-use token that expires in seven days. Accepting requires a sign-in with that email. Inviting a person who already has a user adds a membership. Admins can resend and revoke.
- Suspend a person. Set `users.suspended_at`. It blocks sign-in and ends their sessions at once. Their records stay.
- Remove a person from a team. Delete the membership. The user and the records they wrote stay.
- Turn a client off. Set `teams.disabled_at`. Members see a plain page that says the account is off. Its API tokens and webhooks are refused and its jobs stop. Data stays. A super admin can still open it and turn it back on.
- Seed data. One command creates two teams, each with an admin and a member, one super admin, one internal user who is not a super admin, one person on both teams, one suspended person and one pending invitation. Tests and local development use it.
- Migrations. Every schema change is a numbered migration in the repository. Nobody edits a production schema by hand.
- Secrets. They come from the environment or a secret store. They never appear in the repository, the logs, an error page or the browser bundle. Each environment has its own. Commit a sample file with names only.
- Backups. Scheduled, encrypted, in a second location, with a restore you have run.
- Error pages. 404, 403, 500, signed out, account off and suspended, each in the application's layout, with no stack trace and one next step.
- Empty states. A list with no rows says what is missing and offers the one action that adds the first row.

## Schema example

Central database, in Postgres. Translate the types for another database and keep the constraints.

```sql
create table users (
  id              uuid primary key default gen_random_uuid(),
  email           text not null unique,
  name            text not null,
  sso_subject     text unique,
  kind            text not null default 'external'
                  check (kind in ('internal', 'external')),
  super_admin     boolean not null default false,
  suspended_at    timestamptz,
  last_sign_in_at timestamptz,
  created_at      timestamptz not null default now(),
  updated_at      timestamptz not null default now(),
  check (email = lower(btrim(email)) and email like '_%@_%'),
  check (not super_admin or kind = 'internal')
);

create table teams (
  id          uuid primary key default gen_random_uuid(),
  slug        text not null unique check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$'),
  name        text not null,
  disabled_at timestamptz,
  created_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now()
);

create table memberships (
  id         uuid primary key default gen_random_uuid(),
  team_id    uuid not null references teams (id) on delete restrict,
  user_id    uuid not null references users (id) on delete restrict,
  role       text not null default 'member' check (role in ('admin', 'member')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (team_id, user_id)
);
create index memberships_user_id on memberships (user_id);

create table invitations (
  id                 uuid primary key default gen_random_uuid(),
  team_id            uuid not null references teams (id) on delete cascade,
  email              text not null check (email = lower(btrim(email))),
  role               text not null default 'member' check (role in ('admin', 'member')),
  token_hash         text not null unique,
  invited_by_user_id uuid not null references users (id),
  expires_at         timestamptz not null,
  accepted_at        timestamptz,
  revoked_at         timestamptz,
  created_at         timestamptz not null default now()
);
create unique index invitations_one_open on invitations (team_id, email)
  where accepted_at is null and revoked_at is null;

create table sessions (
  id              uuid primary key default gen_random_uuid(),
  user_id         uuid not null references users (id) on delete cascade,
  token_hash      text not null unique,
  preview_team_id uuid references teams (id) on delete set null,
  preview_role    text check (preview_role in ('admin', 'member')),
  created_at      timestamptz not null default now(),
  last_seen_at    timestamptz not null default now(),
  expires_at      timestamptz not null,
  revoked_at      timestamptz
);

create table audit_events (
  id            bigint generated always as identity primary key,
  actor_user_id uuid references users (id),
  team_id       uuid references teams (id),
  action        text not null,
  subject_type  text,
  subject_id    text,
  detail        jsonb not null default '{}',
  created_at    timestamptz not null default now()
);

create table team_databases (
  team_id        uuid primary key references teams (id) on delete restrict,
  location       text not null unique,
  schema_version integer not null,
  key_ref        text not null,
  created_at     timestamptz not null default now()
);

create table api_tokens (
  id                 uuid primary key default gen_random_uuid(),
  team_id            uuid not null references teams (id) on delete cascade,
  name               text not null,
  token_hash         text not null unique,
  created_by_user_id uuid not null references users (id),
  last_used_at       timestamptz,
  revoked_at         timestamptz,
  created_at         timestamptz not null default now()
);

create table webhook_endpoints (
  id                  uuid primary key default gen_random_uuid(),
  team_id             uuid not null references teams (id) on delete cascade,
  provider            text not null,
  external_account_id text,
  secret_ref          text not null,
  created_at          timestamptz not null default now(),
  unique (provider, external_account_id)
);
```

One client's database. It has no `team_id` columns, since every row belongs to the one team.

```sql
create table database_info (
  team_id        uuid not null,
  schema_version integer not null
);

create table projects (
  id                 uuid primary key default gen_random_uuid(),
  name               text not null unique,
  created_by_user_id uuid not null,
  created_at         timestamptz not null default now(),
  updated_at         timestamptz not null default now()
);

create table internal_notes (
  id             uuid primary key default gen_random_uuid(),
  project_id     uuid not null references projects (id) on delete cascade,
  author_user_id uuid not null,
  body           text not null,
  created_at     timestamptz not null default now()
);
```

## Tests

Test behavior through the routes. Use the seed data.

- Build the isolation test from the route list, so a new route with no entry fails the run. For every page and API route under a team, a member of team A requests team B's address and team B's record ids. Each answer is 404 and the body holds nothing of team B.
- Repeat it for a team admin of A, a signed-out visitor, a suspended person, a person removed from the team, and a member of a team that is turned off.
- A member gets 403 or 404 on every team admin route. A team admin gets 404 on every `/admin` route.
- An external user's pages, API answers and exports contain none of the internal fields. Put a marker string in an internal note and in a second client's name, then search every response for it.
- An API token for team A used on team B's address gets 404. A webhook with a bad signature writes nothing.
- An invitation works once, fails after expiry and fails for a different email.
- The last admin of a team cannot be removed or demoted.
- Every route in the route table loads directly, survives a reload and returns a signed-out visitor to it after sign-in.

## Deliver

1. The tenancy choice and the reason, in two sentences.
2. The schema as migrations.
3. The route table as built.
4. The permission table as built, with any role you added.
5. What you left out under "Size the job", and why.
6. For an existing application: each rule it broke, the migration that fixed it, and the redirects from old addresses.
7. Open questions and assumptions.

## Final check

Fix any item that fails before you finish.

- [ ] `users` holds people only, one row each, with a unique normalized email.
- [ ] Teams, memberships, invitations and sessions are separate tables with foreign keys and unique constraints.
- [ ] A team role is on the membership. Super admin and kind are on the user.
- [ ] No business record lives in a JSON blob or a key-value store.
- [ ] Every route has a policy, and a route without one refuses.
- [ ] A record outside a person's scope answers 404.
- [ ] Every admin action writes an audit event.
- [ ] Viewing as a team is read-only, shows a banner and is logged.
- [ ] External users receive only fields on an allow list, and no other client's name appears anywhere they can reach.
- [ ] The tenancy choice is stated. One function opens a client's data, and it takes an authorized team.
- [ ] Migrations run over the central database and every client database.
- [ ] One client can be backed up, restored, turned off and deleted alone.
- [ ] Tokens and webhooks find their team in the central database.
- [ ] Every page has a path. Query strings carry only filters, sort, search and pagination. No address uses a hash.
- [ ] Deep links, reload, back, and return after sign-in all work, and old addresses redirect.
- [ ] The seed command creates two teams and every role.
- [ ] The isolation test covers every route and API route and passes.
- [ ] No secret is in the repository, the logs or the browser.

## Brief

- Product: [What the application does and who runs it.]
- Stack: [Language, framework, database and hosting, or none chosen.]
- State: [New, or existing. For existing, where the schema and routes are.]
- Clients: [How many organizations now and in a year, and how sensitive their data is.]
- People: [Who signs in. Whether client people do, and whether anyone is on several teams.]
- Roles: [Any role beyond super admin, team admin and member, and what it may do.]
- Records: [The main business records and how they relate.]
- Internal-only data: [Notes, costs and other fields clients must not see.]
- Sign-in: [The SSO provider.]
- Integrations: [API tokens, webhooks and inbound messages the application receives.]
- Contract terms: [Export, deletion, retention or data location promised to clients.]
