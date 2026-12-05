import unittest

from api.v1.services.validation import is_valid_email, capitalize_name


class SignupEmailValidationTests(unittest.TestCase):
    def test_capitalizes_name_parts(self):
        self.assertEqual(capitalize_name("  jane doe  "), "Jane Doe")
        self.assertEqual(capitalize_name("mary-jane o'neil"), "Mary-Jane O'Neil")

    def test_rejects_email_with_undotted_domain(self):
        self.assertFalse(is_valid_email("textuser@g"))

    def test_accepts_email_with_dotted_domain(self):
        self.assertTrue(is_valid_email("textuser@example.com"))

    def test_rejects_non_string_email(self):
        self.assertFalse(is_valid_email(["textuser@example.com"]))


if __name__ == "__main__":
    unittest.main()
