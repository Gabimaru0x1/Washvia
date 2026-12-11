import unittest

from api.v1.services.pagination import (
    page_window,
    paginated_response,
    parse_pagination_args,
)


class PaginationTests(unittest.TestCase):
    def test_parses_valid_pagination_values(self):
        self.assertEqual(
            parse_pagination_args({"page": "3", "per_page": "25"}),
            ((3, 25), None),
        )

    def test_rejects_invalid_page_size(self):
        pagination, error = parse_pagination_args(
            {"page": "1", "per_page": "101"}
        )

        self.assertIsNone(pagination)
        self.assertEqual(error, "per_page must be between 1 and 100.")

    def test_clamps_page_to_available_results(self):
        self.assertEqual(page_window(21, 8, 10), (3, 3, 20))

    def test_empty_result_has_page_one(self):
        self.assertEqual(
            paginated_response([], 0, 4, 10),
            {
                "items": [],
                "total": 0,
                "page": 1,
                "per_page": 10,
                "pages": 1,
            },
        )


if __name__ == "__main__":
    unittest.main()
