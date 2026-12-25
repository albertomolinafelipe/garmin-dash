import json
from datetime import date, datetime, time
from unittest.mock import Mock

import pytest

import coach
import coach_auth


@pytest.fixture
def api(monkeypatch, tmp_path):
    monkeypatch.setenv("HOME", str(tmp_path))
    monkeypatch.setenv("COACH_AUTH_URL", "https://test.invalid/auth/v1")
    monkeypatch.setattr(coach, "load_dotenv", lambda **kwargs: None)
    monkeypatch.setenv("HASURA_GRAPHQL_URL", "https://test.invalid/graphql")
    monkeypatch.setenv("HASURA_GRAPHQL_ADMIN_SECRET", "secret")
    monkeypatch.delenv("COACH_ALLOW_ADMIN", raising=False)
    monkeypatch.setenv("COACH_ACCESS_TOKEN", "token")
    post = Mock()
    post.return_value.status_code = 200
    monkeypatch.setattr(coach.requests, "post", post)
    return post


def run(api, capsys, command, *responses):
    api.return_value.json.side_effect = [{"data": data} for data in responses]
    assert coach.main(command.split()) == 0
    for call in api.call_args_list:
        assert call.kwargs["json"]["query"].strip().startswith("query ")
        assert call.kwargs["headers"] == {
            "Authorization": "Bearer token",
        }
        assert not call.kwargs["allow_redirects"]
    return json.loads(capsys.readouterr().out)


def goal(target, managed: bool | None = True):
    return {
        "week": "2026-W01",
        "sport": "running",
        "metric": "distance",
        "target": target,
        "planner_managed": managed,
    }


def test_history(api, capsys):
    start = datetime.combine(date(2025, 12, 29), time.min).astimezone().isoformat()

    def activity(kind, subtype=None):
        return {
            "start_time": start,
            "activity_type": kind,
            "subtype": subtype,
            "distance_m": 5200,
            "elevation_gain_m": 410,
            "duration_s": 1800,
        }

    data = run(
        api,
        capsys,
        "history --date 2026-01-01 --weeks 2",
        {
            "activities": [
                activity("trail_running"),
                activity("yoga"),
                activity("strength_training"),
                activity("strength_training", "board"),
            ],
            "week_objectives": [goal("15000", False), goal(10000, False)],
        },
    )
    empty, current = data["weeks"]
    assert empty["sessions"] == 0 and "targets" not in empty
    assert current["week"] == "2026-W01"
    assert current["targets"] == {"distance_km": 25}
    assert current["calendar_managed"] == ["distance_km"]
    assert current["actual"] == {
        "distance_km": 5.2,
        "elevation_m": 410,
        "running_min": 30,
        "mobility_min": 30,
        "strength_min": 30,
        "climbing_min": 30,
        "other_min": 0,
    }
    variables = api.call_args.kwargs["json"]["variables"]
    assert variables["weeks"] == ["2025-W52", "2026-W01"]
    assert variables["end"].startswith("2026-01-02T00:00:00")


def test_season(api, capsys):
    season = {
        "start_week": "2025-12-29",
        "end_week": "2026-01-05",
        "training_blocks": [],
    }
    result = run(
        api,
        capsys,
        "season --date 2026-01-04",
        {"seasons": [season]},
        {
            "training_weeks": [{"start_week": "2025-12-29", "week_type": "R"}],
            "week_objectives": [goal(20500)],
        },
    )
    assert api.call_args_list[0].kwargs["json"]["variables"] == {"monday": "2025-12-29"}
    first, last = result["weeks"]
    assert first["type"] == "R" and first["targets"] == {"distance_km": 20.5}
    assert last == {"week": "2026-W02", "start": "2026-01-05", "type": None}


def test_no_season(api, capsys):
    assert run(api, capsys, "season", {"seasons": []}) == {"season": None}
    assert api.call_count == 1


def test_recovery(api, capsys):
    result = run(
        api,
        capsys,
        "recovery --date 2026-01-01 --days 2",
        {
            "sleep": [{"calendar_date": "2026-01-01", "total_sleep_s": 25000}],
            "daily_hrv": [],
            "training_readiness": [{"calendar_date": "2026-01-01", "score": 60}],
        },
    )
    assert result["days"] == {
        "2025-12-31": {},
        "2026-01-01": {
            "sleep": {"total_sleep_s": 25000},
            "training_readiness": {"score": 60},
        },
    }


def test_races(api, capsys):
    races = {
        "races": [
            {"name": "Peak", "priority": "A"},
            {"name": "Trail", "priority": None},
        ]
    }
    assert run(api, capsys, "races --date 2026-01-01", races) == races
    assert "priority" in api.call_args.kwargs["json"]["query"]
    assert api.call_args.kwargs["json"]["variables"] == {"date": "2026-01-01"}


def test_no_implicit_admin_or_partial_results(api, capsys, monkeypatch):
    monkeypatch.delenv("COACH_ACCESS_TOKEN")
    assert coach.main(["races"]) == 1
    api.assert_not_called()
    monkeypatch.setenv("COACH_ALLOW_ADMIN", "1")
    assert coach.main(["races"]) == 1
    api.assert_not_called()
    monkeypatch.setenv("COACH_ACCESS_TOKEN", "token")
    api.return_value.json.return_value = {
        "data": {"races": []},
        "errors": [{"message": "secret"}],
    }
    assert coach.main(["races"]) == 1
    assert api.call_args.kwargs["headers"] == {
        "Authorization": "Bearer token",
    }
    output = capsys.readouterr()
    assert not output.out and "secret" not in output.err


def test_legacy_objectives_are_read_only(api, capsys):
    row = goal(10000)
    del row["planner_managed"]
    api.return_value.json.side_effect = [
        {
            "errors": [
                {
                    "message": "field 'planner_managed' not found in type: 'week_objectives'"
                }
            ]
        },
        {"data": {"activities": [], "week_objectives": [row]}},
    ]
    assert coach.main(["objectives", "--date", "2025-12-31"]) == 0
    assert "planner_managed" not in api.call_args.kwargs["json"]["query"]
    week = json.loads(capsys.readouterr().out)["weeks"][0]
    assert week["remaining"] == {"distance_km": 10}
    assert week["calendar_managed"] == ["distance_km"]


def test_schedule(api, capsys):
    run(api, capsys, "schedule --date 2025-12-31 --days 2", {"day_plans": []})
    assert "note source" in api.call_args.kwargs["json"]["query"]
    assert api.call_args.kwargs["json"]["variables"] == {
        "start": "2025-12-31",
        "end": "2026-01-01",
    }


@pytest.fixture
def plan(tmp_path):
    path = tmp_path / "plan.json"
    doc = {
        "season": {
            "name": "Spring",
            "start_week": "2025-12-29",
            "end_week": "2026-01-12",
        },
        "blocks": [
            {
                "name": "Base work",
                "period": "Base",
                "start_week": "2025-12-29",
                "end_week": "2026-01-05",
            }
        ],
        "weeks": [
            {
                "start": "2025-12-29",
                "type": "B",
                "strength_min": 35,
                "distance_km": 12.5,
            }
        ],
        "days": [{"date": "2026-01-18", "sport": "running", "note": "Easy 30 minutes"}],
    }
    catalog = {
        "seasons": [],
        "sports": [{"value": "mobility"}, {"value": "running"}],
        "training_periods": [{"id": 1, "name": "Base"}],
    }
    state = {
        "training_blocks": [],
        "week_objectives": [],
        "training_weeks": [],
        "day_plans": [],
    }

    def apply(confirm=None, endpoint="https://test.invalid/graphql"):
        path.write_text(json.dumps(doc))
        query = Mock(
            side_effect=[
                catalog,
                state,
                {f"op{i}": {"affected_rows": 1} for i in range(4)},
            ]
        )
        result = coach.apply_plan(path, confirm, query, endpoint)
        return result, query.call_args_list

    return doc, catalog, state, apply


def test_apply_one_transaction(plan):
    doc, _, _, apply = plan
    preview, calls = apply()
    assert preview["dry_run"] and all(c.args[0].startswith("query ") for c in calls)
    result, calls = apply(preview["confirm"])
    assert not result["dry_run"] and result["changes"] == preview["changes"]
    assert len(calls) == 3
    mutation, variables = calls[-1].args
    assert mutation.startswith("mutation Apply") and "Easy 30 minutes" not in mutation
    assert variables["v0"][0]["training_blocks"]["data"][0]["period_id"] == 1
    assert {r["target"] for r in variables["v2"]} == {12500, 2100}
    assert variables["v3"] == [{**doc["days"][0], "source": "coach"}]
    assert preview["changes"][-1]["after"]["source"] == "coach"


def test_revalidate_snapshot(plan):
    doc, _, state, apply = plan
    preview, _ = apply()
    with pytest.raises(coach.CoachError, match="Preview again"):
        apply(preview["confirm"], "https://other.invalid/graphql")
    doc["weeks"][0]["type"] = "R"
    with pytest.raises(coach.CoachError, match="Preview again"):
        apply(preview["confirm"])
    doc["weeks"][0]["type"] = "B"
    state["week_objectives"] = [goal(17000)]
    with pytest.raises(coach.CoachError, match="Preview again"):
        apply(preview["confirm"])


@pytest.mark.parametrize(
    ("field", "value"),
    [
        ("type", "X"),
        ("distance_km", 0),
        ("distance_km", True),
        ("strength_min", -2),
        ("start", "2025-12-30"),
        ("start", "2026-01-19"),
        ("distance", 12),
    ],
)
def test_invalid_week(plan, field, value):
    doc, _, _, apply = plan
    doc["weeks"][0][field] = value
    with pytest.raises(coach.CoachError):
        apply()


def test_guards(plan):
    doc, catalog, state, apply = plan
    doc["blocks"].append(doc["blocks"][0])
    with pytest.raises(coach.CoachError, match="overlap"):
        apply()
    doc["blocks"].pop()
    state["week_objectives"] = [goal(12300, None)]
    with pytest.raises(coach.CoachError, match="Calendar"):
        apply()
    catalog["sports"] = []
    with pytest.raises(coach.CoachError, match="migrations"):
        apply()


def test_patch_existing_and_clear_only_explicit_targets(plan):
    doc, catalog, state, apply = plan
    catalog["seasons"] = [{"id": 1, **doc["season"]}]
    state["week_objectives"] = [goal(12500)]
    state["training_weeks"] = [{"start_week": "2025-12-29", "week_type": "B"}]
    doc.clear()
    doc.update(season={"id": 1}, weeks=[{"start": "2025-12-29", "distance_km": 12.5}])
    preview, _ = apply()
    assert preview["confirm"] is None and not preview["changes"]
    doc["weeks"][0]["distance_km"] = None
    preview, _ = apply()
    assert preview["changes"] == [
        {"week": "2026-W01", "field": "distance_km", "before": 12.5, "after": None}
    ]


def test_duplicate_fields_rejected_before_request(api, tmp_path):
    path = tmp_path / "duplicate.json"
    path.write_text('{"season":{"id":1,"id":2}}')
    assert coach.main(["apply", str(path)]) == 1
    api.assert_not_called()


def session(label="first"):
    return {
        "user": {"roles": ["user", "me"], "defaultRole": "user"},
        "accessToken": label + "-jwt",
        "refreshToken": label + "-refresh",
        "accessTokenExpiresIn": 900,
    }


def interactive(monkeypatch):
    monkeypatch.delenv("COACH_ACCESS_TOKEN")
    monkeypatch.delenv("COACH_AUTH_URL")
    monkeypatch.setenv(
        "HASURA_GRAPHQL_URL", "https://fixture.hasura.eu-central-1.nhost.run/v1/graphql"
    )
    monkeypatch.setattr(coach_auth.sys.stdin, "isatty", lambda: True)
    answers = iter(["coach@example.invalid", "123456"])
    monkeypatch.setattr("builtins.input", lambda: next(answers))


def test_persistent_session(api, monkeypatch, capsys, tmp_path):
    interactive(monkeypatch)
    auth = "https://fixture.auth.eu-central-1.nhost.run/v1"
    api.return_value.json.side_effect = [
        {"session": session()},
        {"data": {"races": []}},
        session("next"),
        {"data": {"races": []}},
    ]
    assert coach.main(["login"]) == 0
    send, verify = api.call_args_list
    assert send.args[0] == auth + "/signin/otp/email"
    assert verify.args[0] == auth + "/signin/otp/email/verify"
    assert verify.kwargs["json"] == {"email": "coach@example.invalid", "otp": "123456"}
    (path,) = tmp_path.glob(".config/garmin-coach/*.json")
    assert path.stat().st_mode & 0o777 == 0o600
    assert path.parent.stat().st_mode & 0o777 == 0o700
    assert coach.main(["races"]) == 0
    assert api.call_args.kwargs["headers"] == {
        "Authorization": "Bearer first-jwt",
    }
    data = json.loads(path.read_text())
    data["expires"] = 0
    path.write_text(json.dumps(data))
    assert coach.main(["races"]) == 0
    refresh = api.call_args_list[-2]
    assert refresh.args[0] == auth + "/token"
    assert refresh.kwargs["json"] == {"refreshToken": "first-refresh"}
    assert api.call_args.kwargs["headers"] == {
        "Authorization": "Bearer next-jwt",
    }
    assert coach.main(["logout"]) == 0
    assert api.call_args.args[0] == auth + "/signout"
    assert api.call_args.kwargs["json"] == {"refreshToken": "next-refresh"}
    assert not path.exists()
    assert all(not c.kwargs["allow_redirects"] for c in api.call_args_list)
    out, err = capsys.readouterr()
    for private in ["-jwt", "-refresh", "123456", "coach@example.invalid"]:
        assert private not in out + err


def test_refuses_incomplete_session(api, monkeypatch, tmp_path):
    interactive(monkeypatch)
    api.return_value.json.return_value = {"session": {"accessToken": "incomplete"}}
    assert coach.main(["login"]) == 1
    assert not list(tmp_path.glob(".config/garmin-coach/*.json"))


def test_session_does_not_cross_projects(api, monkeypatch):
    interactive(monkeypatch)
    api.return_value.json.return_value = {"session": session()}
    assert coach.main(["login"]) == 0
    monkeypatch.setenv(
        "HASURA_GRAPHQL_URL",
        "https://different.hasura.eu-central-1.nhost.run/v1/graphql",
    )
    assert coach.main(["catalog"]) == 1
    assert api.call_count == 2


def test_read_profile(api, capsys):
    assert run(api, capsys, "profile", {"athlete_profiles": []}) == {"about": ""}
    assert run(
        api, capsys, "profile", {"athlete_profiles": [{"about": "## Goals"}]}
    ) == {"about": "## Goals"}


def test_updates(api, capsys):
    data = {"updates": [{"id": 3, "date": "2026-01-02", "body": "**Mountains**"}]}
    assert run(api, capsys, "updates", data) == data
    request = api.call_args.kwargs["json"]
    assert request["variables"] == {"where": {}, "limit": 5, "offset": 0}
    assert "order_by: [{date: desc}, {id: desc}]" in request["query"]
    run(
        api,
        capsys,
        "updates --limit 10 --offset 5 --since 2026-01-02 --search 20%_grade",
        data,
    )
    assert api.call_args.kwargs["json"]["variables"] == {
        "where": {"date": {"_gte": "2026-01-02"}, "body": {"_ilike": r"%20\%\_grade%"}},
        "limit": 10,
        "offset": 5,
    }


def recorded(identifier=1, day=1, sport="trail_running", subtype=None):
    start = datetime.combine(date(2026, 1, day), time(10)).astimezone()
    return {
        "id": identifier,
        "start_time": start.isoformat(),
        "activity_type": sport,
        "subtype": subtype,
        "distance_m": 12000,
        "duration_s": 3600,
        "elevation_gain_m": 500,
    }


def test_past_races_join_only_unambiguous_local_days(api, capsys):
    races = [{"date": f"2026-01-0{i}", "distance_m": 13000} for i in (3, 2, 1)]
    result = run(
        api,
        capsys,
        "races --past --date 2026-01-04 --offset 2",
        {"races": races},
        {"activities": [recorded(4, 3), recorded(5, 3), recorded(7, 1)]},
    )
    ambiguous, missing, matched = result["races"]
    assert ambiguous["match"] == "ambiguous" and ambiguous["candidate_ids"] == [4, 5]
    assert missing["match"] == "missing" and missing["performance"] is None
    assert matched["match"] == "same_day" and matched["distance_m"] == 13000
    assert matched["performance"]["distance_m"] == 12000
    assert matched["performance"]["local_date"] == "2026-01-01"
    assert api.call_count == 2
    request = api.call_args_list[0].kwargs["json"]["variables"]
    assert request == {
        "where": {"date": {"_lt": "2026-01-04"}},
        "order": "desc",
        "offset": 2,
        "limit": 20,
    }
    days = api.call_args.kwargs["json"]["variables"]["where"]["_or"]
    assert len(days) == 3
    assert days[-1]["start_time"]["_lt"].startswith("2026-01-04T00:00:00")
    assert "samples_synced_at notes" in api.call_args.kwargs["json"]["query"]


def test_detail_and_empty_race_list(api, capsys):
    result = run(
        api,
        capsys,
        "race 9",
        {"race": {"id": 9, "date": "2026-01-01"}},
        {"activities": [recorded()]},
    )
    assert result["race"]["performance"]["id"] == 1
    api.reset_mock()
    assert run(api, capsys, "races --performances --limit 20", {"races": []}) == {
        "races": []
    }
    assert (
        api.call_count == 1
        and api.call_args.kwargs["json"]["variables"]["order"] == "asc"
    )


def test_session_filters_and_literal_search(api, capsys):
    run(
        api,
        capsys,
        "annotations --from 2026-01-01 --to 2026-01-02 --search 20%_ --min-distance 10 --subtype trail --limit 3",
        {"activities": []},
    )
    body = api.call_args.kwargs["json"]
    where = body["variables"]["where"]
    assert where["start_time"]["_lt"].startswith("2026-01-03T00:00:00")
    assert where["distance_m"] == {"_gte": 10000} and where["subtype"] == {
        "_eq": "trail"
    }
    assert where["_and"][0]["_or"][1]["notes"]["_ilike"] == r"%20\%\_%"
    assert {"effort": {"_is_null": False}} in where["_and"][1]["_or"]
    assert "20%" not in body["query"] and "strength_exercises" in body["query"]


def test_filter_before_pagination(api, capsys):
    first = [recorded(sport="cycling")] * 199 + [
        recorded(2, sport="strength_training", subtype="board")
    ]
    second = [recorded(3), recorded(4, sport="bouldering")]
    data = run(
        api,
        capsys,
        "activities --sport climbing --offset 1 --limit 1",
        {"activities": first},
        {"activities": second},
    )
    assert [r["id"] for r in data["activities"]] == [4]
    assert api.call_args.kwargs["json"]["variables"]["offset"] == 200


def test_weekly_multisport_and_strength(api, capsys):
    rows = [
        recorded(sport=s)
        for s in [
            "backcountry_skiing",
            "walking",
            "cycling",
            "lap_swimming",
            "strength_training",
        ]
    ]
    history = run(
        api,
        capsys,
        "history --date 2026-01-01 --weeks 1",
        {"activities": rows, "week_objectives": []},
    )["weeks"][0]
    assert history["actual"]["distance_km"] == 0
    assert set(history["by_sport"]) == {
        "skiing",
        "hiking",
        "cycling",
        "swimming",
        "strength",
    }
    assert history["by_sport"]["skiing"] == {
        "sessions": 1,
        "minutes": 60,
        "distance_km": 12,
        "elevation_m": 500,
    }
    assert len(run(api, capsys, "strength", {"activities": rows})["activities"]) == 1
    assert "strength_exercises" in api.call_args.kwargs["json"]["query"]
    run(
        api,
        capsys,
        "weekly --date 2026-01-01 --weeks 2",
        {"week_notes": [], "week_objectives": []},
    )
    assert api.call_args.kwargs["json"]["variables"]["weeks"] == [
        "2026-W01",
        "2025-W52",
    ]


def test_journal_overlap_and_search(api, capsys):
    run(
        api,
        capsys,
        "journal --weeks 1 --to 2026-01-03 --kind injury --search knee",
        {"journal_entries": []},
    )
    where = api.call_args.kwargs["json"]["variables"]["where"]
    assert where["start_date"] == {"_lte": "2026-01-03"}
    assert where["_or"] == [
        {"end_date": {"_is_null": True}},
        {"end_date": {"_gte": "2025-12-28"}},
    ]
    assert where["kind"] == {"_eq": "injury"}
    assert where["_and"][0]["_or"][0]["title"] == {"_ilike": "%knee%"}


def test_fit_analysis_and_stream_page(api, capsys):
    points = [
        {"elapsed_s": t, "distance_m": d, "hr": hr}
        for t, d, hr in [
            (0, 0, 120),
            (30, 500, None),
            (90, 1000, 150),
            (200, 1400, 170),
            (260, 2200, 140),
        ]
    ]
    data = run(
        api,
        capsys,
        "activity 1 --zones --splits --streams --limit 1 --offset 1",
        {"activity": {**recorded(), "gap": {"gap_ratio": "1.25"}}},
        {"samples": points},
    )
    assert data["activity"]["gap_distance_m"] == 15000
    assert data["samples"] == points[1:2]
    assert data["zones"] == {
        "boundaries_bpm": [120, 140, 160, 170],
        "seconds": [0, 30, 0, 0, 60],
        "excluded_s": 170,
        "valid_s": 90,
    }
    assert [i["elapsed_s"] for i in data["splits"]["intervals"]] == [90, 155, 15]
    assert "geom" not in api.call_args.kwargs["json"]["query"]
    assert api.call_count == 2


def test_zones_separate_sessions_and_missing_hr(api, capsys):
    data = run(
        api,
        capsys,
        "zones --bands 100,110,120,130 --to 2026-01-01",
        {"activities": [recorded(), recorded(2), recorded(3, sport="walking")]},
        {"samples": [{"elapsed_s": 0, "hr": 130}, {"elapsed_s": 10, "hr": 130}]},
        {"samples": []},
    )
    assert data["seconds"] == [0, 0, 0, 0, 10] and data["sessions_with_hr"] == 1
    assert data["sessions"] == 2 and data["start"] == "2025-12-26"
    assert api.call_count == 3


@pytest.mark.parametrize(
    "points",
    [[], [{"elapsed_s": 0, "distance_m": 50}, {"elapsed_s": 1, "distance_m": 1}]],
)
def test_no_invented_splits(api, capsys, points):
    data = run(
        api,
        capsys,
        "activity 1 --splits",
        {"activity": recorded()},
        {"samples": points},
    )
    assert "unavailable" in data["splits"]


def test_gear_and_routes(api, capsys):
    shoe = {
        "starting_km": "3.5",
        "activities_aggregate": {
            "aggregate": {"count": 2, "sum": {"distance_m": 23000}}
        },
    }
    assert (
        run(api, capsys, "shoes", {"shoes": [shoe]})["shoes"][0]["lifetime_km"] == 26.5
    )
    run(api, capsys, "segment 9 --offset 10", {"segment": {"id": 9, "efforts": []}})
    assert api.call_args.kwargs["json"]["variables"] == {
        "id": 9,
        "offset": 10,
        "limit": 20,
    }
    run(api, capsys, "segments", {"segments": []})
    run(api, capsys, "trends", {"gap_curve": [], "gap_trend": []})


@pytest.mark.parametrize(
    "command",
    [
        "annotations --offset -1",
        "activities --min-distance nan",
        "journal --from 2026-01-01 --to 2025-01-01",
        "zones --weeks 13",
    ],
)
def test_invalid_read_before_request(api, command):
    assert coach.main(command.split()) == 1
    api.assert_not_called()


@pytest.mark.parametrize("source", ["athlete", "coach"])
def test_edit_day_plan_preserves_original_source(plan, source):
    doc, _, state, apply = plan
    state["day_plans"] = [{**doc["days"][0], "id": 17, "source": source}]
    doc["days"] = [{"id": 17, "note": "Easy 40 minutes"}]
    preview, _ = apply()
    _, calls = apply(preview["confirm"])
    mutation, variables = calls[-1].args
    assert "update_day_plans_by_pk" in mutation
    assert variables["v4"] == {"note": "Easy 40 minutes"}
    doc["days"][0]["source"] = "coach"
    with pytest.raises(coach.CoachError, match="Allowed fields"):
        apply()


def test_legacy_schedule_is_read_only(api, capsys):
    error = {"errors": [{"message": "field 'source' not found in type: 'day_plans'"}]}
    api.return_value.json.side_effect = [
        error,
        {"data": {"day_plans": [{"id": 2}]}},
        error,
    ]
    assert coach.main(["schedule"]) == 0
    assert json.loads(capsys.readouterr().out)["day_plans"] == [
        {"id": 2, "source": "athlete"}
    ]
    assert "source" not in api.call_args.kwargs["json"]["query"]
    with pytest.raises(coach.CoachError, match="migration 27"):
        coach.query(coach.STATE, {})


def test_standalone_days_preview_confirm_and_revalidate(tmp_path):
    days = [
        {"date": "2027-03-16", "note": "Rest"},
        {"date": "2026-12-30", "sport": "running", "note": "Easy"},
    ]
    path = tmp_path / "days.json"
    path.write_text(json.dumps({"days": days}))
    state = {"sports": [{"value": "running"}], "day_plans": []}
    query = Mock(
        side_effect=[state, state, {"op0": {"affected_rows": 2}}, state, state]
    )
    preview = coach.apply_plan(path, None, query, "test")
    query.assert_called_once_with(
        coach.DAY_STATE, {"dates": ["2026-12-30", "2027-03-16"]}
    )
    assert "season" not in coach.DAY_STATE
    assert [c["after"] for c in preview["changes"]] == [
        {**d, "source": "coach"} for d in days
    ]
    token = preview["confirm"]
    result = coach.apply_plan(path, token, query, "test")
    assert not result["dry_run"]
    mutation, variables = query.call_args.args
    assert "insert_day_plans" in mutation and "season" not in mutation
    assert variables["v0"] == [{**d, "source": "coach"} for d in days]
    state["day_plans"] = [
        {
            "id": 1,
            "date": days[0]["date"],
            "note": "Other",
            "sport": None,
            "source": "athlete",
        }
    ]
    with pytest.raises(coach.CoachError, match="Preview again"):
        coach.apply_plan(path, token, query, "test")
    state["day_plans"][0]["note"] = "Rest"
    with pytest.raises(coach.CoachError, match="Duplicate day plan"):
        coach.apply_plan(path, None, query, "test")


@pytest.mark.parametrize(
    "doc",
    [
        {"days": []},
        {"days": [{"note": "Rest"}]},
        {"days": [{"date": "2027-01-02", "note": "Rest", "id": 1}]},
        {"weeks": [], "days": [{"date": "2027-01-02", "note": "Rest"}]},
    ],
)
def test_invalid_standalone_days(tmp_path, doc):
    path = tmp_path / "days.json"
    path.write_text(json.dumps(doc))
    query = Mock()
    with pytest.raises(coach.CoachError):
        coach.apply_plan(path, None, query, "test")
    query.assert_not_called()


def test_day_targets_preview_and_edit(plan):
    doc, _, state, apply = plan
    day = {
        "date": "2026-01-02",
        "sport": "running",
        "effort": 3,
        "duration_min": 50,
        "distance_m": 8200.5,
        "elevation_gain_m": 0,
    }
    doc["days"] = [day]
    preview, _ = apply()
    _, calls = apply(preview["confirm"])
    assert calls[-1].args[1]["v3"] == [{**day, "source": "coach"}]
    state["day_plans"] = [{**day, "id": 4, "note": "Keep easy", "source": "athlete"}]
    doc["days"] = [{"id": 4, "note": None, "duration_min": 60}]
    preview, _ = apply()
    assert preview["changes"][-1]["after"] == {"note": None, "duration_min": 60}
    state["day_plans"][0]["effort"] = 4
    with pytest.raises(coach.CoachError, match="Preview again"):
        apply(preview["confirm"])


def test_standalone_swim_and_duplicate_targets(tmp_path):
    path = tmp_path / "days.json"
    day = {"date": "2026-01-01", "sport": "swimming", "distance_m": 500}
    state = {"day_plans": [dict(day, id=1)], "sports": [{"value": "swimming"}]}
    query = Mock(return_value=state)
    path.write_text(json.dumps({"days": [day]}))
    with pytest.raises(coach.CoachError, match="Duplicate"):
        coach.apply_plan(path, None, query, "test")
    path.write_text(json.dumps({"days": [dict(day, distance_m=800)]}))
    assert coach.apply_plan(path, None, query, "test")["confirm"]
    state["legacy_day_plans"] = True
    with pytest.raises(coach.CoachError, match="migration 28"):
        coach.apply_plan(path, None, query, "test")


@pytest.mark.parametrize(
    "bad",
    [
        {},
        {"effort": True},
        {"effort": 0},
        {"effort": 6},
        {"duration_min": 0},
        {"duration_min": 1.5},
        {"distance_m": 20},
        {"sport": "mobility", "distance_m": 200},
        {"sport": "running", "distance_m": 0},
        {"sport": "running", "elevation_gain_m": -1},
        {"sport": "swimming", "elevation_gain_m": 20},
    ],
)
def test_invalid_day_targets(plan, bad):
    doc, catalog, _, apply = plan
    catalog["sports"].append({"value": "swimming"})
    doc["days"] = [{"date": "2026-01-01", **bad}]
    with pytest.raises(coach.CoachError):
        apply()


def test_pre28_schedule_preserves_source(api, capsys):
    api.return_value.json.side_effect = [
        {"errors": [{"message": "field 'effort' not found in type: 'day_plans'"}]},
        {"data": {"day_plans": [{"source": "coach", "note": "Easy"}]}},
    ]
    assert coach.main(["schedule"]) == 0
    assert json.loads(capsys.readouterr().out)["day_plans"][0]["source"] == "coach"
    assert (
        "source" in api.call_args.kwargs["json"]["query"]
        and "effort" not in api.call_args.kwargs["json"]["query"]
    )
