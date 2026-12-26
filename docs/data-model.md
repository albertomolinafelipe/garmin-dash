# Training data model

Use this to interpret records; see [coach queries](coach.md) for retrieval and
[training planner](training-planner.md) for editing. This describes the application
schema through migration 29, not a guarantee of historical coverage. Source of truth:
[forward migrations](../nhost/migrations/default) and [Hasura metadata](../nhost/metadata/databases/default/tables).

**Access:** this is a single-athlete dataset. Only `athlete_profiles`,
`athlete_updates`, `week_photos` and `coach_notes` filter reads by Nhost user ID. All other application relations
below have unrestricted row filters for the `user` role. Restrict account access;
a login does not isolate tracks, journal or medical context between users.

## Relationships and clocks

```text
seasons ──< training_blocks >── training_periods
   Monday range → training_weeks · week_objectives · week_notes
       local day → day_plans · races · activities · sleep · daily_hrv · training_readiness
       overlapping dates → journal_entries >── journal_kinds
shoes ──< activities ──< activity_samples / activity_streams
               ├─────── activity_gap
               └──────< segment_efforts >── segments
```

Arrows labelled by time are comparisons, not foreign keys. Use internal `id`
(bigint) for CLI detail lookups, not `garmin_activity_id`. `_m` means metres,
`_s` seconds, `_mps` metres/second, `_w` watts, HR bpm and HRV milliseconds.
Missing values are unknown, not zero. Sync timestamps record ingestion, not effort.
Calendar dates have no timezone. Activity timestamps are `timestamptz`; the CLI
uses the host timezone and the UI the browser timezone. Summary ingestion parses
Garmin `startTimeLocal` without an offset. Check dates near midnight and when
travelling. A timestamp range includes local midnight and excludes the midnight
after the last day. ISO weeks start Monday and can cross calendar years.

## Recorded sessions

- `activities`: one summary per Garmin ID. `start_time`, `activity_type`,
  `duration_s`, `distance_m`, `elevation_gain_m`, `avg_hr`, `max_hr`, `calories`,
  `avg_speed_mps`, `avg_power_w`, optional start coordinates and `synced_at`.
  Summary duration is not necessarily elapsed time or an official race result.
  `name` and `subtype` can be seeded on import and edited. Preserve raw sport:
  the dashboard [category mapping](../dashboard/src/lib/activity-types.ts) treats
  climbing subtypes as overrides, yoga as mobility and walking/mountaineering as
  hiking. Skiing alone doesn't establish skimo; running alone doesn't imply trail.
- Annotations live **on the activity**. `feeling` and `effort` are separate 1–5
  ratings, not a 10-point RPE. `notes`, `weather`, `food_during`/`food_after`
  (text lists), `caffeine` (yes/no/residual), `focus`, `hard_tries`, `shoe_id`
  and `strength_exercises` are optional. Strength JSON entries use `exercise`,
  `sets`, `reps`, `weight`; don't invent missing volume. `exercises` is a name
  and category catalogue; `food_options` is a distinct view of recorded foods,
  not nutritional intake. `shoes` stores name, sport, image, archive flag and
  `starting_km`; mileage adds linked session distances only.
- `activity_samples`: FIT records keyed by `(activity_id, recorded_at)`, with
  `elapsed_s`, cumulative `distance_m`, `altitude_m`, `hr` and optional GPS
  `geom`. Sampling can be irregular. A summary or `samples_synced_at` does not
  prove valid HR, GPS or distance coverage. `activity_streams.payload` is legacy
  downsampled JSON, not synchronized FIT points. Normal sync checks a bounded
  recent page and normally skips known IDs. Sample backfill selects missing
  stamps with start latitude. See [sync](../README.md#samples).
- `races`: event `date`, `name`, optional course distance/gain and `priority`
  (A goal, B tune-up, C training; null undecided). No result or participation
  flag. The coach associates a single activity on the same local start date,
  regardless of sport. Zero or multiple candidates do not prove a DNS or finish.
  A shared date can associate the same activity with two events. No link is saved.

## Performance evidence

- `segments` are saved running/skiing routes (geometry, length, elevation gain
  and net change, optional source activity). `segment_efforts` links a pass to
  both IDs with start/end, elapsed time, distance, HR and ascent/descent.
  Multiple passes per activity are valid. Matching runs on sample replacement;
  [historical rematching](../nhost/scripts/backfill_phase18.sql) is separate.
- `gap_curve` estimates relative cost by 2% grade bucket from steady minute
  windows on running/trail-running sessions, normalized against each run's flat
  HR/speed cost. Inspect window and activity counts. `activity_gap.gap_ratio`
  multiplies distance or speed, not pace. Absent adjustment is not a factor of
  one. `gap_trend` reports quarterly median relative costs versus the curve for
  grades ≥4% and ≤−4%; lower means lower relative cost, not necessarily faster
  race times. Check supporting window counts. These materialized views refresh
  in order after normal sync imports samples (migrations 15–16).
- `activity_tracks`, `activity_sample_grades` and `activity_grade_segments` are
  SQL helpers, not tracked read endpoints. No dedicated lap, personal threshold
  or zone history table exists. Display bands and computed splits are estimates.

## Athlete and recovery context

- `athlete_profiles.about`: one Markdown description per account. `athlete_updates`:
  dated Markdown `body`, multiple per day, newest date then ID. Neither is the
  Calendar journal. Use the latest relevant statement for current circumstances.
- `coach_notes`: current Markdown `title` and `body` per account and ID. `type`
  is `decision` (agreed approach and rationale) or `observation` (evidence-based
  pattern). `created_at` and `updated_at` track content, not flag changes. The
  athlete sets `flagged` for review. The `apply_coach_notes` mutation takes a
  reviewed batch, scopes changes to the authenticated user and preserves flags
  on edits. No version history. See [review workflow](coach.md#coach-notes).
- `journal_entries`: `kind` references `journal_kinds` (trip, illness, injury,
  feeling, life, note), title, optional note, severity 1–5 and optional JSON data.
  Ranges are inclusive. Null `end_date` means ongoing; a single day has equal
  endpoints. Match overlaps, not just entries created within a week.
- `sleep` and `daily_hrv` each have one row per available `calendar_date`.
  Sleep includes bounds, stages, awake time, total, score, resting HR and average
  HRV. Daily HRV includes last night, five-minute high, weekly average, baseline
  bounds, status, feedback and optional readings. `training_readiness` can have
  **multiple** snapshots per date, unique by date and timestamp. Scores, factors,
  acute load and feedback are Garmin estimates. Don't use a later snapshot as
  evidence of how the athlete felt before a workout.

## Plans versus evidence

- `seasons` and `training_blocks` use inclusive Monday `start_week`/`end_week`
  dates. Season description and block intention are text. Blocks reference a
  season and `training_periods` purpose. `training_weeks` is independent, keyed
  by Monday: B base, I intensity, R recovery, S specificity, T taper, G goal.
  Missing means undecided. Moving a block doesn't move calendar records.
- `week_notes` and `week_objectives` use ISO **text** such as `2026-W01`.
  Objectives have optional sport (null = all), metric, positive target and
  optional notes. Distance, GAP distance and elevation use metres, duration
  seconds, sessions counts. `planner_managed=true` denotes a unique Planner cell
  (running distance/gain or strength/mobility duration); null denotes independent
  Calendar rows which can repeat. The coach's four-column summary is a subset.
- `day_plans`: dated intentions, optional sport from `sports`, possibly
  several rows per day. `source` records the original creator: `athlete` for
  dashboard and pre-migration plans, `coach` for new CLI suggestions. Edits and
  moves preserve it. This is attribution, not proof of identity. No completion flag or session link. Compare to recorded
  sessions without assuming adherence. The old `plan_workouts` model was removed.

### Day plan targets (migration 28)

Each day plan needs a nonblank `note` or at least one target. Targets are
independent and nullable. Null means unspecified, not zero.

| Plan field | Meaning | Recorded comparison |
| --- | --- | --- |
| `effort` | Perceived effort, integer 1–5, **not an HR zone** | `activities.effort` (athlete annotation) |
| `duration_min` | Positive whole minutes | `duration_s / 60` |
| `distance_m` | Positive metres, edited in km in Calendar | `distance_m` |
| `elevation_gain_m` | Nonnegative metres of ascent | `elevation_gain_m` |

All sports and unspecified sessions support effort and duration. Running,
hiking, skiing and cycling also support distance and ascent. Swimming supports
distance only in addition to effort and duration. Season and block context
comes from the date. Multiple recordings or plans on the same day can be
ambiguous; never infer adherence from date alone.
