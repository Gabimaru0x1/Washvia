import { useCallback, useEffect, useRef, useState } from "react";
import { Navigate, Outlet, useLocation, useNavigate } from "react-router-dom";
import { logout } from "../services/auth.js";
import { useDataSync } from "../hooks/useDataSync";
import Sidebar from "../components/Sidebar/Sidebar.jsx";
import SchedulePickupModal from "../components/Dashboard/SchedulePickupModal.jsx";
import { capitalizeName } from "../utils/capitalizeName.js";

export default function UserLanding() {
  const location = useLocation();
  const navigate = useNavigate();
  const [profile, setProfile] = useState(null);
  const [status, setStatus] = useState("loading");
  const [orders, setOrders] = useState([]);
  const [ordersStatus, setOrdersStatus] = useState("loading");
  const [ordersError, setOrdersError] = useState("");
  const [isPickupModalOpen, setIsPickupModalOpen] = useState(false);
  const [pickupModalMode, setPickupModalMode] = useState("new");
  const [pickupModalOrder, setPickupModalOrder] = useState(null);
  const [successMessage, setSuccessMessage] = useState("");
  const [isLoggingOut, setIsLoggingOut] = useState(false);
  const [logoutError, setLogoutError] = useState("");
  const successMessageTimeout = useRef(null);
  const pickupModalRequestHandled = useRef(false);

  useEffect(() => {
    document.documentElement.classList.add("dashboard-scrollbar");

    return () => {
      document.documentElement.classList.remove("dashboard-scrollbar");
    };
  }, []);

  useEffect(
    () => () => window.clearTimeout(successMessageTimeout.current),
    [],
  );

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
          throw new Error(`Could not load profile (HTTP ${response.status})`);
        }

        const data = await response.json();
        setProfile(data);
        setStatus("ready");
      } catch (error) {
        if (error.name !== "AbortError") {
          console.error("Dashboard failed:", error);
          setStatus("error");
        }
      }
    }

    void loadProfile();

    return () => controller.abort();
  }, []);

  useEffect(() => {
    if (
      status !== "ready" ||
      location.state?.openPickupModal !== true ||
      pickupModalRequestHandled.current
    ) {
      return;
    }

    pickupModalRequestHandled.current = true;
    openPickupModal();
    void navigate(location.pathname, { replace: true, state: null });
  }, [location.pathname, location.state, navigate, status]);

  useEffect(() => {
    const controller = new AbortController();

    async function loadOrders() {
      try {
        const response = await fetch("/api/v1/orders", {
          credentials: "include",
          cache: "no-store",
          signal: controller.signal,
        });

        if (response.status === 401) {
          setStatus("signed-out");
          return;
        }

        if (!response.ok) {
          throw new Error(`Could not load washes (HTTP ${response.status})`);
        }

        const data = await response.json();

        if (!Array.isArray(data)) {
          throw new TypeError("The washes response was not a list.");
        }

        setOrders(data);
        setOrdersStatus("ready");
      } catch (error) {
        if (error.name !== "AbortError") {
          console.error("Washes failed:", error);
          setOrdersError("Could not load your washes. Try refreshing.");
          setOrdersStatus("error");
        }
      }
    }

    void loadOrders();

    return () => controller.abort();
  }, []);

  const refreshOrders = useCallback(async () => {
    try {
      const response = await fetch("/api/v1/orders", {
        credentials: "include",
        cache: "no-store",
      });

      if (response.status === 401) {
        setStatus("signed-out");
        return;
      }

      if (!response.ok) {
        throw new Error(`Could not load washes (HTTP ${response.status})`);
      }

      const data = await response.json();
      if (!Array.isArray(data)) {
        throw new TypeError("The washes response was not a list.");
      }

      setOrders(data);
      setOrdersStatus("ready");
      setOrdersError("");
    } catch (error) {
      console.error("Washes refresh failed:", error);
      setOrdersError("Could not refresh your washes. Try again.");
    }
  }, []);

  useDataSync(refreshOrders, {
    enabled: status === "ready",
    changeKeys: ["orders"],
  });

  async function handleLogout() {
    setIsLoggingOut(true);
    setLogoutError("");

    try {
      await logout();
      setProfile(null);
      setStatus("signed-out");
    } catch (error) {
      console.error("Logout failed:", error);
      setLogoutError("Could not log out. Please try again.");
    } finally {
      setIsLoggingOut(false);
    }
  }

  function showSuccessMessage(message) {
    setSuccessMessage(message);
    window.clearTimeout(successMessageTimeout.current);
    successMessageTimeout.current = window.setTimeout(
      () => setSuccessMessage(""),
      4000,
    );
  }

  function handleOrderCreated(order) {
    setProfile((currentProfile) => {
      if (!currentProfile) return currentProfile;

      return {
        ...currentProfile,
        address: currentProfile.address?.trim()
          ? currentProfile.address
          : order.pickup_address,
        phone_number: currentProfile.phone_number?.trim()
          ? currentProfile.phone_number
          : order.phone_number,
      };
    });
    setOrders((currentOrders) => [order, ...currentOrders]);
    setOrdersStatus("ready");
    setOrdersError("");
    setIsPickupModalOpen(false);
    setPickupModalMode("new");
    setPickupModalOrder(null);
    showSuccessMessage("Pickup request submitted successfully.");
  }

  function handleOrderUpdated(order) {
    setOrders((currentOrders) =>
      currentOrders.map((currentOrder) =>
        currentOrder.id === order.id ? order : currentOrder,
      ),
    );
    setIsPickupModalOpen(false);
    setPickupModalMode("new");
    setPickupModalOrder(null);
    showSuccessMessage("Pickup request updated.");
  }

  function openPickupModal(mode = "new", order = null) {
    setPickupModalMode(mode);
    setPickupModalOrder(order);
    setIsPickupModalOpen(true);
  }

  function closePickupModal() {
    setIsPickupModalOpen(false);
    setPickupModalMode("new");
    setPickupModalOrder(null);
  }

  if (status === "signed-out") {
    return <Navigate to="/" replace />;
  }

  if (status === "loading") {
    return null;
  }

  if (status === "error") {
    return (
      <main className="flex min-h-screen items-center justify-center bg-cream p-6 text-primary">
        <p role="alert" className="font-display text-3xl">
          Could not load your dashboard. Try refreshing.
        </p>
      </main>
    );
  }

  const firstName = capitalizeName(profile?.first_name?.trim() || "");

  return (
    <main className="mx-auto min-h-screen max-w-[1600px] bg-cream p-3 pb-[calc(6rem+env(safe-area-inset-bottom))] text-primary sm:p-5 sm:pb-[calc(6rem+env(safe-area-inset-bottom))] md:pb-5 lg:grid lg:grid-cols-[236px_minmax(0,1fr)] lg:gap-5">
      {logoutError && (
        <p
          className="mb-3 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800 lg:col-span-2"
          role="alert"
        >
          {logoutError}
        </p>
      )}

      <Sidebar
        userName={firstName}
        onClick={handleLogout}
        disabled={isLoggingOut}
        text={isLoggingOut ? "Logging out…" : "Log out"}
      />

      <div className="min-w-0">
        {successMessage && (
          <p
            role="status"
            aria-live="polite"
            className="fixed bottom-[calc(5.5rem+env(safe-area-inset-bottom))] right-3 z-70 max-w-[calc(100vw-1.5rem)] rounded-2xl border-2 border-primary bg-[#ffcf4a] px-4 py-3 text-sm font-medium text-primary shadow-[4px_4px_0_rgba(23,63,59,0.2)] sm:right-5 sm:max-w-md sm:px-5 lg:bottom-5"
          >
            {successMessage}
          </p>
        )}
        <Outlet
          context={{
            profile,
            userName: firstName,
            orders,
            ordersStatus,
            ordersError,
            onProfileUpdated: setProfile,
            onShowSuccessMessage: showSuccessMessage,
            onOrderCreated: handleOrderCreated,
            onOrderUpdated: handleOrderUpdated,
            onEditOrder: (order) => openPickupModal("edit", order),
            onOpenPickupModal: () => openPickupModal(),
          }}
        />
      </div>
      {isPickupModalOpen && (
        <SchedulePickupModal
          profile={profile}
          initialOrder={pickupModalOrder}
          mode={pickupModalMode}
          onClose={closePickupModal}
          onOrderCreated={handleOrderCreated}
          onOrderUpdated={handleOrderUpdated}
        />
      )}
    </main>
  );
}
