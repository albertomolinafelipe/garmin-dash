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
    assert variables["v3"] == doc["days"]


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
