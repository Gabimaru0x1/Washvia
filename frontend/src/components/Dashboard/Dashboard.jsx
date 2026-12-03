import { Link, useOutletContext } from "react-router-dom";
import { LuClock3 } from "react-icons/lu";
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

  return (
    <div className="min-w-0 py-2 lg:py-1">
      <TopBar userName={userName} onSchedulePickup={onOpenPickupModal} />
      <section
        aria-labelledby="active-wash-title"
        className="my-6 rounded-2xl border border-ash bg-white/55 p-5 sm:p-7"
      >
        {ordersStatus === "loading" && (
          <p className="text-sm text-primary/65">Loading your active wash…</p>
        )}
        {ordersStatus === "error" && (
          <p role="alert" className="text-sm text-red-800">
            {ordersError || "Could not load your active wash."}
          </p>
        )}
        {ordersStatus === "ready" && activeWash && (
          <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="font-detail text-[10px] uppercase tracking-[0.18em] text-primary/50">
                Your active wash
              </p>
              <h2
                id="active-wash-title"
                className="mt-1 font-display text-3xl leading-none text-primary sm:text-4xl"
              >
                {formatStatus(activeWash.status)}
              </h2>
              <p className="mt-3 text-sm text-primary/70">
                {getNextAction(activeWash.status)}
              </p>
            </div>
            {formatEstimatedReadyDate(activeWash.estimated_ready_on) && (
              <p className="inline-flex items-center gap-2 rounded-full bg-primary/5 px-4 py-2.5 text-sm text-primary/75">
                <LuClock3 size={16} aria-hidden="true" />
                <span>
                  Estimated ready{" "}
                  <strong className="font-medium text-primary">
                    {formatEstimatedReadyDate(activeWash.estimated_ready_on)}
                  </strong>
                </span>
              </p>
            )}
          </div>
        )}
        {ordersStatus === "ready" && !activeWash && (
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="font-detail text-[10px] uppercase tracking-[0.18em] text-primary/50">
                Your active wash
              </p>
              <h2
                id="active-wash-title"
                className="mt-1 font-display text-3xl leading-none text-primary sm:text-4xl"
              >
                No active wash
              </h2>
              <p className="mt-2 text-sm text-primary/65">
                {orders.length > 0
                  ? "Your previous washes are in your order history."
                  : "Use Schedule a pickup above to get started."}
              </p>
            </div>
            {orders.length > 0 && (
              <Link
                to="/dashboard/washes"
                className="inline-flex min-h-11 w-fit items-center rounded-full border border-ash px-5 py-2.5 text-sm font-medium text-primary transition-colors hover:border-primary hover:bg-primary hover:text-cream"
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
    ready: "Next: Your order will be delivered soon.",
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
