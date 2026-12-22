# Coach CLI

Run `coach` from the repository root. It communicates with Hasura directly;
it doesn't start Garmin sync, need Postgres credentials, or require the dashboard.
The CLI prints a JSON document on success. Errors go to stderr with nonzero exit.

## Setup

Enter the Nix dev shell from the repository root. It installs the Python
entry point in `.venv/bin` automatically, including for existing environments.

```sh
nix develop
coach --help
```

Without Nix, use Python 3.12 or newer:

```sh
python3 -m venv .venv
source .venv/bin/activate
python -m pip install -e ./sync -r sync/requirements-dev.txt
```

### Sign in once

Use the same email account as the dashboard. No separate role or account is
required. The CLI uses your account's default permissions, so edits are made
as you. Planner writes require migrations 21–22 and the Hasura metadata.

Set `HASURA_GRAPHQL_URL` in the root `.env` or environment. For standard
Nhost Cloud URLs the CLI infers the Auth URL. For custom hosts set
`COACH_AUTH_URL` to the matching Auth base ending in `/v1`. Use HTTPS except
for loopback development. Check the printed Auth host before entering your email.

```sh
coach login       # enter your dashboard email and emailed code in your terminal
coach catalog     # verify access to the project
coach history     # subsequent commands refresh the session automatically
coach logout      # revoke the saved refresh token and remove the local session
```

Run login yourself, not through an agent. Never paste the code or tokens in
chat. On Unix the CLI saves only the session tokens and expiry under
`~/.config/garmin-coach/` (directory 0700, files 0600), separately for each
GraphQL/Auth endpoint pair. Log in again if the refresh token expires. Logout
cannot invalidate an already-issued access token before it expires.

For automation, an externally supplied short-lived `COACH_ACCESS_TOKEN` takes
precedence over saved sessions; omit `Bearer`. It is not
refreshed by the CLI and is not removed by logout. Unset it for interactive
login. The CLI does not override your role and never falls
back to an admin secret, even if `COACH_ALLOW_ADMIN` was previously enabled.
Keep privileged credentials outside any workspace accessible to a shell agent.
Confirmation prevents accidental edits; it is not access control.

## Athlete context

Apply migration 25 and the accompanying Hasura metadata first. In the dashboard,
open **Profile** to edit **About me** and add dated Markdown updates. Use the
profile for long-term context and the updates for changing circumstances, terrain
access or reflections. Calendar journal entries remain separate. Updates never
expire; multiple entries on a date are ordered newest first. Correct or remove
entries in the dashboard. The CLI only reads this context.

```sh
coach profile                          # {"about":"…"}; empty string if unset
coach updates                          # latest five, newest first
coach updates --limit 5 --offset 5     # next five
coach updates --since 2026-01-01 --search mountains
```

`--since` includes the given date. `--search` matches literal text in Markdown,
ignoring case. Both filters apply before pagination (`--limit` 1–100).
Use recent statements for current circumstances and older ones for background.
Only the signed-in user's rows are visible through the `user` role. The coaching
agent receives the Markdown in its context, so omit secrets from your notes.

## Inspect training

```sh
coach catalog                              # season IDs, period names, sport codes
coach season --date 2027-01-05             # containing season or {"season":null}
coach history --weeks 12                   # sessions, totals, objectives
coach objectives --weeks 1                 # also target minus actual (negative = over)
coach recovery --days 14                   # sleep, HRV, latest readiness per day
coach schedule --date 2027-01-04 --days 7  # daily plan IDs, sports and notes
coach races                                # races on or after today
```

`coach races` returns `priority`: `A` (goal), `B` (tune-up), `C` (training race),
or `null` (undecided). Set or clear it in Planner → Races. Apply migration 24
before deploying this version of the dashboard or querying races with the CLI.

The training reads above except `catalog` accept `--date YYYY-MM-DD`, defaulting to local today.
History and objectives look back 1–104 ISO weeks **including** the reference
week, counting activities through the reference date in the machine's time zone.
Recovery looks back and schedule looks ahead 1–90 days, including the reference
day. Defaults are shown above. Distance and ascent are for running only. Strength,
mobility (including yoga), climbing and other durations are minutes. Races and
sleep use database units (metres and seconds). Empty recovery days mean no
records. Zero actuals mean no corresponding activity was returned, not necessarily
that Garmin is up to date. Missing targets are undecided. `calendar_managed`
lists Planner cells owned by standalone Calendar objectives.

## Create a plan

Save this example as `plan.json`, adjusting dates to an unused range from `catalog`:

```json
{
  "season": {"name":"Spring", "start_week":"2027-01-04", "end_week":"2027-01-25"},
  "blocks": [
    {"name":"Aerobic base", "period":"Base", "intention":"Build consistency",
     "start_week":"2027-01-04", "end_week":"2027-01-25"}
  ],
  "weeks": [
    {"start":"2027-01-04", "type":"B", "distance_km":32.5,
     "elevation_m":600, "strength_min":45, "mobility_min":15},
    {"start":"2027-01-25", "type":"R"}
  ],
  "days": [
    {"date":"2027-01-05", "sport":"running", "note":"Easy 40 minutes"}
  ]
}
```

```sh
coach apply plan.json                          # preview only
# Inspect every change. Only after explicit user approval:
coach apply plan.json --confirm TOKEN_FROM_PREVIEW
coach season --date 2027-01-05
coach schedule --date 2027-01-04
```

A preview returns `changes` and `confirm` (null if unchanged). Before writing,
the CLI reloads the file, catalog and season state and checks the token against
those values and the endpoint. If anything changed, preview and review again.
It sends all writes in one Hasura mutation against the same Postgres source.
The preflight is not a database lock: avoid concurrent edits between validation
and execution. If a request times out, re-read before retrying. Do not retry a
creation blindly.

## Edit a plan

Use actual numeric IDs from `catalog`, `season` and `schedule`. This example
renames a season, edits a block, adjusts distance, clears a strength target
and amends an existing workout. It is a **patch**, not a full replacement.

```json
{
  "season": {"id":1,"name":"Revised spring"},
  "blocks": [{"id":1,"intention":"Prioritize easy running"}],
  "weeks": [{"start":"2027-01-04","distance_km":34,"strength_min":null}],
  "days": [{"id":1,"note":"Easy 50 minutes"}]
}
```

- `season` is required. Omit an ID to create a season, block or daily plan.
  Existing season dates are fixed. No season, block or day deletion is exposed.
- Week dates are inclusive Mondays. Blocks must fit inside the season. No
  overlapping seasons or blocks. Shrink adjacent blocks first in the array
  before extending others. Resizing does not move objectives or week types.
- Omitted fields and rows are untouched. Week types are `B`, `I`, `R`, `S`,
  `T`, `G`; use `null` to clear one. Targets must be positive numbers or
  `null` to clear. The CLI converts km to metres and minutes to seconds.
  It refuses edits to Calendar-managed targets. One entry per Monday.
- New daily plans need `date` and `note`. `sport` may be null or a catalog
  sport code. Sunday of the last week is included. Use `id` for updates.
- Activity history, recovery, races and journal entries are never mutated.

## Tests

`make test` runs the offline Python suite, including mocked API and plan
validation tests. For an integration check use a disposable migrated Hasura
project, not a personal calendar. Preview the create example, verify that
`catalog` is unchanged, confirm, and inspect `season` and `schedule`. Repeat
with the edit example using returned IDs. A stale token or overlapping plan
must fail without writing.
