import { useEffect, useState } from "react";
import { getAdminUsers } from "../../services/adminUsers";
import TopBar from "../Dashboard/TopBar";

const AdminUsersPage = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;

    getAdminUsers()
      .then((data) => {
        if (active) setUsers(data);
      })
      .catch((loadError) => {
        if (active) setError(loadError.message);
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  return (
    <main className="min-w-0 space-y-6 py-2 lg:py-1">
      <TopBar
        title="Users"
        eyebrow="ADMIN / USERS"
        description="View customer contact details and account information."
        showScheduleButton={false}
      />

      {error && (
        <p
          role="alert"
          className="rounded-2xl border border-[#ff7a68]/35 bg-[#ff7a68]/10 px-4 py-3 text-sm leading-6 text-primary"
        >
          {error}
        </p>
      )}

      <section className="overflow-hidden rounded-3xl border-2 border-primary/15 bg-white shadow-[5px_5px_0_rgba(23,63,59,0.12)]">
        <header className="border-b-2 border-primary/10 bg-[#72cfc1]/20 px-5 py-5 sm:px-6">
          <div className="flex flex-wrap items-center gap-2">
            <p className="font-detail text-[10px] uppercase tracking-[0.16em] text-primary/50">
              Customer directory
            </p>
            {!loading && !error && (
              <span className="rounded-full bg-[#ffcf4a]/55 px-2.5 py-1 text-[10px] font-medium text-primary">
                {users.length} {users.length === 1 ? "user" : "users"}
              </span>
            )}
          </div>
          <h2 className="mt-1 font-display text-2xl leading-none text-primary sm:text-3xl">
            All users
          </h2>
          <p className="mt-2 text-xs text-primary/55 sm:text-sm">
            Customer contact details and account information.
          </p>
        </header>

        {loading ? (
          <p
            className="bg-white px-5 py-7 text-sm text-primary/65 sm:px-6"
            role="status"
            aria-live="polite"
          >
            Loading users…
          </p>
        ) : error ? (
          <p className="bg-white px-5 py-7 text-sm text-primary/65 sm:px-6">
            The user directory could not be loaded.
          </p>
        ) : users.length === 0 ? (
          <div className="bg-cream px-5 py-12 text-center sm:px-6">
            <h3 className="font-display text-2xl text-primary">
              No users found
            </h3>
            <p className="mt-2 text-sm text-primary/65">
              Registered customers will appear here.
            </p>
          </div>
        ) : (
          <div aria-label="All users" className="space-y-3 bg-white p-4 sm:p-5">
            {users.map((user) => {
              const name =
                [user.first_name, user.last_name].filter(Boolean).join(" ") ||
                "Unnamed user";

              return (
                <article
                  key={user.id}
                  className="grid min-w-0 gap-4 rounded-2xl border border-primary/15 p-4 transition-colors hover:border-primary/35 sm:p-5 md:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)_minmax(0,1.2fr)_auto] md:items-center md:gap-5"
                >
                  <div className="min-w-0">
                    <p className="wrap-break-word text-sm font-semibold text-primary">
                      {name}
                    </p>
                    <p className="mt-1 break-all text-xs text-primary/60">
                      {user.email}
                    </p>
                  </div>
                  <dl>
                    <UserDetail
                      label="Phone"
                      value={user.phone_number || "No phone number"}
                    />
                  </dl>
                  <dl>
                    <UserDetail
                      label="Address"
                      value={user.address || "No address saved"}
                    />
                  </dl>
                  <span className="w-fit rounded-full bg-[#72cfc1]/25 px-3 py-1 text-[11px] font-medium capitalize text-primary">
                    {user.role || "Customer"}
                  </span>
                </article>
              );
            })}
          </div>
        )}
      </section>
    </main>
  );
};

function UserDetail({ label, value }) {
  return (
    <div className="min-w-0">
      <dt className="font-detail text-[9px] uppercase tracking-[0.12em] text-primary/50">
        {label}
      </dt>
      <dd className="mt-1 break-words text-xs leading-5 text-primary/80">
        {value || "—"}
      </dd>
    </div>
  );
}

export default AdminUsersPage;
