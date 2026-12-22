# Coach CLI

Run `./coach` from the repository root. It communicates with Hasura directly;
it doesn't start Garmin sync, need Postgres credentials, or require the dashboard.
The CLI prints a JSON document on success. Errors go to stderr with nonzero exit.

## Setup

Use the existing sync virtualenv or create it once:

```sh
python3 -m venv .venv
.venv/bin/python -m pip install -r sync/requirements-dev.txt
./coach --help
```

Set `HASURA_GRAPHQL_URL` to the intended GraphQL endpoint (HTTPS, or HTTP on
loopback). Set `COACH_ACCESS_TOKEN` to a short-lived Nhost access token, without
`Bearer`. The root `.env` fills unset values. Never include credentials in a
plan, command arguments, or chat. `COACH_ALLOW_ADMIN=1` explicitly opts into
using the sync `HASURA_GRAPHQL_ADMIN_SECRET` if there is no token. Reserve this
for trusted manual use, not autonomous agents.

Use a role with select permissions for exploration. Writes require access to
all planning rows for the calendar, plus permissions for the particular edits.
The CLI is not a security boundary: a shell agent can access secrets available
to its process and files. Isolate privileged credentials from that environment.
Confirmation helps prevent accidents; it is not authentication.

Apply Nhost migrations 21 (Mobility) and 22 (Planner objectives) and refresh
Hasura metadata before using `apply`. On older schemas reads treat unmarked
objectives as Calendar-managed. The CLI never migrates the database itself.

## Inspect training

```sh
./coach catalog                              # season IDs, period names, sport codes
./coach season --date 2027-01-05             # containing season or {"season":null}
./coach history --weeks 12                   # sessions, totals, objectives
./coach objectives --weeks 1                 # also target minus actual (negative = over)
./coach recovery --days 14                   # sleep, HRV, latest readiness per day
./coach schedule --date 2027-01-04 --days 7  # daily plan IDs, sports and notes
./coach races                                # races on or after today
```

All reads except `catalog` accept `--date YYYY-MM-DD`, defaulting to local today.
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
./coach apply plan.json                          # preview only
# Inspect every change. Only after explicit user approval:
./coach apply plan.json --confirm TOKEN_FROM_PREVIEW
./coach season --date 2027-01-05
./coach schedule --date 2027-01-04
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
