import { Link, useOutletContext } from "react-router-dom";
import { LuClock3, LuWashingMachine } from "react-icons/lu";
import TopBar from "./TopBar";
import Grid from "./Grid";

const Dashboard = () => {
  const { userName, orders, ordersStatus, ordersError, onOpenPickupModal } =
    useOutletContext();
  const activeWash =
    ordersStatus === "ready"
      ? orders.find(
          (order) => !["delivered", "cancelled"].includes(getStatus(order)),
        )
      : null;
  const estimatedReadyDate = activeWash
    ? formatEstimatedReadyDate(activeWash.estimated_ready_on)
    : "";

  return (
    <div className="min-w-0 py-2 lg:py-1">
      <TopBar userName={userName} onSchedulePickup={onOpenPickupModal} />
      <section
        aria-labelledby="active-wash-title"
        className="my-6 overflow-hidden rounded-2xl border border-ash bg-white/65 shadow-sm"
      >
        <div className="h-1 bg-primary/70" aria-hidden="true" />
        {ordersStatus === "loading" && (
          <div
            className="flex items-center gap-3 p-5 sm:p-7"
            role="status"
            aria-live="polite"
          >
            <h2 id="active-wash-title" className="sr-only">
              Active wash
            </h2>
            <span className="size-10 motion-safe:animate-pulse rounded-xl bg-primary/10" />
            <p className="text-sm text-primary/65">
              Loading your active wash…
            </p>
          </div>
        )}
        {ordersStatus === "error" && (
          <div
            role="alert"
            className="m-4 rounded-xl border border-red-200 bg-red-50 px-4 py-3 sm:m-6"
          >
            <h2
              id="active-wash-title"
              className="text-sm font-medium text-red-900"
            >
              Could not load your active wash
            </h2>
            <p className="mt-1 text-sm text-red-800">
              {ordersError || "Try refreshing the dashboard."}
            </p>
          </div>
        )}
        {ordersStatus === "ready" && activeWash && (
          <div className="grid gap-5 p-5 sm:p-7 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-center">
            <div className="min-w-0">
              <div className="flex items-center gap-3">
                <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-cream text-primary">
                  <LuWashingMachine
                    size={20}
                    strokeWidth={1.7}
                    aria-hidden="true"
                  />
                </span>
                <p className="font-detail text-[10px] uppercase tracking-[0.18em] text-primary/55">
                  Your active wash
                </p>
              </div>
              <h2
                id="active-wash-title"
                className="mt-4 font-display text-4xl leading-none text-primary sm:text-5xl"
              >
                {formatStatus(activeWash.status)}
              </h2>
              <p className="mt-2 max-w-2xl text-sm leading-6 text-primary/70">
                {getNextAction(activeWash.status)}
              </p>
            </div>
            {estimatedReadyDate && (
              <div className="flex items-center gap-3 rounded-xl border border-ash bg-cream/70 px-4 py-3.5 lg:min-w-60">
                <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-white text-primary">
                  <LuClock3 size={17} aria-hidden="true" />
                </span>
                <span>
                  <span className="block text-xs text-primary/60">
                    Estimated ready
                  </span>
                  <strong className="mt-0.5 block text-sm font-medium text-primary">
                    {estimatedReadyDate}
                  </strong>
                </span>
              </div>
            )}
          </div>
        )}
        {ordersStatus === "ready" && !activeWash && (
          <div className="flex flex-col gap-5 p-5 sm:flex-row sm:items-center sm:justify-between sm:p-7">
            <div className="flex min-w-0 items-start gap-4">
              <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-cream text-primary">
                <LuWashingMachine
                  size={21}
                  strokeWidth={1.7}
                  aria-hidden="true"
                />
              </span>
              <div>
                <p className="font-detail text-[10px] uppercase tracking-[0.18em] text-primary/55">
                  Your active wash
                </p>
                <h2
                  id="active-wash-title"
                  className="mt-1 font-display text-3xl leading-none text-primary sm:text-4xl"
                >
                  No active wash
                </h2>
                <p className="mt-2 text-sm leading-5 text-primary/65">
                  {orders.length > 0
                    ? "Your previous washes are in your order history."
                    : "Use Request a pickup above to get started."}
                </p>
              </div>
            </div>
            {orders.length > 0 && (
              <Link
                to="/dashboard/washes"
                className="inline-flex min-h-11 w-full items-center justify-center rounded-full bg-primary px-5 py-2.5 text-sm font-medium text-cream transition-colors hover:bg-pine sm:w-fit"
              >
                View wash history
              </Link>
            )}
          </div>
        )}
      </section>
      <Grid
        orders={orders}
        ordersStatus={ordersStatus}
        ordersError={ordersError}
      />
    </div>
  );
};

export default Dashboard;

function getStatus(order) {
  return order.status?.trim().toLowerCase() || "";
}

function formatStatus(status = "") {
  const normalized = status.trim().toLowerCase();
  if (normalized === "picked_up") return "Picked up";
  return normalized.replace(/\b\w/g, (letter) => letter.toUpperCase());
}

function getNextAction(status = "") {
  const nextActions = {
    "awaiting pickup": "Next: Your pickup is being coordinated.",
    scheduled: "Next: Your laundry has been scheduled for care.",
    "in progress":
      "Next: Your laundry is in progress and will be ready by the estimated date.",
    ready: "Next: Your order is ready for delivery.",
  };

  return (
    nextActions[status.trim().toLowerCase()] ||
    "Check your wash details for the latest update."
  );
}

function formatEstimatedReadyDate(value) {
  if (!value) return "";

  const date = new Date(`${value}T00:00:00Z`);
  if (Number.isNaN(date.getTime())) return "";

  return new Intl.DateTimeFormat("en-NG", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  }).format(date);
}
