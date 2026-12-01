import { getCsrfToken } from "./auth";

export async function createOrder({ service, pickup_address }) {
  const csrfToken = await getCsrfToken();
  const response = await fetch("/api/v1/orders", {
    method: "POST",
    credentials: "include",
    headers: {
      "Content-Type": "application/json",
      "X-CSRFToken": csrfToken,
    },
    body: JSON.stringify({ service, pickup_address }),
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
