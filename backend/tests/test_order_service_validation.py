import unittest
from types import SimpleNamespace

from api.v1.routes.orders import (
    _order_has_been_picked_up,
    _get_requested_services,
    _validate_payment_details,
)


class OrderServiceValidationTests(unittest.TestCase):
    def test_accepts_starch_service(self):
        self.assertEqual(
            _get_requested_services({"services": ["Starch"]}),
            ["Starch"],
        )

    def test_order_must_reach_pickup_status_before_price_or_payment(self):
        self.assertFalse(
            _order_has_been_picked_up(
                SimpleNamespace(status="Awaiting pickup", picked_up_on=None)
            )
        )
        self.assertTrue(
            _order_has_been_picked_up(
                SimpleNamespace(status="Scheduled", picked_up_on=None)
            )
        )

    def test_pickup_timestamp_counts_as_pickup_milestone(self):
        self.assertTrue(
            _order_has_been_picked_up(
                SimpleNamespace(status="In progress", picked_up_on="2026-01-01")
            )
        )

    def test_accepts_payment_method_and_trims_reference(self):
        self.assertEqual(
            _validate_payment_details(
                {"method": "Bank transfer", "reference": "  TX-42  "}
            ),
            (
                {"method": "Bank transfer", "reference": "TX-42"},
                None,
            ),
        )

    def test_accepts_optional_empty_payment_reference(self):
        self.assertEqual(
            _validate_payment_details({"method": "Cash"}),
            ({"method": "Cash", "reference": None}, None),
        )

    def test_rejects_unsupported_payment_method(self):
        details, error = _validate_payment_details(
            {"method": "Cryptocurrency"}
        )

        self.assertIsNone(details)
        self.assertEqual(error, "Select a valid payment method.")

    def test_rejects_payment_reference_longer_than_128_characters(self):
        details, error = _validate_payment_details(
            {"method": "POS/card", "reference": "x" * 129}
        )

        self.assertIsNone(details)
        self.assertEqual(
            error,
            "Payment reference must be 128 characters or fewer.",
        )


if __name__ == "__main__":
    unittest.main()
