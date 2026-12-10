#!/usr/bin/python
"""This module defines the requested service routes for the Washvia API."""
from flask import request, jsonify
from flask_login import login_required, current_user
from . import orders_bp
from models.order import Order
from models import storage
from datetime import date, datetime, timedelta, timezone
from decimal import Decimal, InvalidOperation


ADMIN_ACCESS_ERROR = "Admin access required."
ORDER_NOT_FOUND_ERROR = "Order not found."
AWAITING_PICKUP_STATUS = "Awaiting pickup"
DEFAULT_READY_TIMEFRAME_DAYS = 5
AVAILABLE_SERVICES = {
    "Wash & Fold",
    "Dry Cleaning",
    "Ironing",
    "Stain Removal",
    "Sneaker Wash",
    "Rust Removal",
    "Duvet Wash",
    "Towel Wash",
    "Bedsheet Wash",
    "Starch",
}
WASH_ID = 0


def order_response(order):
    """Return the order fields shown on the customer dashboard."""
    estimated_ready_on = (
        order.estimated_ready_on
        or order.requested_ready_on
        or order.created_at.date()
        + timedelta(days=DEFAULT_READY_TIMEFRAME_DAYS)
    )

    return {
        "id": order.id,
        "wash_id": order.wash_id,
        "services": order.services,
        "phone_number": order.phone_number,
        "total_amount": (
            str(order.total_amount) if order.total_amount is not None else None
        ),
        "estimated_ready_on": estimated_ready_on.isoformat(),
        "requested_ready_on": (
            order.requested_ready_on.isoformat()
            if order.requested_ready_on
            else None
        ),
        "pickup_address": order.pickup_address,
        "extra_message": order.extra_message,
        "status": order.status,
        "created_at": order.created_at.isoformat(),
        "picked_up_on": (
            order.picked_up_on.isoformat() if order.picked_up_on else None
        ),
        "delivered_on": (
            order.delivered_on.isoformat() if order.delivered_on else None
        ),
    }


def admin_order_response(order):
    """Include the customer's display name in administrator order data."""
    response = order_response(order)
    user = order.user
    name_parts = [
        part.strip()
        for part in (
            user.first_name if user else None,
            user.last_name if user else None,
        )
        if isinstance(part, str) and part.strip()
    ]
    response["customer_name"] = (
        " ".join(name_parts)
        or (user.email if user and user.email else "Unknown customer")
    )
    return response


def _get_requested_services(data):
    """Normalize and validate the services requested in an order payload."""
    requested_services = data.get("services")

    if not isinstance(requested_services, list):
        return None
    if any(
        not isinstance(service, str) or not service.strip()
        for service in requested_services
    ):
        return None

    services = list(
        dict.fromkeys(service.strip() for service in requested_services)
    )
    if not services or any(
        service not in AVAILABLE_SERVICES for service in services
    ):
        return None
    return services


def _clean_text_field(
    data,
    field,
    text_error,
    required_error=None,
    too_long_error=None,
    max_length=None,
):
    """Clean a text field and return any validation error."""
    value = data.get(field, "")
    if not isinstance(value, str):
        return None, text_error

    value = value.strip()
    if required_error is not None and not value:
        return None, required_error
    if max_length is not None and len(value) > max_length:
        return None, too_long_error
    return value, None


def _parse_requested_ready_date(value):
    """Parse and validate the optional requested ready date."""
    if value in (None, ""):
        return None, None
    if not isinstance(value, str):
        return None, "Enter a requested ready date in YYYY-MM-DD format."

    try:
        ready_date = date.fromisoformat(value)
    except ValueError:
        return None, "Enter a valid requested ready date."
    if ready_date.isoformat() != value:
        return None, "Use YYYY-MM-DD format for the ready date."
    if ready_date < date.today():
        return None, "Requested ready date cannot be in the past."
    return ready_date, None


def _validate_order_data(data):
    """Validate and normalize the fields needed to create an order."""
    services = _get_requested_services(data)
    if services is None:
        return None, "Select one or more valid services."

    text_fields = (
        (
            "pickup_address",
            "Enter a pick up address",
            "Enter a pick up address",
            "Pickup address must be 128 characters or fewer.",
            128,
        ),
        (
            "phone_number",
            "Enter a phone number.",
            "Enter a phone number.",
            "Phone number must be 11 characters or fewer.",
            11,
        ),
        (
            "extra_message",
            "Extra message must be text.",
            None,
            "Extra message must be 2000 characters or fewer.",
            2000,
        ),
    )
    cleaned_fields = {}
    for (
        field,
        text_error,
        required_error,
        too_long_error,
        max_length,
    ) in text_fields:
        value, error = _clean_text_field(
            data,
            field,
            text_error,
            required_error=required_error,
            too_long_error=too_long_error,
            max_length=max_length,
        )
        if error:
            return None, error
        cleaned_fields[field] = value

    requested_ready_on, error = _parse_requested_ready_date(
        data.get("requested_ready_on")
    )
    if error:
        return None, error

    return {
        "services": services,
        "address": cleaned_fields["pickup_address"],
        "phone_number": cleaned_fields["phone_number"],
        "extra_message": cleaned_fields["extra_message"],
        "requested_ready_on": requested_ready_on,
    }, None


@orders_bp.route('/orders', methods=['POST'], strict_slashes=False)
@login_required
def create_order():
    """Request a service for the signed-in customer."""

    data = request.get_json()

    if not isinstance(data, dict):
        return jsonify({'error': 'No service requested'}), 400

    order_data, error = _validate_order_data(data)
    if order_data is None or error:
        return jsonify(error=error or "Invalid order data."), 400

    if not (current_user.address or "").strip():
        current_user.address = order_data["address"]
    if not (current_user.phone_number or "").strip():
        current_user.phone_number = order_data["phone_number"]

    order = Order(
        user_id=current_user.id,
        services=order_data["services"],
        phone_number=order_data["phone_number"],
        pickup_address=order_data["address"],
        extra_message=order_data["extra_message"] or None,
        requested_ready_on=order_data["requested_ready_on"],
        wash_id=storage.next_wash_id(),
        status=AWAITING_PICKUP_STATUS
    )
    order.save()

    return jsonify(order_response(order)), 201


@orders_bp.route('/orders', methods=['GET'], strict_slashes=False)
@login_required
def list_orders():
    """Get list of user's requested services"""
    orders = storage.get_orders_for_user(current_user.id)

    return jsonify([order_response(order) for order in orders])


@orders_bp.route(
    '/orders/<order_id>',
    methods=['PATCH'],
    strict_slashes=False,
)
@login_required
def update_customer_order(order_id):
    """Edit a customer's order while it is awaiting pickup."""
    data = request.get_json(silent=True)
    if not isinstance(data, dict):
        return jsonify(error="Provide the updated pickup details."), 400

    order = storage.get(Order, order_id)
    if order is None or order.user_id != current_user.id:
        return jsonify(error=ORDER_NOT_FOUND_ERROR), 404
    if order.status != AWAITING_PICKUP_STATUS:
        return jsonify(
            error="Orders can only be edited while awaiting pickup."
        ), 409

    order_data, error = _validate_order_data(data)
    if order_data is None or error:
        return jsonify(error=error or "Invalid order data."), 400

    order.services = order_data["services"]
    order.phone_number = order_data["phone_number"]
    order.pickup_address = order_data["address"]
    order.extra_message = order_data["extra_message"] or None
    order.requested_ready_on = order_data["requested_ready_on"]
    order.save()

    return jsonify(order_response(order)), 200


@orders_bp.route(
    '/orders/<order_id>',
    methods=['DELETE'],
    strict_slashes=False,
)
@login_required
def cancel_customer_order(order_id):
    """Cancel a customer's order while it is awaiting pickup."""
    order = storage.get(Order, order_id)
    if order is None or order.user_id != current_user.id:
        return jsonify(error=ORDER_NOT_FOUND_ERROR), 404
    if order.status != AWAITING_PICKUP_STATUS:
        return jsonify(
            error="Orders can only be cancelled while awaiting pickup."
        ), 409

    order.status = "Cancelled"
    order.save()

    return jsonify(order_response(order)), 200


@orders_bp.route('/admin/orders', methods=['GET'], strict_slashes=False)
@login_required
def list_admin_orders():
    """Return all orders as a JSON array for administrators.

    Return 403 if the authenticated user is not an administrator.
    """
    if current_user.role != "admin":
        return jsonify(error="Admin access required."), 403

    orders = storage.get_all_orders()
    return jsonify([admin_order_response(order) for order in orders])


@orders_bp.route(
    '/admin/orders/<order_id>/estimate-ready',
    methods=['PATCH'],
    strict_slashes=False,
)
@login_required
def set_estimated_ready_date(order_id):
    """Set the estimated ready date for an order as an administrator."""
    if current_user.role != "admin":
        return jsonify(error=ADMIN_ACCESS_ERROR), 403

    data = request.get_json()
    date_value = (
        data.get("estimated_ready_on") if isinstance(data, dict) else None
    )
    if not isinstance(date_value, str):
        return (
            jsonify(
                error="Enter an estimated ready date in YYYY-MM-DD format."
            ),
            400,
        )

    try:
        estimated_ready_on = date.fromisoformat(date_value)
    except ValueError:
        return jsonify(error="Enter a valid estimated ready date."), 400

    if estimated_ready_on.isoformat() != date_value:
        return jsonify(error="Use YYYY-MM-DD format."), 400

    order = storage.get(Order, order_id)
    if order is None:
        return jsonify(error=ORDER_NOT_FOUND_ERROR), 404

    order.estimated_ready_on = estimated_ready_on
    order.save()

    return jsonify(order_response(order)), 200


@orders_bp.route(
    '/admin/orders/<order_id>/price',
    methods=['PATCH'],
    strict_slashes=False,
)
@login_required
def set_order_price(order_id):
    if current_user.role != "admin":
        return jsonify(error=ADMIN_ACCESS_ERROR), 403

    data = request.get_json(silent=True)
    raw_price = data.get("total_amount") if isinstance(data, dict) else None

    if isinstance(raw_price, bool) or not isinstance(
        raw_price, (str, int, float)
    ):
        return jsonify(error="Enter a valid price."), 400

    try:
        amount = Decimal(str(raw_price))
        if (
            not amount.is_finite()
            or amount < 0
            or amount > Decimal("9999999999.99")
            or amount.quantize(Decimal("0.01")) != amount
        ):
            return jsonify(
                error=(
                    "Price must be between 0 and 9999999999"
                )
            ), 400
    except InvalidOperation:
        return jsonify(error="Enter a valid price."), 400

    order = storage.get(Order, order_id)
    if order is None:
        return jsonify(error=ORDER_NOT_FOUND_ERROR), 404

    order.total_amount = amount
    order.save()
    return jsonify(order_response(order)), 200


@orders_bp.route(
    '/admin/orders/<order_id>/picked_up',
    methods=['PATCH'],
    strict_slashes=False,
)
@login_required
def mark_order_picked_up(order_id):
    """Record the current pickup time and mark an order as scheduled.

    Return the updated order as JSON on success. Return 403 for a non-admin
    user, 404 if the order does not exist, or 409 if it is not awaiting pickup.
    """
    if current_user.role != "admin":
        return jsonify(error=ADMIN_ACCESS_ERROR), 403

    order = storage.get(Order, order_id)
    if order is None:
        return jsonify(error=ORDER_NOT_FOUND_ERROR), 404

    if order.status != AWAITING_PICKUP_STATUS:
        return jsonify(
            error="Only picked up orders can be scheduled."
        ), 409

    order.picked_up_on = datetime.now(timezone.utc).replace(tzinfo=None)
    order.status = "Scheduled"
    order.save()

    return jsonify(order_response(order)), 200


@orders_bp.route(
    '/admin/orders/<order_id>/start', methods=['PATCH'], strict_slashes=False
)
@login_required
def start_service(order_id):
    """Mark a scheduled order as in progress and return it as JSON.

    Return 403 for a non-admin user, 404 if the order does not exist,
    or 409 if the order is not scheduled.
    """
    if current_user.role != "admin":
        return jsonify(error=ADMIN_ACCESS_ERROR), 403

    order = storage.get(Order, order_id)
    if order is None:
        return jsonify(error=ORDER_NOT_FOUND_ERROR), 404

    if order.status.strip().lower() != "scheduled":
        return jsonify(
            error="Only scheduled orders can be marked in progress"
        ), 409

    order.status = "In progress"
    order.save()

    return jsonify(order_response(order)), 200


@orders_bp.route(
    '/admin/orders/<order_id>/ready', methods=['PATCH'], strict_slashes=False
)
@login_required
def service_ready(order_id):
    """Mark an in-progress order as ready and return it as JSON.

    Return 403 for a non-admin user, 404 if the order does not exist,
    or 409 if the order is not in progress.
    """
    if current_user.role != "admin":
        return jsonify(error=ADMIN_ACCESS_ERROR), 403

    order = storage.get(Order, order_id)
    if order is None:
        return jsonify(error=ORDER_NOT_FOUND_ERROR), 404

    if order.status != "In progress":
        return jsonify(
            error="Only started orders can be marked ready"
        ), 409

    order.status = "Ready"
    order.save()

    return jsonify(order_response(order)), 200


@orders_bp.route(
    '/admin/orders/<order_id>/delivered',
    methods=['PATCH'],
    strict_slashes=False,
)
@login_required
def service_delivered(order_id):
    """Mark a ready order as delivered and return it as JSON.

    Record ``delivered_on`` as a UTC datetime without timezone information.
    Return 403 for a non-admin user, 404 if the order does not exist,
    or 409 if the order is not ready.
    """
    if current_user.role != "admin":
        return jsonify(error=ADMIN_ACCESS_ERROR), 403

    order = storage.get(Order, order_id)
    if order is None:
        return jsonify(error=ORDER_NOT_FOUND_ERROR), 404

    if order.status != "Ready":
        return jsonify(
            error="Only ready orders can be marked delivered"
        ), 409

    order.status = "Delivered"
    order.delivered_on = datetime.now(timezone.utc).replace(tzinfo=None)
    order.save()

    return jsonify(order_response(order)), 200


@orders_bp.route(
    '/admin/orders/<order_id>/cancel',
    methods=["PATCH"],
    strict_slashes=False,
)
@login_required
def cancel_order(order_id):
    """Cancel an order awaiting pickup and return it as JSON.

    Return 403 for a non-admin user, 404 if the order does not exist,
    or 409 if the order is not awaiting pickup.
    """
    if current_user.role != "admin":
        return jsonify(error=ADMIN_ACCESS_ERROR), 403

    order = storage.get(Order, order_id)
    if order is None:
        return jsonify(error=ORDER_NOT_FOUND_ERROR), 404

    if order.status != AWAITING_PICKUP_STATUS:
        return jsonify(
            error="Only orders awaiting pickup can be cancelled."
        ), 409

    order.status = "Cancelled"
    order.save()

    return jsonify(order_response(order)), 200
