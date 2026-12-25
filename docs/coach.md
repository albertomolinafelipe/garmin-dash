# Coach CLI

Run `coach` from the repository root. It communicates with Hasura directly;
it doesn't start Garmin sync, need Postgres credentials, or require the dashboard.
The CLI prints a JSON document on success. Errors go to stderr with nonzero exit.

See the [data model](data-model.md) for units, relationships and visibility.
Only profile, updates and coach notes are account-filtered; other training data is shared.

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

## Coach notes

Apply migration 26 and the Hasura **table and function** metadata. Open
**Profile → Coach notes** to read Decisions and Observations and toggle a flag
for reconsideration. Edits preserve flags; the athlete clears them in Profile.
This is separate from About me, dated updates, the journal and weekly notes.

```sh
coach notes                         # all, flagged first, then most recently edited
coach notes --flagged
coach notes --type observation --search climbing --limit 10 --offset 0
```

Returns `notes` with `id`, `type`, `title`, Markdown `body`, `flagged`,
`created_at` and `updated_at`. Search is literal, case insensitive over title
and body. `--type` accepts `decision` or `observation`; limit is optional (1–100).

For a recap, write a private JSON file outside the repository. Example only:

```json
[
  {"op":"add","type":"decision","title":"Base phase","body":"Prioritize consistent weeks before adding intensity."},
  {"op":"edit","id":7,"body":"Two short strength sessions have been easier to sustain than one long one."},
  {"op":"remove","id":9}
]
```

Use IDs from `coach notes` once per recap. Adds require all three content
fields. Edits replace only specified fields **in place**; removal is permanent.
There is no history. Do not include flags, timestamps or user IDs.

1. Run `coach notes apply FILE`. This reads current notes without writing and
   returns `changes` with before/after content and a `confirm` token. Null means
   no changes. Show the entire proposed recap, including removals, and wait for
   explicit approval. Calendar approvals are separate.
2. Only after approval run `coach notes apply FILE --confirm TOKEN`. The token
   binds the account, endpoint, recap and current notes. A stale preview requires
   fresh review. The database checks note versions and flags under lock and
   applies the batch in one transaction. After a timeout, read back before retrying.
3. Verify with `coach notes` and remove the temporary file on completion or cancellation.

Approval is a CLI safeguard, not a second authentication factor. The same
Nhost account can invoke the mutation. Hasura supplies the owner from its
session, and ordinary table updates are restricted to the owner's flag column.

## Inspect training

```sh
coach catalog                              # season IDs, period names, sport codes
coach season --date 2027-01-05             # containing season or {"season":null}
coach history --weeks 12                   # sessions, totals, objectives
coach objectives --weeks 1                 # also target minus actual (negative = over)
coach recovery --days 14                   # sleep, HRV, latest readiness per day
coach schedule --date 2027-01-04 --days 7  # plans, source, notes and optional targets
coach races                                # races on or after today
```

`coach races` returns `priority`: `A` (goal), `B` (tune-up), `C` (training race),
or `null` (undecided). Set or clear it in Planner → Races. Apply migration 24
before deploying this version of the dashboard or querying races with the CLI.

The training reads above except `catalog` accept `--date YYYY-MM-DD`, defaulting to local today.
History and objectives look back 1–104 ISO weeks **including** the reference
week, counting activities through the reference date in the machine's time zone.
Recovery looks back and schedule looks ahead 1–90 days, including the reference
day. Schedule defaults to 14 days. `recovery` includes sleep stages and bounds,
HRV baseline and feedback, and the latest readiness factors, load and feedback.
`history` and `objectives` include `by_sport` with sessions, minutes, km and
ascent in metres per observed category. The legacy `actual` summary counts only
running distance/ascent; `other_min` includes skiing, hiking, swimming and
cycling. Do not sum `actual` and `by_sport`. Races and
sleep use database units (metres and seconds). Empty recovery days mean no
records. Zero actuals mean no corresponding activity was returned, not necessarily
that Garmin is up to date. Missing targets are undecided. `calendar_managed`
lists Planner cells owned by standalone Calendar objectives.

## Investigate a past race

```sh
coach races --past --limit 5                 # before today, most recent first
coach races --past --date 2026-07-01         # through June 30
coach races --date 2026-06-01 --performances # from June 1 onward
coach race 12                                # event ID, not activity ID
coach activity 382 --splits --zones          # use performance.id
```

Plain `races` still returns all upcoming events. `--past` automatically includes
performances. With `--past`, `--performances` or pagination, the default page is
20 events. `race ID` returns one `race`; `races` returns a `races` array.
Example (abridged):

```json
{"race":{"id":12,"date":"2026-06-14","distance_m":21000,"match":"same_day",
 "performance":{"id":382,"distance_m":21430,"duration_s":9200,"avg_hr":151}}}
```

The outer fields are event data, **not results**. A single activity starting on
that local date supplies the performance (same fields as `activity`, no samples).
With no match, `match` is `missing`; with multiple, `ambiguous` plus
`candidate_ids`. Both return `performance: null`. Check activities before asking
which one to use. No link is persisted. Include today with `coach races --performances`.

## Find sessions and subjective context

```sh
coach activities --sport running --weeks 8 --min-distance 20
coach activities --since 2026-01-01 --subtype trail --limit 10 --offset 10
coach activities --annotated --search hill
coach annotations --sport climbing --weeks 4
coach strength --weeks 6
coach journal --from 2026-06-01 --to 2026-06-30 --kind injury
coach journal --search fatigue
coach weekly --date 2026-06-14 --weeks 3
```

- `activities`, `annotations`, `strength` and `journal` default to all dates,
  newest first. Use inclusive `--from` (alias `--since`) and/or `--to` or
  `--weeks 1..104` for rolling seven-day periods ending on `--to` or today.
  This differs from the ISO weeks in `history` and `weekly`. `--search` is a
  literal case-insensitive substring in name/notes or journal title/note.
- Lists with `--limit` accept 1–100 (normally 20) and `--offset` skips matching
  rows. Advance by the page size until a short page. Use `coach COMMAND --help`.
- The first three commands return `activities`. Summaries include internal ID,
  name, timestamp, local date, raw activity type, subtype, normalized `sport`,
  duration, distance, ascent, average/max HR, average speed, feeling, effort and
  sample sync stamp. `--sport` on activities/annotations accepts running, skiing,
  climbing, hiking, swimming, cycling, strength, mobility and other. Filtering by
  normalized sport happens before output pagination; specify dates to limit the
  scan. `--subtype` is exact; `--min-distance` takes **kilometres**.
- `activities --annotated` requires a non-null rating, note, focus, hard tries,
  weather, food, caffeine, strength log or shoe ID; name/subtype alone don't count.
  `annotations` also returns those fields. `strength` includes the same details
  for all strength sessions, even without logged exercises.
- `journal_entries` includes overlapping and ongoing entries, not just entries
  starting during the range. Filter by `--kind trip|illness|injury|feeling|life|note`.
  `weekly` returns `week_notes` and **all** `week_objectives` with notes, raw
  units and ownership for 1–104 ISO weeks (default 4). Requires migration 22.

## Analyse an effort or trend

```sh
coach activity 382
coach activity 382 --zones --bands 125,145,163,175 --splits
coach activity 382 --streams --offset 100 --limit 20
coach zones --sport skiing --weeks 2
coach trends
coach segments --limit 10
coach segment 42 --limit 5
coach shoes
```

- `activity ID` returns `activity` with summary, annotations, Garmin ID, power,
  calories, shoe, sync time, GAP ratio and adjusted metres when available.
  `--streams` adds one chronological `samples` page (timestamp, elapsed seconds,
  altitude, cumulative distance and HR; **no coordinates**). No FIT fetch by default.
- `--splits` estimates elapsed seconds per kilometre from the first valid
  distance sample, interpolating crossings, including pauses and any final partial
  interval. Not Garmin laps. Sparse samples reduce accuracy; insufficient data
  or distance resets return `splits.unavailable`. Analysis uses all available
  samples even if `--streams` is paginated.
- `--zones` or `--bands` computes five HR bins. Standalone `zones` aggregates
  one sport (default running), last 7 days by default, same date filters as
  activities, at most 90 days. `--bands` sets four increasing bpm lower bounds
  for Z2–Z5. Defaults 120,140,160,170 are dashboard bands, **not tested athlete
  thresholds**. `seconds` is ordered Z1–Z5. The current HR counts until the next
  sample within a session. `excluded_s` counts invalid HR intervals and gaps over
  60 s. Check `valid_s`, `sessions_with_hr` or `sample_count`; unrecorded time
  is unknown, not low intensity. Broad queries can fetch many FIT pages.
- `trends` returns `gap_curve` and quarterly `gap_trend` with support counts.
  `segments` includes effort counts; `segment ID` pages `segment.efforts` by
  start time descending with activity IDs, elapsed seconds, distance, HR and
  elevation. `shoes` includes archive status, linked session count and lifetime
  km including starting mileage. See [data model](data-model.md) for limitations.

## Schedule workouts without a season

Use `coach schedule` to check the dates, then save a days-only patch:

```json
{"days":[{"date":"2027-01-03","sport":"running","effort":2,"duration_min":40}]}
```

Run `coach apply days.json` to preview. After explicit approval, run
`coach apply days.json --confirm TOKEN_FROM_PREVIEW` and verify with
`coach schedule --date 2027-01-03 --days 1`. Any dates are allowed, including
between seasons. This form only creates new day plans; omit IDs, season, blocks
and weeks. No season is created. Existing plans on those dates are checked for
duplicates and changes between preview and confirmation.

### Day targets

After migration 28 and its Hasura metadata, `coach schedule` and `days` patches
support any combination of the following fields, inside or outside seasons:

- `effort`: target **perceived effort** from 1 to 5, not a heart rate zone.
- `duration_min`: positive whole minutes. Like effort, valid even without a sport.
- `distance_m`: positive metres for running, hiking, cycling, skiing or swimming.
- `elevation_gain_m`: metres of ascent for the same sports except swimming.
  Zero means deliberately flat.

Example: `{"date":"2027-01-03","sport":"running","distance_m":8500,"elevation_gain_m":350,"effort":2}`.
Use `note` for cues, terrain or intervals. Keep at least one target or a nonblank
note. Omit unchanged fields on edits and use `null` to clear, including targets
that no longer apply when changing sport. Before migration 28, text-only plans
remain available. Weekly running targets still use `distance_km` and `elevation_m`.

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

- `season` is required except for standalone day-plan creation. Omit an ID to create a season, block or daily plan.
  Existing season dates are fixed. No season, block or day deletion is exposed.
- Week dates are inclusive Mondays. Blocks must fit inside the season. No
  overlapping seasons or blocks. Shrink adjacent blocks first in the array
  before extending others. Resizing does not move objectives or week types.
- Omitted fields and rows are untouched. Week types are `B`, `I`, `R`, `S`,
  `T`, `G`; use `null` to clear one. Targets must be positive numbers or
  `null` to clear. The CLI converts km to metres and minutes to seconds.
  It refuses edits to Calendar-managed targets. One entry per Monday.
- New daily plans need `date` and a note or target. `sport` may be null or a catalog
  sport code. Sunday of the last week is included. Use `id` for updates.
  Migration 27 adds `source` to `coach schedule`. New CLI suggestions are marked
  `coach`; existing plans and dashboard additions default to `athlete`. Never
  include `source` in a patch. Editing or moving a plan preserves its origin.
- Activity history, recovery, races and journal entries are never mutated.

## Tests

`make test` runs the offline Python suite, including mocked API and plan
validation tests. For an integration check use a disposable migrated Hasura
project, not a personal calendar. Preview the create example, verify that
`catalog` is unchanged, confirm, and inspect `season` and `schedule`. Repeat
with the edit example using returned IDs. A stale token or overlapping plan
must fail without writing.
