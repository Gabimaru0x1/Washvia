"""Helpers for validating and describing paginated API responses."""

import math


DEFAULT_PAGE_SIZE = 10
MAX_PAGE_SIZE = 100


def parse_pagination_args(args):
    """Parse page and per_page query parameters with safe bounds."""
    try:
        page = int(args.get("page", "1"))
        per_page = int(args.get("per_page", DEFAULT_PAGE_SIZE))
    except (TypeError, ValueError):
        return None, "Page and per_page must be integers."

    if page < 1:
        return None, "Page must be greater than zero."
    if per_page < 1 or per_page > MAX_PAGE_SIZE:
        return None, f"per_page must be between 1 and {MAX_PAGE_SIZE}."

    return (page, per_page), None


def page_window(total, page, per_page):
    """Clamp a page to the available range and return its count and offset."""
    pages = max(1, math.ceil(total / per_page))
    page = min(page, pages)
    return page, pages, (page - 1) * per_page


def paginated_response(items, total, page, per_page, **extra):
    """Build the standard JSON shape used by paginated endpoints."""
    page, pages, _ = page_window(total, page, per_page)
    return {
        "items": items,
        "total": total,
        "page": page,
        "per_page": per_page,
        "pages": pages,
        **extra,
    }
