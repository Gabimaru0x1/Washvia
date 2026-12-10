import { getCsrfToken } from "./auth";

export async function getAdminOrders() {
  const response = await fetch("/api/v1/admin/orders", {
    credentials: "include",
  });

  if (!response.ok) {
    throw new Error("Could not load admin orders.");
  }

  return response.json();
}

async function adminPatch(url, body) {
  const csrfToken = await getCsrfToken();

  const response = await fetch(url, {
    method: "PATCH",
    credentials: "include",
    headers: {
      "Content-Type": "application/json",
      "X-CSRFToken": csrfToken,
    },
    body: body ? JSON.stringify(body) : undefined,
  });

  const data = await response.json().catch(() => null);

  if (!response.ok) {
    throw new Error(data?.error || data?.message || "Could not update the order.");
  }

  return data;
}

export function setOrderPrice(orderId, totalAmount) {
  return adminPatch(
    `/api/v1/admin/orders/${encodeURIComponent(orderId)}/price`,
    { total_amount: totalAmount },
  );
}

export function markPickedUp(orderId) {
  return adminPatch(`/api/v1/admin/orders/${orderId}/picked_up`);
}

export function startOrder(orderId) {
  return adminPatch(`/api/v1/admin/orders/${orderId}/start`);
}

export function markReady(orderId) {
  return adminPatch(`/api/v1/admin/orders/${orderId}/ready`);
}

export function markDelivered(orderId) {
  return adminPatch(`/api/v1/admin/orders/${orderId}/delivered`);
}

export function cancelOrder(orderId) {
  return adminPatch(`/api/v1/admin/orders/${orderId}/cancel`);
}

export function setEstimatedReady(orderId, estimatedReadyOn) {
  return adminPatch(`/api/v1/admin/orders/${orderId}/estimate-ready`, {
    estimated_ready_on: estimatedReadyOn,
  });
}
