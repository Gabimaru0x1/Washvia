import { getCsrfToken } from "./auth";
import { notifyAdminDataChanged } from "./adminDataSync";

export async function createOrder({
  services,
  phone_number,
  pickup_address,
  extra_message,
  requested_ready_on,
}) {
  return sendOrderRequest("/api/v1/orders", "POST", {
    services,
    phone_number,
    pickup_address,
    extra_message,
    requested_ready_on,
  });
}

export async function updateOrder(orderId, orderData) {
  return sendOrderRequest(
    `/api/v1/orders/${encodeURIComponent(orderId)}`,
    "PATCH",
    orderData,
  );
}

export async function cancelOrder(orderId) {
  return sendOrderRequest(
    `/api/v1/orders/${encodeURIComponent(orderId)}`,
    "DELETE",
  );
}

async function sendOrderRequest(url, method, body) {
  const csrfToken = await getCsrfToken();
  const response = await fetch(url, {
    method,
    credentials: "include",
    headers: {
      "X-CSRFToken": csrfToken,
      ...(body && { "Content-Type": "application/json" }),
    },
    ...(body && { body: JSON.stringify(body) }),
  });

  if (!response.ok) {
    const data = await response.json().catch(() => null);
    const message =
      typeof data?.error === "string"
        ? data.error
        : "Could not save your pickup request. Please try again.";
    throw new Error(message);
  }

  const data = await response.json();
  notifyAdminDataChanged({ orders: true });
  return data;
}
