import { getCsrfToken } from "./auth";

export async function createOrder({
  services,
  phone_number,
  pickup_address,
  extra_message
}) {
  const csrfToken = await getCsrfToken();
  const response = await fetch("/api/v1/orders", {
    method: "POST",
    credentials: "include",
    headers: {
      "Content-Type": "application/json",
      "X-CSRFToken": csrfToken,
    },
    body: JSON.stringify({
      services,
      phone_number,
      pickup_address,
      extra_message,
    }),
  });

  if (!response.ok) {
    const data = await response.json().catch(() => null);
    const message =
      typeof data?.error === "string"
        ? data.error
        : "Could not request a pickup. Please try again.";
    throw new Error(message);
  }

  return response.json();
}
