"""Validation helpers for API input."""
import re

EMAIL_PATTERN = re.compile(r"[^\s@]+@[^\s@.]+(?:\.[^\s@.]+)+")


def is_valid_email(email):
    """Return whether an email has a non-empty local part and dotted domain."""
    return (
        isinstance(email, str)
        and EMAIL_PATTERN.fullmatch(email) is not None
    )


def capitalize_name(name):
    """Capitalize the first letter of each name part."""
    if not isinstance(name, str):
        return name

    name = name.strip()
    if not name:
        return name

    return re.sub(
        r"(^|[\s'-])(\w)",
        lambda match: f"{match.group(1)}{match.group(2).upper()}",
        name,
    )
