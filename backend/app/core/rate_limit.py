from datetime import datetime, timedelta, timezone

MAX_ATTEMPTS = 5
LOCK_MINUTES = 15

# In-memory store: key -> {"count": int, "locked_until": datetime | None}
_attempts: dict[str, dict] = {}


def _now() -> datetime:
    return datetime.now(timezone.utc)


def is_locked(key: str) -> bool:
    entry = _attempts.get(key)
    if not entry or entry["locked_until"] is None:
        return False
    if _now() >= entry["locked_until"]:
        _attempts.pop(key, None)
        return False
    return True


def record_failure(key: str) -> None:
    entry = _attempts.setdefault(key, {"count": 0, "locked_until": None})
    entry["count"] += 1
    if entry["count"] >= MAX_ATTEMPTS:
        entry["locked_until"] = _now() + timedelta(minutes=LOCK_MINUTES)


def reset(key: str) -> None:
    _attempts.pop(key, None)