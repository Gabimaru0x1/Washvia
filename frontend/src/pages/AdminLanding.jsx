import { useEffect, useState } from "react";
import { Navigate, Outlet } from "react-router-dom";
import Sidebar from "../components/Sidebar/Sidebar";
import { logout } from "../services/auth";

const AdminLanding = () => {
  const [profile, setProfile] = useState(null);
  const [status, setStatus] = useState("loading");
  const [retryCount, setRetryCount] = useState(0);
  const [isLoggingOut, setIsLoggingOut] = useState(false);
  const [logoutError, setLogoutError] = useState(null);

  useEffect(() => {
    document.documentElement.classList.add("dashboard-scrollbar");

    return () => {
      document.documentElement.classList.remove("dashboard-scrollbar");
    };
  }, []);

  useEffect(() => {
    const controller = new AbortController();

    async function loadProfile() {
      try {
        const response = await fetch("/api/v1/users/me", {
          credentials: "include",
          signal: controller.signal,
        });

        if (response.status === 401) {
          setStatus("signed-out");
          return;
        }

        if (!response.ok) {
          throw new Error("Could not load profile.");
        }

        const data = await response.json();
        setProfile(data);
        setStatus("ready");
      } catch (error) {
        if (error.name !== "AbortError") {
          setStatus("error");
        }
      }
    }

    void loadProfile();

    return () => controller.abort();
  }, [retryCount]);

  async function handleLogout() {
    setIsLoggingOut(true);
    setLogoutError("");

    try {
      await logout();
      setProfile(null);
      setStatus("signed-out");
    } catch (error) {
      setLogoutError(error.message);
    } finally {
      setIsLoggingOut(false);
    }
  }

  if (status === "signed-out") {
    return <Navigate to="/login" replace />;
  }

  if (status === "loading") {
    return (
      <main className="flex min-h-screen items-center justify-center bg-cream p-6 text-primary">
        <p className="font-display text-3xl">Preparing your admin space </p>
      </main>
    );
  }

  if (status === "error") {
    return (
      <main className="flex min-h-screen items-center justify-center bg-cream p-6 text-primary">
        <section className="w-full max-w-md rounded-3xl border-2 border-primary/15 bg-white p-8 text-center shadow-[5px_5px_0_rgba(23,63,59,0.12)]">
          <h1 className="font-display text-3xl">
            Could not load your dashboard
          </h1>
          <p className="mt-3 text-sm leading-6 text-primary">
            Check your connection and try again.
          </p>
          <button
            type="button"
            onClick={() => {
              setStatus("loading");
              setRetryCount((count) => count + 1);
            }}
            className="mt-4 rounded-full border-2 border-primary bg-[#ff7a68] px-5 py-2.5 font-medium text-primary shadow-[3px_3px_0_#173f3b] hover:-translate-y-0.5"
          >
            Try Again
          </button>
        </section>
      </main>
    );
  }

  if (profile?.role !== "admin") {
    return <Navigate to="/dashboard" replace />;
  }

  const adminName =
    [profile.first_name].filter(Boolean).join(" ") ||
    profile.email ||
    "Administrator";

  return (
    <main className="mx-auto min-h-screen max-w-[1600px] bg-cream p-3 pb-[calc(6rem+env(safe-area-inset-bottom))] text-primary sm:p-5 sm:pb-[calc(6rem+env(safe-area-inset-bottom))] md:pb-5 lg:grid lg:grid-cols-[236px_minmax(0,1fr)] lg:gap-5">
      <Sidebar
        role="admin"
        userName={adminName}
        onClick={handleLogout}
        disabled={isLoggingOut}
        text={isLoggingOut ? "Logging out…" : "Log out"}
      />

      <div className="min-w-0">
        {logoutError && (
          <p
            role="alert"
            className="mb-4 rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800"
          >
            {logoutError}
          </p>
        )}

        <Outlet context={{ profile, userName: adminName }} />
      </div>
    </main>
  );
};

export default AdminLanding;
