import { getCsrfToken } from "./auth";

export async function updateCurrentUserProfile({ phone_number, address }) {
  const csrfToken = await getCsrfToken();
  const response = await fetch("/api/v1/users/me", {
    method: "PATCH",
    credentials: "include",
    headers: {
      "Content-Type": "application/json",
      "X-CSRFToken": csrfToken,
    },
    body: JSON.stringify({ phone_number, address }),
  });

  if (!response.ok) {
    const data = await response.json().catch(() => null);
    const message =
      typeof data?.error === "string"
        ? data.error
        : "Could not update your profile. Please try again.";
    throw new Error(message);
  }

  return response.json();
}
