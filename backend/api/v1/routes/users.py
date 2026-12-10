from flask import jsonify, request
from flask_login import current_user, login_required
from . import dashboard_bp
from api.v1.services.validation import capitalize_name
from models import storage
from models.user import User


def profile_response(user):
    return {
        "first_name": capitalize_name(user.first_name),
        "last_name": capitalize_name(user.last_name),
        "email": user.email,
        "phone_number": user.phone_number,
        "address": user.address,
        "role": user.role,
        "email_order_updates": user.email_order_updates,
        "sms_order_updates": user.sms_order_updates,
        "whatsapp_order_updates": user.whatsapp_order_updates,
    }


@dashboard_bp.route('/me', methods=['GET'], strict_slashes=False)
@login_required
def get_current_user():
    return jsonify(profile_response(current_user))


@dashboard_bp.route('/me', methods=['PATCH'], strict_slashes=False)
@login_required
def update_current_user():
    """Update the signed-in user's contact details and update preferences."""
    data = request.get_json(silent=True)
    if not isinstance(data, dict) or not data:
        return jsonify(error="Provide profile details to update."), 400

    updates, error = _validate_profile_updates(data, current_user.phone_number)
    if error or updates is None:
        return jsonify(error=error or "Invalid profile details."), 400

    for field, value in updates.items():
        setattr(current_user, field, value)
    current_user.save()

    return jsonify(profile_response(current_user))


@dashboard_bp.route('/admin', methods=['GET'], strict_slashes=False)
@login_required
def list_admin_users():
    if current_user.role != "admin":
        return jsonify(error="Admin access required."), 403

    users = storage.all(User).values()
    return jsonify([
        {
            "id": user.id,
            "first_name": user.first_name,
            "email": user.email,
            "phone_number": user.phone_number,
            "address": user.address,
            "role": user.role,
        }
        for user in users
    ])


def _validate_profile_updates(data, existing_phone_number):
    text_field_limits = {"phone_number": 11, "address": 256}
    boolean_fields = {
        "email_order_updates",
        "sms_order_updates",
        "whatsapp_order_updates",
    }
    allowed_fields = text_field_limits.keys() | boolean_fields
    if any(field not in allowed_fields for field in data):
        return None, "Unsupported profile field."

    updates = {}
    for field, value in data.items():
        if field in boolean_fields:
            if not isinstance(value, bool):
                return None, f"{field} must be a boolean."
            updates[field] = value
            continue

        if not isinstance(value, str):
            return None, f"{field} must be text."

        value = value.strip()
        if len(value) > text_field_limits[field]:
            message = (
                f"{field} must be {text_field_limits[field]} "
                "characters or fewer."
            )
            return None, message
        updates[field] = value

    phone_number = updates.get("phone_number", existing_phone_number) or ""
    if (
        updates.get("sms_order_updates")
        or updates.get("whatsapp_order_updates")
    ) and not phone_number.strip():
        return None, (
            "Add a phone number before opting in to SMS or WhatsApp updates."
        )

    return updates, None
