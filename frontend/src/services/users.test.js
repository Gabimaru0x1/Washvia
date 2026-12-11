import assert from "node:assert/strict";
import test from "node:test";
import { updateCurrentUserProfile } from "./users.js";

test("sends contact details and notification preferences", async () => {
  const originalFetch = globalThis.fetch;
  const requests = [];
  globalThis.fetch = async (url, options) => {
    requests.push({ url, options });

    if (url === "/api/v1/auth/csrf/") {
      return {
        ok: true,
        json: async () => ({ csrf_token: "test-token" }),
      };
    }

    return {
      ok: true,
      json: async () => ({
        phone_number: "1234567890",
        address: "1 Main Street",
        email_order_updates: true,
        sms_order_updates: false,
        whatsapp_order_updates: true,
      }),
    };
  };

  try {
    await updateCurrentUserProfile({
      phone_number: "1234567890",
      address: "1 Main Street",
      email_order_updates: true,
      sms_order_updates: false,
      whatsapp_order_updates: true,
    });

    assert.deepEqual(JSON.parse(requests[1].options.body), {
      phone_number: "1234567890",
      address: "1 Main Street",
      email_order_updates: true,
      sms_order_updates: false,
      whatsapp_order_updates: true,
    });
  } finally {
    globalThis.fetch = originalFetch;
  }
});
