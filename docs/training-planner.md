# Training Planner — product design

**Draft for review · No implementation yet**

Plan a season around what each block is meant to achieve. Sketch the whole season without deciding every number, then fill in one block at a time. The Planner is where you set weekly objectives; the Calendar shows those objectives alongside what you actually did.

## Planning model

- **Plan and season mean the same thing.** A season groups blocks. There is no separate annual hierarchy.
- **A block has one intention.** Choose a reusable block type, add free text and select consecutive weeks. The intention determines the length, not a four-week template. Blocks cannot overlap. Weeks can remain unassigned. Recovery is a separate block, even if it lasts only one week.
- **A mark describes an objective’s direction within a block.** Pick from a fixed vocabulary, initially proposed as *steady*, *ramp up* and *reduce*. A mark never fills, changes or validates a number.
- **Targets are always weekly.** No block totals, redistribution or credit carried between weeks. A blank means undecided, not zero, missed or completed.

## A season in use

Open Planner to see week cards grouped visually by block. Select unassigned weeks to create a block, or open an existing block to edit its grid. Races appear in the week they occur, even in a gap.

| Weeks | Block | Intention |
| --- | --- | --- |
| 12–14 | Aerobic base | Build running volume while keeping climbing steady. |
| 15 | Recovery | Reduce load before the next build. |
| 16–20 | Mountain endurance | Extend sustained climbs. |
| 21 | Unassigned | Travel dates uncertain. |

Inside **Aerobic base**, each row is an objective and each column is a week:

| Objective | Mark | W12 | W13 | W14 |
| --- | --- | ---: | ---: | ---: |
| Running distance (km) | Ramp up | 40 | 45 | — |
| Running ascent (m) | Steady | 900 | 900 | — |
| Strength (min, minimum) | Steady | 60 | 60 | 60 |
| Mobility (sessions) | Steady | 2 | 2 | 2 |

Week 14 already has strength and mobility objectives. Running remains open. Entering 43 km later is valid even though the mark says *ramp up*. Doing 120 minutes of strength in week 12 does not satisfy week 13.

## Delivery phases

### 1 · Sketch a season

Add a Planner page with week cards, season creation, reusable block types, free-text intentions and week selection. Show existing races by date. Support creating, editing and resizing blocks while preserving gaps and preventing overlaps.

**Review:** Recreate the example season, including its one-week recovery block. Verify a block can cross a month or year boundary without duplicating weeks. Existing Calendar data stays untouched.

### 2 · Set weekly objectives and connect the Calendar

Add the block grid, fixed marks and optional weekly values. Start with the existing calendar metrics: distance, ascent, duration and session count by sport. Add Mobility as a sport throughout the dashboard. Classify Garmin Yoga as Mobility, including historical activities, without rewriting the source activity type.

Use the existing weekly objectives for Calendar progress. A planner-managed target has one editing path through Planner. Preserve existing standalone objectives; never silently replace them or double-count a conflicting target.

**Review:** Save the example grid twice without duplicating objectives. Change a target, clear another and check the Calendar. Verify blank weeks stay blank and a past Yoga activity counts toward Mobility.

**First usable release:** stop here and try planning a real season before expanding the feature set.

### 3 · Support richer weekly goals

Add single-session targets (one run of at least two hours), intensity goals (80% easy running), scheduling goals (run on consecutive days) and manual checklist items (practice fueling). Evaluate automatically where the data supports it. Allow a manual override and distinguish it from the calculated result. Missing evidence should not silently become failure.

**Review:** Two one-hour runs must not satisfy a two-hour long run. Check a manual item, override an automatic result and return to the calculated result.

### 4 · Plan around races and daily sessions

Add race creation and editing from Planner using the same race records as Calendar. Connect weekly objectives to daily workout outlines using the existing daily plans. Keep the distinction between a suggested session, a scheduled workout and a recorded activity.

**Review:** Edit a race once and see the same date in both views. Schedule a workout without increasing actual progress until an activity is recorded.

### Later · Revisit history and AI separately

- **Plan history:** retain the original idea of comparing the initial plan, changes and actual training. Defer decisions about snapshots, revisions and restoration. The first release does not promise retrospective version history.
- **AI assistance:** after the core planner works, allow an agent to read training context and create planning content. The Markdown book defines the training method. Daily suggestions should reflect an editable profile field describing current location and available terrain, routes or facilities. For example, “Madrid; flat routes nearby, mountain access Saturday only.” Defer agent workflows, permissions and book integration until then.

## Proposed defaults for review

These are starting points, not settled requirements:

- Use a continuous grid of ISO weeks with month labels. Each week appears once.
- Save a block to update its Calendar objectives; no separate publishing step initially. Clearing a previously saved target removes only its planner-managed objective.
- Keep daily workout editing on Calendar initially. Link planner-managed weekly objectives back to their block. Leave standalone objectives editable until a migration path is agreed.
- Treat months as navigation, not another objective period. Revisit monthly intentions and race priorities only if needed after trying the season view.
