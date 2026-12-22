import base64
import json
from unittest.mock import Mock

import pytest

import coach
from garmin_sync.coach_notes import compile_recap

NOTE = {
    "id": 4,
    "type": "decision",
    "title": "Base",
    "body": "Easy runs",
    "flagged": True,
    "created_at": "2026-01-02",
    "updated_at": "2026-01-03",
}
ADD = {
    "op": "add",
    "type": "observation",
    "title": "Recovery",
    "body": "**Rest** helps.",
}


def test_filtered_notes(monkeypatch, capsys):
    query = Mock(return_value={"notes": [NOTE]})
    monkeypatch.setattr(coach, "query", query)
    assert (
        coach.main(
            [
                "notes",
                "--type",
                "decision",
                "--flagged",
                "--search",
                "10%",
                "--limit",
                "3",
            ]
        )
        == 0
    )
    assert json.loads(capsys.readouterr().out) == {"notes": [NOTE]}
    doc, variables = query.call_args.args
    assert "flagged:desc" in doc and "10%" not in doc
    assert variables["limit"] == 3
    assert variables["where"] == {
        "flagged": {"_eq": True},
        "type": {"_eq": "decision"},
        "_or": [{k: {"_ilike": r"%10\%%"}} for k in ("title", "body")],
    }


@pytest.fixture
def recap(monkeypatch, capsys, tmp_path):
    state = {
        "notes": [NOTE],
        "account": "a",
        "endpoint": "https://example.invalid",
        "patch": [ADD, {"op": "edit", "id": 4, "body": "Longer easy runs"}],
    }
    path = tmp_path / "notes.json"
    writes = []

    def credentials():
        data = json.dumps({"sub": state["account"]}).encode()
        return state["endpoint"], {
            "Authorization": "Bearer test."
            + base64.urlsafe_b64encode(data).decode()
            + ".test"
        }

    def query(doc, variables, *, connection):
        assert connection == credentials()
        if doc.startswith("query "):
            return {"notes": state["notes"]}
        assert doc.startswith("mutation ") and "apply_coach_notes" in doc
        assert "Easy runs" not in doc and "Rest" not in doc
        writes.append(variables)
        return {"saved": [{"id": i} for i, _ in enumerate(variables["changes"])]}

    monkeypatch.setattr(coach, "credentials", credentials)
    monkeypatch.setattr(coach, "query", query)

    def run(token=None):
        path.write_text(json.dumps(state["patch"]))
        args = ["notes", "apply", str(path)]
        if token:
            args += ["--confirm", token]
        code = coach.main(args)
        out = capsys.readouterr()
        if code:
            assert not out.out and "Preview again" in out.err
            return None
        return json.loads(out.out)

    return state, writes, run


def test_confirmed_recap(recap):
    _, writes, run = recap
    preview = run()
    assert not writes and preview["dry_run"]
    assert preview["changes"][1]["before"]["body"] == "Easy runs"
    assert preview["changes"][1]["flagged"] is True
    assert not run(preview["confirm"])["dry_run"]
    assert writes == [
        {
            "expected": [{"id": 4, "updated_at": "2026-01-03", "flagged": True}],
            "changes": [
                ADD,
                {
                    "op": "edit",
                    "id": 4,
                    "body": "Longer easy runs",
                    "title": "Base",
                    "type": "decision",
                },
            ],
        }
    ]


@pytest.mark.parametrize("field", ["account", "endpoint", "patch", "notes"])
def test_changed_approval_invalid(recap, field):
    state, writes, run = recap
    state.update(notes=[], patch=[ADD])
    token = run()["confirm"]
    state[field] = {
        "account": "b",
        "endpoint": "other",
        "patch": [{**ADD, "title": "Other"}],
        "notes": [NOTE],
    }[field]
    assert run(token) is None and not writes


def test_flag_change_invalidates_and_remove_is_explicit(recap):
    state, writes, run = recap
    state["patch"] = [{"op": "remove", "id": 4}]
    preview = run()
    assert preview["changes"][0]["after"] is None
    state["notes"] = [{**NOTE, "flagged": False}]
    assert run(preview["confirm"]) is None and not writes
    run(run()["confirm"])
    assert writes[0]["changes"] == state["patch"]


def test_no_change_no_confirmation(recap):
    state, writes, run = recap
    state["patch"] = [{"op": "edit", "id": 4, "body": "Easy runs"}]
    assert run() == {"changes": [], "dry_run": True, "confirm": None} and not writes


@pytest.mark.parametrize(
    "items",
    [
        [{**ADD, "type": "question"}],
        [{**ADD, "title": "  "}],
        [{**ADD, "flagged": False}],
        [ADD, ADD],
        [{"op": "edit", "id": 5}],
        [{"op": "edit", "id": 4, "flagged": False}],
        [{"op": "remove", "id": 4}] * 2,
        [],
    ],
)
def test_invalid_recap(items):
    with pytest.raises(coach.CoachError):
        compile_recap(items, [NOTE])
