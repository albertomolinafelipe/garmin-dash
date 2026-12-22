"""Read an athlete's durable coaching memory or preview and confirm a recap."""

import base64
import hashlib
import json
from pathlib import Path

from coach_plan import CoachError, check, fields, unique_fields
from garmin_sync.coach_reads import contains

TYPES = ("decision", "observation")
CONTENT = ("type", "title", "body")
NOTES = """query CoachNotes($where:coach_notes_bool_exp!, $limit:Int, $offset:Int!) {
  notes:coach_notes(where:$where, limit:$limit, offset:$offset,
    order_by:[{flagged:desc},{updated_at:desc},{id:desc}]) {
    id type title body flagged created_at updated_at
  }
}"""
APPLY = """mutation ApplyCoachNotes($expected:jsonb!, $changes:jsonb!) {
  saved:apply_coach_notes(args:{expected:$expected, changes:$changes}) { id }
}"""


def register(commands):
    p = commands.add_parser(
        "notes",
        help="Read decisions and observations, or preview a recap with notes apply",
    )
    p.add_argument("--type", choices=TYPES)
    p.add_argument(
        "--flagged", action="store_true", help="Only notes flagged by the athlete"
    )
    p.add_argument("--search", help="Literal text in title or Markdown body")
    p.add_argument(
        "--limit",
        type=int,
        choices=range(1, 101),
        metavar="1..100",
        help="Default: all notes, flagged first",
    )
    p.add_argument("--offset", type=int, default=0)
    apply = p.add_subparsers(dest="action").add_parser(
        "apply", help="Preview a JSON recap or save after approval"
    )
    apply.add_argument("file")
    apply.add_argument(
        "--confirm",
        metavar="TOKEN",
        help="Approve exactly the previously previewed recap",
    )


def read(args, query):
    check(0 <= args.offset < 2**31, "Invalid notes offset.")
    where = {}
    if args.type:
        where["type"] = {"_eq": args.type}
    if args.flagged:
        where["flagged"] = {"_eq": True}
    if args.search:
        where["_or"] = [{key: contains(args.search)} for key in ("title", "body")]
    return query(NOTES, {"where": where, "limit": args.limit, "offset": args.offset})


def account_key(authorization):
    # Hasura authenticates the request. Only use the subject for stable preview
    # identity across access-token refreshes, even if both accounts have no notes.
    try:
        payload = authorization.split(".")[1]
        subject = json.loads(
            base64.urlsafe_b64decode(payload + "=" * (-len(payload) % 4))
        )["sub"]
    except (ValueError, TypeError, KeyError, IndexError):
        raise CoachError(
            "Cannot identify the account for this preview. Sign in again."
        ) from None
    check(isinstance(subject, str) and subject, "Missing account identity.")
    return subject


def compile_recap(items, notes):
    check(
        isinstance(items, list) and items, "Expected a nonempty array of note changes."
    )
    existing = {n["id"]: n for n in notes}
    changes = []
    preview = []
    for item in items:
        fields(item, {"op", "id", *CONTENT}, ["op"])
        op = item["op"]
        check(op in ("add", "edit", "remove"), "Use add, edit or remove.")
        old = None
        if op == "add":
            fields(item, {"op", *CONTENT}, CONTENT)
        else:
            if op == "remove":
                fields(item, {"op", "id"}, ["id"])
            old = existing.pop(item.get("id"), None)
            check(old is not None, "Missing, unknown or repeated note id.")
        before = {k: old[k] for k in CONTENT} if old else None
        patch = {"op": op}
        if old:
            patch["id"] = old["id"]
        after = None
        if op != "remove":
            after = {k: item.get(k, (before or {}).get(k)) for k in CONTENT}
            check(after["type"] in TYPES, "Type must be decision or observation.")
            for k in ("title", "body"):
                check(
                    isinstance(after[k], str)
                    and after[k].strip()
                    and "\0" not in after[k],
                    f"{k} must be nonempty text.",
                )
            if before == after:
                continue
            check(
                not any(
                    all(n[k] == after[k] for k in CONTENT)
                    for n in [*notes, *changes]
                    if n.get("op") != "remove"
                ),
                "Duplicate note. Update the existing note instead.",
            )
        preview.append(
            {
                **patch,
                "before": before,
                "after": after,
                "flagged": old["flagged"] if old else False,
            }
        )
        changes.append({**patch, **(after or {})})
    return changes, preview


def apply_recap(args, query, connection):
    check(
        not (
            args.type
            or args.flagged
            or args.search is not None
            or args.limit is not None
            or args.offset
        ),
        "Cannot filter notes apply.",
    )
    try:
        items = json.loads(Path(args.file).read_text(), object_pairs_hook=unique_fields)
    except (OSError, ValueError):
        raise CoachError("Cannot read coach notes JSON.") from None
    url, headers = connection
    notes = query(
        NOTES, {"where": {}, "limit": None, "offset": 0}, connection=connection
    )["notes"]
    subject = account_key(headers["Authorization"])
    changes, preview = compile_recap(items, notes)
    snapshot = json.dumps(
        ["coach-notes", url, subject, items, notes], sort_keys=True
    ).encode()
    token = hashlib.sha256(snapshot).hexdigest()[:20]
    if args.confirm is None:
        return {
            "dry_run": True,
            "changes": preview,
            "confirm": token if changes else None,
        }
    check(
        changes and args.confirm == token,
        "Recap, account or notes changed. Preview again.",
    )
    expected = [{k: n[k] for k in ("id", "updated_at", "flagged")} for n in notes]
    result = query(
        APPLY, {"expected": expected, "changes": changes}, connection=connection
    )
    check(len(result["saved"]) == len(changes), "Check coach notes before retrying.")
    return {"dry_run": False, "changes": preview, "results": result["saved"]}
