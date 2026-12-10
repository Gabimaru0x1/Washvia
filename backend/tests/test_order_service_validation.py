import unittest

from api.v1.routes.orders import _get_requested_services


class OrderServiceValidationTests(unittest.TestCase):
    def test_accepts_starch_service(self):
        self.assertEqual(
            _get_requested_services({"services": ["Starch"]}),
            ["Starch"],
        )


if __name__ == "__main__":
    unittest.main()
