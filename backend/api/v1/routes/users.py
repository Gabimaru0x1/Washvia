from flask import jsonify, request
from flask_login import current_user, login_required
from . import dashboard_bp


def profile_response(user):
    return {
        "first_name": user.first_name,
        "last_name": user.last_name,
        "email": user.email,
        "phone_number": user.phone_number,
        "address": user.address,
    }


@dashboard_bp.route('/me', methods=['GET'], strict_slashes=False)
@login_required
def get_current_user():
    return jsonify(profile_response(current_user))


@dashboard_bp.route('/me', methods=['PATCH'], strict_slashes=False)
@login_required
def update_current_user():
    """Update the signed-in user's phone number and pickup address."""
    data = request.get_json(silent=True)
    if not isinstance(data, dict) or not data:
        return jsonify(error="Provide profile details to update."), 400

    field_limits = {"phone_number": 20, "address": 256}
    if any(field not in field_limits for field in data):
        return jsonify(
            error="Only phone number and address can be updated."
        ), 400

    updates = {}
    for field, value in data.items():
        if not isinstance(value, str):
            return jsonify(error=f"{field} must be text."), 400

        value = value.strip()
        if len(value) > field_limits[field]:
            message = (
                f"{field} must be {field_limits[field]} characters or fewer."
            )
            return jsonify(error=message), 400
        updates[field] = value

    for field, value in updates.items():
        setattr(current_user, field, value)
    current_user.save()

    return jsonify(profile_response(current_user))
