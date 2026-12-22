"""Interactive Nhost OTP login and project-bound coach sessions (Unix)."""

import fcntl
import hashlib
import json
import os
import sys
import tempfile
import time
from contextlib import contextmanager
from pathlib import Path
from urllib.parse import urlsplit

import requests

from coach_plan import CoachError


def endpoint(url):
    parsed = urlsplit(url)
    if (
        not parsed.hostname
        or parsed.username is not None
        or parsed.query
        or parsed.fragment
        or not (
            parsed.scheme == "https"
            or (
                parsed.scheme == "http"
                and parsed.hostname in ("localhost", "127.0.0.1", "::1")
            )
        )
    ):
        raise CoachError(
            "Use an HTTPS or loopback endpoint without credentials, query or fragment."
        )
    return url.rstrip("/")


def project():
    graphql = endpoint(os.getenv("HASURA_GRAPHQL_URL", ""))
    auth = os.getenv("COACH_AUTH_URL")
    if not auth:
        host = urlsplit(graphql).hostname or ""
        parts = host.split(".")
        if (
            len(parts) != 5
            or parts[1] not in ("graphql", "hasura")
            or parts[-2:] != ["nhost", "run"]
        ):
            raise CoachError(
                "Set COACH_AUTH_URL to the Nhost Auth base URL ending in /v1."
            )
        auth = f"https://{parts[0]}.auth.{parts[2]}.nhost.run/v1"
    return graphql, endpoint(auth)


def auth_post(base, path, payload, token=None):
    try:
        response = requests.post(
            base + path,
            json=payload,
            headers={"Authorization": f"Bearer {token}"} if token else {},
            timeout=20,
            allow_redirects=False,
        )
        if not 200 <= response.status_code < 300:
            raise CoachError(
                f"Nhost Auth {path} failed (HTTP {response.status_code}). Check your account and run coach login."
            )
        if path in ("/signout", "/signin/otp/email"):
            return {}
        data = response.json()
        if not isinstance(data, dict):
            raise CoachError("Invalid Nhost Auth response.")
        return data
    except requests.RequestException:
        raise CoachError("Could not reach Nhost Auth or parse its response.") from None


@contextmanager
def session_file(graphql, auth):
    # Rotating refresh tokens must not be used by two concurrent commands.
    directory = Path.home() / ".config" / "garmin-coach"
    key = hashlib.sha256(f"{graphql}\n{auth}".encode()).hexdigest()
    try:
        directory.mkdir(mode=0o700, parents=True, exist_ok=True)
        if directory.is_symlink() or directory.stat().st_mode & 0o077:
            raise CoachError(
                "The ~/.config/garmin-coach directory must be private (mode 0700)."
            )
        with (directory / f"{key}.lock").open("a") as lock:
            fcntl.flock(lock, fcntl.LOCK_EX)
            yield directory / f"{key}.json"
    except OSError:
        raise CoachError("Cannot access the private coach session directory.") from None


def save(path, session):
    if not isinstance(session, dict):
        raise CoachError("No Nhost session received. Run coach login.")
    if (
        not session.get("accessToken")
        or not session.get("refreshToken")
        or not session.get("accessTokenExpiresIn")
    ):
        raise CoachError("Incomplete Nhost session. Run coach login.")
    data = {
        "access": session["accessToken"],
        "refresh": session["refreshToken"],
        "expires": time.time() + session["accessTokenExpiresIn"],
    }
    with tempfile.NamedTemporaryFile("w", dir=path.parent, delete=False) as tmp:
        json.dump(data, tmp)
    os.replace(tmp.name, path)
    return data


def login():
    if os.getenv("COACH_ACCESS_TOKEN"):
        raise CoachError("Unset COACH_ACCESS_TOKEN before using persistent login.")
    graphql, auth = project()
    if not sys.stdin.isatty():
        raise CoachError("Run coach login in your own interactive terminal.")
    print(f"Nhost Auth: {auth}\nDashboard email: ", file=sys.stderr, end="", flush=True)
    email = input().strip()
    if not email:
        raise CoachError("An email address is required.")
    auth_post(auth, "/signin/otp/email", {"email": email})
    print("Email code: ", file=sys.stderr, end="", flush=True)
    code = input().strip()
    data = auth_post(auth, "/signin/otp/email/verify", {"email": email, "otp": code})
    with session_file(graphql, auth) as path:
        save(path, data.get("session"))
    return {"signed_in": True}


def cached_session(path, auth):
    if not path.exists():
        raise CoachError(
            "Run coach login in your terminal or set COACH_ACCESS_TOKEN."
        )
    try:
        data = json.loads(path.read_text())
        if not data["access"] or not data["refresh"]:
            raise CoachError("Invalid saved session. Run coach login.")
        if time.time() + 60 >= data["expires"]:
            data = save(
                path, auth_post(auth, "/token", {"refreshToken": data["refresh"]})
            )
        return data
    except (ValueError, TypeError, KeyError):
        raise CoachError("Invalid saved session. Run coach login.") from None


def logout():
    graphql, auth = project()
    with session_file(graphql, auth) as path:
        if path.exists():
            try:
                data = cached_session(path, auth)
                auth_post(
                    auth, "/signout", {"refreshToken": data["refresh"]}, data["access"]
                )
            except CoachError:
                raise CoachError(
                    "Local session removed. Could not confirm revocation with Nhost."
                ) from None
            finally:
                path.unlink(missing_ok=True)
    return {
        "signed_in": False,
        "external_token_configured": bool(os.getenv("COACH_ACCESS_TOKEN")),
    }


def credentials():
    token = os.getenv("COACH_ACCESS_TOKEN")
    if token:
        graphql = endpoint(os.getenv("HASURA_GRAPHQL_URL", ""))
    else:
        graphql, auth = project()
        with session_file(graphql, auth) as path:
            token = cached_session(path, auth)["access"]
    return graphql, {"Authorization": f"Bearer {token}"}
