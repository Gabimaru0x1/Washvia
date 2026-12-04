import assert from "node:assert/strict";
import test from "node:test";
import { validateForm } from "./validateForm.js";

function createForm(email, patternMismatch = false) {
  return {
    elements: [
      {
        name: "email",
        type: "email",
        willValidate: true,
        value: email,
        validity: {
          valueMissing: false,
          typeMismatch: false,
          patternMismatch,
        },
      },
    ],
  };
}

test("rejects email addresses with an undotted domain", () => {
  const errors = validateForm(createForm("textuser@g"));

  assert.equal(errors.email, "Enter a valid email address.");
});

test("accepts email addresses matching the email pattern", () => {
  const errors = validateForm(createForm("textuser@example.com"));

  assert.deepEqual(errors, {});
});

test("rejects browser-reported pattern mismatches", () => {
  const errors = validateForm(createForm("textuser@example.com", true));

  assert.equal(errors.email, "Enter a valid email address.");
});
