"""Validation helpers for API input."""
import re

EMAIL_PATTERN = re.compile(r"[^\s@]+@[^\s@.]+(?:\.[^\s@.]+)+")


def is_valid_email(email):
    """Return whether an email has a non-empty local part and dotted domain."""
    return isinstance(email, str) and EMAIL_PATTERN.fullmatch(email) is not None
