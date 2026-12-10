export async function getAdminUsers() {
    const response = await fetch('/api/v1/users/admin',  {
        credentials: 'include',
    })

    const data = await response.json().catch(() => null)

    if (!response.ok) {
        throw new Error(data?.error || "Could not load users.")
    }

    return data;
}