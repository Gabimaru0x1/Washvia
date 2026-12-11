export async function getAdminUsers({
  page = 1,
  perPage = 10,
  search = "",
} = {}) {
  const params = new URLSearchParams({
    page: String(page),
    per_page: String(perPage),
  });
  if (search.trim()) params.set("q", search.trim());

  const response = await fetch(`/api/v1/users/admin?${params}`, {
    credentials: "include",
    cache: "no-store",
  });

  const data = await response.json().catch(() => null);

  if (!response.ok) {
    throw new Error(data?.error || "Could not load users.");
  }

  return data;
}