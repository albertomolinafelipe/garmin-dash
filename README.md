# garmin-nhost

A personal training dashboard: Garmin activities synced into Nhost (Postgres +
Hasura), annotated and planned through a React dashboard.

<img src="screenshot1.png"/>
<img src="screenshot2.png"/>
<img src="screenshot3.png"/>

## Layout

| Path                | What it is                                              |
| ------------------- | ------------------------------------------------------- |
| `dashboard/`        | React + Vite SPA, run locally (`npm run dev`)            |
| `sync/`             | Garmin -> Hasura/Postgres CLI (`make sync`, `make backfill`) |
| `nhost/migrations/` | Postgres migrations (`nhost.toml` is the project config) |
| `nhost/metadata/`   | Hasura table metadata and permissions                    |
| `flake.nix`         | Dev shell pinning the Nhost CLI, Node and Docker client  |

Sync is a local CLI (`sync/`), run by hand via `make`. It previously ran as an
Nhost Run service (`ondra`) that Hasura called through a remote schema; Garmin
rate-limits made that unworkable.

## Getting started

Everything runs inside the Nix dev shell:

```sh
nix develop            # nhost-cli, node 22, docker client
nhost up               # local Postgres + Hasura + Auth on local.*.nhost.run
cd dashboard && npm ci && npm run dev
```

`nhost up` needs ports 443/80 free — it fails with `port is already allocated`
if another local stack is bound to them.

Copy `.env.example` → `.env` and `.secrets.example` → `.secrets` at the repo
root, and `dashboard/.env.example` → `dashboard/.env`.

### Publish the dashboard on Cloudflare Workers

[Dashboard checks](.github/workflows/dashboard.yml) runs tests, a type-checked
Vite build and a Wrangler dry run on pull requests, pushes to `main` and manual
runs. Only `main` deploys. The Worker serves `dashboard/dist` with an SPA fallback
so refreshing `/planner` works. Sync and the Nhost backend are not deployed here.

1. Use the Cloudflare account with the active `alpatone.com` zone. Give the deploy
   API token **Account → Workers Scripts → Edit**, **Zone → Zone → Read** and
   **Zone → Workers Routes → Edit**, scoped to that account and zone. The first
   deployment creates or updates the `garmin-dashboard` Worker and provisions DNS
   and HTTPS for https://dash.alpatone.com. No separate CNAME is needed.
   The default workers.dev and preview URLs are disabled.
2. In GitHub **Settings → Secrets and variables → Actions**, set:

   | Kind | Name | Value |
   | --- | --- | --- |
   | Variable | `CLOUDFLARE_ACCOUNT_ID` | Cloudflare account ID |
   | Secret | `CLOUDFLARE_API_TOKEN` | Scoped token from step 1 |
   | Variable | `VITE_HASURA_GRAPHQL_ENDPOINT` | Hosted Nhost GraphQL URL, including its API path |
   | Variable | `VITE_NHOST_AUTH_URL` | Hosted Nhost Auth URL ending in `/v1` |
   | Variable | `VITE_NHOST_STORAGE_URL` | Hosted Storage URL ending in `/v1` (optional for standard Nhost domains) |
   | Optional secrets | `VITE_MAPTILER_KEY`, `VITE_STADIA_API_KEY` | Browser map keys restricted to the deployed origin |

3. Push to `main` or run **Actions → Dashboard checks → Run workflow** on
   `main`. Open https://dash.alpatone.com on your phone and sign in by email.
   Allow that origin in any Nhost CORS restrictions and map provider settings.

The site itself is public. Keep Nhost signup disabled: most training data is
shared by all authenticated accounts. All `VITE_*` values are public in the
bundle; never put admin secrets or Garmin credentials there. Use hosted HTTPS
endpoints, not localhost. Changing build variables requires a new deployment.

To check locally from the repo root without deploying, run
`make dashboard-install dashboard-test worker-check`. Use
`make worker-deploy` only to publish the already built assets.

### Dashboard commands

```sh
npm run dev         # vite dev server
npm run typecheck   # tsc -b
npm test            # vitest
npm run build       # tsc -b && vite build
npm run codegen     # regenerate src/graphql/generated.ts from the live schema
```

`codegen` introspects a running Hasura, so `nhost up` must be running:

```sh
HASURA_GRAPHQL_ENDPOINT=https://local.graphql.local.nhost.run/v1 \
HASURA_GRAPHQL_ADMIN_SECRET=<from .secrets> \
NODE_TLS_REJECT_UNAUTHORIZED=0 npm run codegen
```

`generated.ts` is committed; `npm run codegen:check` fails if it drifts from
`operations.graphql`.

### Deploying

The dashboard is not deployed; run it locally with `npm run dev`. Schema
changes are not deployed by CI either — apply those yourself:

```sh
nhost config apply --subdomain <subdomain>   # nhost.toml
# migrations + metadata: via the Nhost dashboard or CLI
```

### Phase 18 historical segment backfill

After deploying phase 18 to an existing database, run this once outside the
Nhost deployment and while activity sync is idle. Set `DB_CONNECTION_STRING`
to the intended database's direct PostgreSQL connection string first.

```sh
psql -X "$DB_CONNECTION_STRING" -f nhost/scripts/backfill_phase18.sql
```

This remeasures existing segments, fills missing tracks and rematches efforts.
It can exceed the deployment gateway timeout. Each segment's rematch commits
separately, so the script can be rerun after interruption. Empty installations
need no backfill.

### Extensions

Migrations run as `nhost_hasura`, which is not a superuser. `timescaledb` is a
trusted extension and installs directly; `postgis` is not, so the migration
wraps it in `SET ROLE postgres` — `nhost_hasura` is a member of that role and
can borrow the privilege for one statement. No manual bootstrap is needed, but
dropping the `SET ROLE` would fail with `permission denied to create extension`.

## Data model

See the [training data reference](docs/data-model.md) for relationships, units, access and coaching semantics.

### Synced from Garmin

Written by the sync, read-only in the dashboard.

- **`activities`** — one row per Garmin activity, keyed by `garmin_activity_id`.
  Mixes synced columns with user-owned annotation columns (see below).
- **`activity_samples`** — full-resolution stream, one row per FIT record.
  See [Samples](#samples).
- **`activity_streams`** — the older jsonb payload of independently downsampled
  HR / elevation / GPS series. Still used in some previews; prefer `activity_samples` for analysis.
- **`sleep`**, **`daily_hrv`** — one row per available `calendar_date`.
- **`training_readiness`** — multiple timestamped snapshots per day.

### User-owned

- **`activities`** annotation columns — `name`, `subtype`, `feeling`, `effort`,
  `food_during`, `food_after`, `caffeine`, `weather`, `notes`, `focus`,
  `hard_tries`, `strength_exercises`. **The sync must never overwrite these.**
- **`day_plans`** — a dated note and/or [workout targets](docs/data-model.md#day-plan-targets-migration-28), optional `sport` and original `source` (`athlete` or `coach`).
- **`week_objectives`** — a measurable weekly target (`metric` ∈ distance,
  gap_distance, elevation, duration, sessions) diffed against real activity totals.
- **`week_notes`** — one note per ISO week, `week` is the primary key.
- **`sports`** — lookup table backing the `sport` foreign keys. Adding a sport
  is an `INSERT`, not a migration.
- **`races`**, **`exercises`**, **`food_options`** (a view).

Calendar note and objective weeks are stored as `'2026-W03'` text, CHECK-constrained. They sort
lexicographically in chronological order, which the calendar relies on.

## Local coach

`nix develop` installs `coach` automatically. Sign in once with `coach login` using your dashboard account.
Run `coach history`, `coach season` or `coach recovery` for JSON training
summaries. `coach apply plan.json` previews changes without writing. See
[Coach CLI](docs/coach.md) for credentials, the plan format, validation rules
and confirmation. Apply migrations 21, 22, 24, 25, 26, 27 and 28 and the Hasura metadata.

The **Profile** panel in the left sidebar stores About me and dated Markdown updates
for the signed-in Nhost account. `coach profile` and `coach updates` read them.
**Coach notes** shows approved decisions and observations, which you can flag for
review. Read with `coach notes`; see [recap approval](docs/coach.md#coach-notes).

## Sync

`sync/` is a small CLI. Activities and the daily summaries (sleep, HRV,
readiness) are written through Hasura's GraphQL API — one schema and permission
contract, shared with the dashboard. The full-resolution samples are the sole
exception: their volume makes `COPY` straight to Postgres the only sensible
transport (see [Samples](#samples)). So `make sync` needs both
`HASURA_GRAPHQL_URL` (with the admin secret) and `DB_CONNECTION_STRING`,
pointing at the same project; `make backfill` writes samples only and needs the
connection string alone. Configure it with the `sync` block in `.env`.

```sh
make sync                      # recent activities + sleep/HRV/readiness
make sync ARGS="--limit 50"    # look further back
make sync-activities           # activities only
make test                      # unit tests
```

First run needs `GARMIN_EMAIL` / `GARMIN_PASSWORD` to create the garth token
cache in `GARTH_DIR`. After that the tokens refresh silently and the
credentials can be removed.

Each activity is committed on its own, so a run that is interrupted or
rate-limited keeps everything it already finished. `REQUEST_DELAY_S` throttles
the pause between Garmin requests.

### The annotation rule

`activities` mixes synced columns with user-authored ones (`name`, `feeling`,
`effort`, `notes`, `focus`, ...). Those exist nowhere else — Garmin has never
seen them — so overwriting them is unrecoverable.

The activity upsert therefore names only `normalize.ACTIVITY_SYNCED_COLUMNS` in
its `on_conflict` `update_columns`. `name` and `subtype` are seeded on first
insert and never updated again.
`test_upserts_never_overwrite_user_columns` guards this; if you add an
annotation column, add it to `ANNOTATION_COLUMNS` in the test too.

### Samples

`activity_samples` is a TimescaleDB hypertable holding one row per FIT record —
nothing is downsampled, and every channel shares a timestamp:

| column        | notes                                       |
| ------------- | ------------------------------------------- |
| `recorded_at` | hypertable time dimension                   |
| `elapsed_s`   | seconds since the activity's first record   |
| `hr`          | bpm                                         |
| `altitude_m`  | metres                                      |
| `distance_m`  | **cumulative** metres, straight from the FIT |
| `geom`        | PostGIS `Point(4326)`, null when indoors     |

Because distance and altitude now share a row, elevation can be plotted against
*distance* rather than time, which is what stops profiles stretching on climbs.

Time in an arbitrary HR range is a plain query — no zone table, because the
bands are whatever you ask for at query time:

```sql
SELECT sum(delta) FROM (
  SELECT recorded_at - lag(recorded_at) OVER (ORDER BY recorded_at) AS delta, hr
  FROM activity_samples WHERE activity_id = $1
) s WHERE hr BETWEEN 150 AND 160;
```

### Gradient views

`activity_sample_grades` adds a `grade_pct` per sample, measured across a
15-sample lookback — raw point-to-point gradient is meaningless because GPS
altitude jitters by metres between consecutive seconds.

`grade_band(grade_pct)` classifies that into a signed band: `0` flat, `1..5`
uphill, `-1..-5` down, at 3/8/15/25/35%. `activity_grade_segments` collapses
contiguous runs of one band into segments with their own `ST_MakeLine`
geometry — the "this part was uphill 3" markers — dropping anything under 50 m
so band flapping around a threshold does not produce slivers.

All of this is derived on read. Retuning a threshold is an edit to
`grade_band`, never a re-sync.

### Backfill (delete when done)

`backfill` fetches full-resolution samples for GPS activities recorded before
`activity_samples` existed.

```sh
make backfill-dry                 # list candidates, fetch nothing
make backfill                     # run it
make backfill ARGS="--limit 25"   # a bounded first pass
```

It is deliberately narrow: candidates come from the database
(`start_lat IS NOT NULL AND samples_synced_at IS NULL`, so no Garmin requests
to plan), it writes only `activity_samples`, and the one column it touches on
`activities` is `samples_synced_at`. It never writes summaries or annotations.
Re-running is safe — each activity's samples are replaced wholesale, and
finished activities are skipped.

Expect it to take several sessions and to hit rate limits. Rerun it; it resumes.

**Once verified**, three cleanups remain, in order: point the dashboard at
`activity_samples`, drop `activity_streams` and its jsonb payload, then delete
the `backfill` command. Until then `activity_streams` is still the only thing
the dashboard reads, and nothing reads `activity_samples`.

## Notes

- **Auth** is passwordless email OTP with signup disabled; users are provisioned
  manually. Local OTP mail needs templates in `nhost/emails/<locale>/` — Auth
  returns a 500 (`template not found`) if the directory is empty.
- **Map tiles** come from Stadia Maps (`lib/map-tiles.ts`). Stadia serves
  `localhost` unauthenticated but returns 401 tiles elsewhere, so allowlist the
  deployed domain on the Stadia account or set `VITE_STADIA_API_KEY`. CARTO is
  deliberately unused: it now stamps "API KEY REQUIRED" onto keyless tiles while
  still returning HTTP 200, so the failure is silent.
- **The 3D terrain view** needs `VITE_MAPTILER_KEY`; it renders a message when
  absent.
