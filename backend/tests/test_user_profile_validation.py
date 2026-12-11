import unittest

from api.v1.routes.users import _validate_profile_updates


class UserProfileValidationTests(unittest.TestCase):
    def test_accepts_contact_details(self):
        self.assertEqual(
            _validate_profile_updates(
                {"phone_number": "1234567890", "address": "1 Main Street"},
                None,
            ),
            (
                {
                    "phone_number": "1234567890",
                    "address": "1 Main Street",
                },
                None,
            ),
        )

    def test_accepts_notification_preferences_with_phone(self):
        self.assertEqual(
            _validate_profile_updates(
                {
                    "phone_number": "1234567890",
                    "email_order_updates": True,
                    "sms_order_updates": True,
                    "whatsapp_order_updates": True,
                },
                None,
            ),
            (
                {
                    "phone_number": "1234567890",
                    "email_order_updates": True,
                    "sms_order_updates": True,
                    "whatsapp_order_updates": True,
                },
                None,
            ),
        )

    def test_rejects_phone_preferences_without_phone(self):
        updates, error = _validate_profile_updates(
            {"sms_order_updates": True},
            None,
        )

        self.assertIsNone(updates)
        self.assertEqual(
            error,
            "Add a phone number before opting in to SMS or WhatsApp updates.",
        )


if __name__ == "__main__":
    unittest.main()
