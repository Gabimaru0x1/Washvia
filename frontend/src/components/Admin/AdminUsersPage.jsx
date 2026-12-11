import { useCallback, useEffect, useRef, useState } from "react";
import { LuArrowRight, LuSearch, LuUsers } from "react-icons/lu";
import { getAdminUsers } from "../../services/adminUsers";
import { useDataSync } from "../../hooks/useDataSync";
import TopBar from "../Dashboard/TopBar";
import AdminUserDetailsModal from "./AdminUserDetailsModal";

const USERS_PER_PAGE = 10;
const EMPTY_USERS_PAGE = { items: [], total: 0, page: 1, pages: 1 };

const AdminUsersPage = () => {
  const [usersPage, setUsersPage] = useState(EMPTY_USERS_PAGE);
  const [hasLoadedUsers, setHasLoadedUsers] = useState(false);
  const [error, setError] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [searchTerm, setSearchTerm] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [selectedUser, setSelectedUser] = useState(null);
  const requestId = useRef(0);

  const fetchUsers = useCallback(async (page, search) => {
    const activeRequestId = ++requestId.current;

    try {
      const data = await getAdminUsers({
        page,
        perPage: USERS_PER_PAGE,
        search,
      });
      if (activeRequestId !== requestId.current) return;
      setUsersPage(data);
      setHasLoadedUsers(true);
      setCurrentPage(data.page);
      setError("");
    } catch (loadError) {
      if (activeRequestId === requestId.current) setError(loadError.message);
    }
  }, []);

  const refreshAdminData = useCallback(
    () => fetchUsers(currentPage, debouncedSearch),
    [currentPage, debouncedSearch, fetchUsers],
  );
  useDataSync(refreshAdminData, { changeKeys: ["orders", "users"] });

  useEffect(() => {
    const timeoutId = window.setTimeout(
      () => setDebouncedSearch(searchTerm.trim()),
      300,
    );
    return () => window.clearTimeout(timeoutId);
  }, [searchTerm]);

  useEffect(() => {
    if (searchTerm.trim() !== debouncedSearch) return undefined;

    const activeRequestId = ++requestId.current;
    getAdminUsers({
      page: currentPage,
      perPage: USERS_PER_PAGE,
      search: debouncedSearch,
    })
      .then((data) => {
        if (activeRequestId !== requestId.current) return;
        setUsersPage(data);
        setHasLoadedUsers(true);
        setCurrentPage(data.page);
        setError("");
      })
      .catch((loadError) => {
        if (activeRequestId === requestId.current) {
          setError(loadError.message);
        }
      })
    return () => {
      requestId.current += 1;
    };
  }, [currentPage, debouncedSearch, searchTerm]);

  const users = usersPage.items;
  const totalUsers = usersPage.total;
  const pageCount = usersPage.pages || 1;
  const safeCurrentPage = usersPage.page || 1;
  const pageStart = (safeCurrentPage - 1) * USERS_PER_PAGE;
  const pageEnd = Math.min(pageStart + USERS_PER_PAGE, totalUsers);
  const currentSelectedUser = selectedUser
    ? users.find((user) => user.id === selectedUser.id) || selectedUser
    : null;

  function replaceOrder() {
    void refreshAdminData();
  }

  return (
    <main className="min-w-0 space-y-6 py-2 lg:py-1">
      <TopBar
        title="Users"
        eyebrow="ADMIN / USERS"
        description="Review customer activity and wash progress."
        showScheduleButton={false}
      />

      {error && (
        <p
          role="alert"
          className="rounded-2xl border-2 border-[#ff7a68]/35 bg-[#ff7a68]/10 px-4 py-3 text-sm leading-6 text-primary"
        >
          {error}
        </p>
      )}

      <section className="overflow-hidden rounded-[1.75rem] border-2 border-primary bg-white shadow-[5px_5px_0_rgba(23,63,59,0.14)]">
        <header className="border-b-2 border-primary/15 bg-[#72cfc1]/30 px-5 py-5 sm:px-6">
          <div className="flex flex-wrap items-center gap-2">
            <p className="font-detail text-[10px] uppercase tracking-[0.16em] text-primary/50">
              User activity
            </p>
            {!error && (
              <span className="rounded-full bg-[#ffcf4a]/55 px-2.5 py-1 text-[10px] font-medium text-primary">
                {hasLoadedUsers
                  ? `${totalUsers} ${totalUsers === 1 ? "user" : "users"}`
                  : "— users"}
              </span>
            )}
          </div>
          <h2 className="mt-1 font-subtitle text-2xl font-black leading-none text-primary sm:text-3xl">
            All users
          </h2>
          {/* <p className="mt-2 text-xs text-primary/55 sm:text-sm">
            View customer activity and open their details from the list.
          </p> */}
        </header>

        <div className="border-b border-primary/10 bg-white px-4 py-4 sm:px-5">
          <div className="w-full md:max-w-md">
            <label className="sr-only" htmlFor="admin-user-search">
              Search users
            </label>
            <div className="relative w-full">
              <LuSearch
                aria-hidden="true"
                size={17}
                className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-primary/45"
              />
              <input
                id="admin-user-search"
                type="search"
                placeholder="Search users"
                value={searchTerm}
                onChange={(event) => {
                  setSearchTerm(event.target.value);
                  setCurrentPage(1);
                }}
                className="h-11 w-full rounded-xl border-2 border-primary/15 bg-[#fffdf7] pl-10 pr-4 text-sm text-primary placeholder:text-primary/45 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/10"
              />
            </div>
          </div>
        </div>

        {(() => {
          if (error) {
            return (
              <p className="bg-white px-5 py-7 text-sm text-primary/65 sm:px-6">
                The user directory could not be loaded.
              </p>
            );
          }

          if (!hasLoadedUsers) {
            return (
              <section
                aria-label="All users"
                aria-busy="true"
                className="space-y-3 bg-white p-4 sm:p-5"
              >
                {Array.from({ length: 4 }, (_, index) => (
                  <div
                    key={index}
                    aria-hidden="true"
                    className="animate-pulse rounded-2xl border-2 border-primary/10 bg-[#fffdf7] p-4 sm:p-5"
                  >
                    <div className="h-4 w-2/5 rounded bg-primary/10" />
                    <div className="mt-3 h-3 w-1/4 rounded bg-primary/10" />
                    <div className="mt-5 h-3 w-full rounded bg-primary/10" />
                  </div>
                ))}
              </section>
            );
          }

          if (users.length === 0 && !searchTerm.trim()) {
            return (
              <div className="bg-cream px-5 py-12 text-center sm:px-6">
                <span className="mx-auto flex size-14 items-center justify-center rounded-2xl border-2 border-primary/15 bg-[#72cfc1]/35 text-primary">
                  <LuUsers size={22} aria-hidden="true" />
                </span>
                <h3 className="mt-4 font-display text-2xl text-primary sm:text-3xl">
                  No users found
                </h3>
                <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-primary/65">
                  Registered customers will appear here.
                </p>
              </div>
            );
          }

          if (users.length === 0) {
            return (
              <div className="bg-cream px-5 py-12 text-center sm:px-6">
                <h3 className="font-display text-2xl text-primary sm:text-3xl">
                  No matching users
                </h3>
                <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-primary/65">
                  Try another name, email, or phone number.
                </p>
                <button
                  type="button"
                  onClick={() => setSearchTerm("")}
                  className="mt-4 rounded-full border-2 border-primary bg-[#ffcf4a] px-4 py-2 text-sm font-semibold text-primary shadow-[2px_2px_0_#173f3b] transition-transform hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/35"
                >
                  Clear search
                </button>
              </div>
            );
          }

          return (
            <>
              <section
                aria-label="All users"
                aria-busy={searchTerm.trim() !== debouncedSearch}
                className="bg-white p-4 sm:p-5"
              >
                <div
                  aria-hidden="true"
                  className="mb-2 hidden grid-cols-[minmax(0,1.4fr)_minmax(7rem,.65fr)_minmax(7rem,.65fr)_minmax(7rem,.65fr)_6rem] gap-4 px-4 pb-1 text-[10px] font-medium uppercase tracking-[0.12em] text-primary/45 md:grid"
                >
                  <span>User</span>
                  <span>Awaiting</span>
                  <span>In progress</span>
                  <span>Ready</span>
                </div>
                <div className="space-y-3">
                  {users.map((user) => {
                    const name =
                      [user.first_name, user.last_name]
                        .filter(Boolean)
                        .join(" ") || "Unnamed user";
                    const washCounts = {
                      awaiting: user.awaiting_count,
                      inProgress: user.in_progress_count,
                      ready: user.ready_count,
                    };

                    return (
                      <article
                        key={user.id}
                        className="grid min-w-0 gap-3 rounded-2xl border-2 border-primary/10 bg-[#fffdf7] p-4 transition-colors hover:border-primary/25 hover:bg-[#72cfc1]/10 sm:p-5 md:grid-cols-[minmax(0,1.4fr)_minmax(7rem,.65fr)_minmax(7rem,.65fr)_minmax(7rem,.65fr)_6rem] md:items-center md:gap-4"
                      >
                        <div className="min-w-0">
                          <p className="wrap-break-word text-sm font-semibold text-primary">
                            {name}
                          </p>
                          <p className="mt-1 break-all text-xs text-primary/60">
                            {user.email}
                          </p>
                        </div>
                        <UserWashCount
                          label="Awaiting pickup"
                          value={washCounts.awaiting}
                        />
                        <UserWashCount
                          label="In progress"
                          value={washCounts.inProgress}
                        />
                        <UserWashCount
                          label="Ready"
                          value={washCounts.ready}
                        />
                        <button
                          type="button"
                          onClick={() => setSelectedUser(user)}
                          aria-label={`View details for ${name}`}
                          className="inline-flex min-h-10 w-full items-center justify-center gap-2 whitespace-nowrap rounded-full border-2 border-primary bg-[#ffcf4a] px-2 text-xs font-semibold text-primary shadow-[2px_2px_0_#173f3b] transition-transform hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/35"
                        >
                          Details
                          <LuArrowRight size={14} aria-hidden="true" />
                        </button>
                      </article>
                    );
                  })}
                </div>
              </section>
              {pageCount > 1 && (
                <nav
                  aria-label="User pages"
                  className="flex flex-wrap items-center justify-between gap-3 border-t border-primary/10 bg-cream px-4 py-4 sm:px-6"
                >
                  <p className="text-xs text-primary/60" aria-live="polite">
                    Showing {pageStart + 1}–{pageEnd} of {totalUsers} users
                  </p>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setCurrentPage(safeCurrentPage - 1)}
                      disabled={safeCurrentPage === 1}
                      className="min-h-10 rounded-xl border border-primary/20 bg-white px-4 py-2 text-xs font-medium text-primary transition-colors hover:border-primary/40 hover:bg-[#ffcf4a]/25 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/35 disabled:cursor-not-allowed disabled:opacity-45 disabled:hover:bg-white"
                    >
                      Previous
                    </button>
                    <span className="min-w-24 rounded-xl bg-[#72cfc1]/25 px-3 py-2 text-center text-xs font-medium text-primary">
                      Page {safeCurrentPage} of {pageCount}
                    </span>
                    <button
                      type="button"
                      onClick={() => setCurrentPage(safeCurrentPage + 1)}
                      disabled={safeCurrentPage === pageCount}
                      className="min-h-10 rounded-xl border border-primary/20 bg-white px-4 py-2 text-xs font-medium text-primary transition-colors hover:border-primary/40 hover:bg-[#ffcf4a]/25 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/35 disabled:cursor-not-allowed disabled:opacity-45 disabled:hover:bg-white"
                    >
                      Next
                    </button>
                  </div>
                </nav>
              )}
            </>
          );
        })()}
      </section>
      {selectedUser && (
        <AdminUserDetailsModal
          user={currentSelectedUser}
          onOrderUpdated={replaceOrder}
          onClose={() => setSelectedUser(null)}
        />
      )}
    </main>
  );
};

function UserWashCount({ label, value }) {
  return (
    <span className="flex items-center justify-between gap-2 rounded-xl bg-cream/70 px-3 py-2 md:block md:bg-transparent md:px-0 md:py-0">
      <span className="text-[10px] text-primary/55 md:hidden">{label}</span>
      <span className="font-subtitle text-lg font-bold leading-none text-primary md:text-sm">
        {value}
      </span>
    </span>
  );
}

export default AdminUsersPage;
