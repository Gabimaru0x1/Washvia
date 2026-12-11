import { getCsrfToken } from "./auth";
import { notifyAdminDataChanged } from "./adminDataSync";

async function getPaginatedAdminData(url) {
  const response = await fetch(url, {
    credentials: "include",
    cache: "no-store",
  });

  const data = await response.json().catch(() => null);

  if (!response.ok) {
    throw new Error(data?.error || "Could not load admin orders.");
  }

  return data;
}

export async function getAdminOrders({
  page = 1,
  perPage = 10,
  status,
} = {}) {
  const params = new URLSearchParams({
    page: String(page),
    per_page: String(perPage),
  });
  if (status) params.set("status", status);

  return getPaginatedAdminData(`/api/v1/admin/orders?${params}`);
}

export async function getAdminUserOrders(userId, { page = 1, perPage = 10 } = {}) {
  const params = new URLSearchParams({
    page: String(page),
    per_page: String(perPage),
  });

  return getPaginatedAdminData(
    `/api/v1/admin/users/${encodeURIComponent(userId)}/orders?${params}`,
  );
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

  notifyAdminDataChanged({ orders: true });
  return data;
}

export function setOrderPrice(orderId, totalAmount) {
  return adminPatch(
    `/api/v1/admin/orders/${encodeURIComponent(orderId)}/price`,
    { total_amount: totalAmount },
  );
}

export function markOrderPaid(orderId, paymentDetails) {
  return adminPatch(
    `/api/v1/admin/orders/${encodeURIComponent(orderId)}/paid`,
    paymentDetails,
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
