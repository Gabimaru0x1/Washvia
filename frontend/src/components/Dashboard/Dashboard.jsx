import { Link, useOutletContext } from "react-router-dom";
import { LuArrowRight, LuClock3, LuWashingMachine } from "react-icons/lu";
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
        className="my-6 overflow-hidden rounded-3xl border border-primary/10 bg-white shadow-[0_12px_36px_rgba(34,61,59,0.06)]"
      >
        {ordersStatus === "loading" && (
          <div
            className="flex items-center gap-4 p-5 sm:p-7"
            role="status"
            aria-live="polite"
          >
            <h2 id="active-wash-title" className="sr-only">
              Active wash
            </h2>
            <span className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-[#e6ece4] text-primary motion-safe:animate-pulse">
              <LuWashingMachine size={21} aria-hidden="true" />
            </span>
            <span className="min-w-0 flex-1">
              <span className="block h-3 w-24 rounded-full bg-primary/10" />
              <span className="mt-3 block h-5 max-w-48 rounded-full bg-primary/10" />
              <span className="mt-2 block h-3 max-w-64 rounded-full bg-primary/5" />
              <span className="sr-only">Loading your active wash…</span>
            </span>
          </div>
        )}
        {ordersStatus === "error" && (
          <div
            role="alert"
            className="flex items-start gap-4 p-5 sm:p-7"
          >
            <span className="flex size-11 shrink-0 items-center justify-center rounded-2xl bg-red-50 text-red-800">
              <LuWashingMachine size={20} aria-hidden="true" />
            </span>
            <div className="min-w-0">
              <h2
                id="active-wash-title"
                className="font-display text-2xl leading-none text-primary sm:text-3xl"
              >
                Active wash unavailable
              </h2>
              <p className="mt-2 text-sm leading-6 text-primary/65">
                {ordersError || "Try refreshing the dashboard."}
              </p>
            </div>
          </div>
        )}
        {ordersStatus === "ready" && activeWash && (
          <div className="relative grid gap-5 p-5 sm:p-7 lg:grid-cols-[minmax(0,1fr)_minmax(15rem,auto)] lg:items-center">
            <span
              aria-hidden="true"
              className="absolute inset-x-0 top-0 h-1 bg-linear-to-r from-[#b8c5ac] via-primary/65 to-primary"
            />
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-3">
                {/* <span className="flex-center size-11 shrink-0 items-center justify-center rounded-2xl bg-[#e6ece4] text-primary">
                  <LuWashingMachine size={20} strokeWidth={1.7} aria-hidden="true" />
                </span> */}
                <p className="font-detail text-[10px] uppercase tracking-[0.16em] text-primary/50">
                  Your current wash
                </p>
              </div>
              <h2
                id="active-wash-title"
                className="mt- font-display text-3xl leading-tight text-primary sm:text-4xl"
              >
                {formatStatus(activeWash.status)}
              </h2>
              <p className="mt- max-w-2xl text-sm leading-6 text-primary/70">
                {getNextAction(activeWash.status)}
              </p>
            </div>
            {estimatedReadyDate && (
              <div className="flex items-center gap-3 rounded-2xl border border-[#dfe7dd] bg-[#f7f9f6] p-4 sm:p-5 lg:min-w-60">
                <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-white text-primary shadow-sm">
                  <LuClock3 size={18} aria-hidden="true" />
                </span>
                <span className="min-w-0">
                  <span className="block font-detail text-[9px] uppercase tracking-[0.14em] text-primary/50">
                    Estimated ready
                  </span>
                  <strong className="mt-1 block text-base font-semibold text-primary">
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
              {/* <span className="flex size-11 shrink-0 items-center justify-center rounded-2xl bg-[#e6ece4] text-primary">
                <LuWashingMachine
                  size={21}
                  strokeWidth={1.7}
                  aria-hidden="true"
                />
              </span> */}
              <div>
                <p className="font-detail text-[10px] uppercase tracking-[0.16em] text-primary/50">
                  Current wash
                </p>
                <h2
                  id="active-wash-title"
                  className="mt-1 font-display text-3xl leading-tight text-primary sm:text-4xl"
                >
                  No active wash
                </h2>
                <p className="mt- text-sm leading-5 text-primary/65">
                  {orders.length > 0
                    ? "Your previous washes are in your wash history."
                    : "Use Request a pickup above to get started."}
                </p>
              </div>
            </div>
            {orders.length > 0 && (
              <Link
                to="/dashboard/washes"
                className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-lg border border-ash bg-white text-primary px-5 py-2.5 text-sm font-medium transition-colors hover:border-primary/30 hover:bg-primary/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/35 sm:w-fit"
              >
                View wash history
                <LuArrowRight size={15} aria-hidden="true" />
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
    "awaiting pickup": "We’ll be by soon to pick up your laundry.",
    scheduled: "Your laundry has been scheduled for care.",
    "in progress":
      "Your laundry is in progress and will be ready by the estimated date.",
    ready: "Your laundry is ready and will be delivered soon.",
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
