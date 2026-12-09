"""GL-02 cryptographic helpers: HMAC-SHA256 signed asset tokens and SHA-256 blind indexes."""

from __future__ import annotations

import hashlib
import hmac
import time


def blind_index(value: str, salt: str) -> str:
    """Compute a deterministic SHA-256 blind index without storing raw PII."""
    normalized = value.strip().lower().encode("utf-8")
    return hmac.new(salt.encode("utf-8"), normalized, hashlib.sha256).hexdigest()


def sign_asset_url(path: str, secret: str, expires_epoch: int) -> str:
    """Create a short-lived HMAC-SHA256 signed asset token."""
    payload = f"{path}:{expires_epoch}".encode()
    sig = hmac.new(secret.encode("utf-8"), payload, hashlib.sha256).hexdigest()
    return f"{path}?exp={expires_epoch}&token={sig}"


def verify_asset_token(
    path: str, token: str, expires_epoch: int, secret: str, now_epoch: int | None = None
) -> bool:
    """Verify HMAC-SHA256 token and expiry in constant time."""
    now = int(time.time()) if now_epoch is None else now_epoch
    if now > expires_epoch:
        return False
    expected = hmac.new(
        secret.encode("utf-8"), f"{path}:{expires_epoch}".encode(), hashlib.sha256
    ).hexdigest()
    return hmac.compare_digest(expected, token)
