import { useMemo, useState } from "react";
import { useOutletContext } from "react-router-dom";
import RecentOrders from "../components/Dashboard/RecentOrders";
import TopBar from "../components/Dashboard/TopBar";

const WashesPage = () => {
  const {
    orders,
    ordersStatus,
    ordersError,
    onOpenPickupModal,
  } = useOutletContext();
  const [selectedStatus, setSelectedStatus] = useState("All");

  const statusCounts = useMemo(
    () =>
      orders.reduce((counts, order) => {
        const status = formatStatus(order.status);
        counts.set(status, (counts.get(status) ?? 0) + 1);
        return counts;
      }, new Map()),
    [orders],
  );
  const statuses = ["All", ...statusCounts.keys()];
  const filteredOrders =
    selectedStatus === "All"
      ? orders
      : orders.filter(
          (order) => formatStatus(order.status) === selectedStatus,
        );
  let ordersSummary = "Washes unavailable";
  if (ordersStatus === "ready") {
    ordersSummary = `${filteredOrders.length} of ${orders.length} washes`;
  } else if (ordersStatus === "loading") {
    ordersSummary = "Loading washes…";
  }

  return (
    <div className="min-w-0 py-2 lg:py-1">
      <TopBar
        title="Your washes"
        // eyebrow="WASH HISTORY"
        description="Follow each wash as it moves through care."
        onSchedulePickup={onOpenPickupModal}
      />

      <section
        aria-labelledby="wash-filters-title"
        className="my-6 rounded-3xl border-2 border-primary/15 bg-white p-4 shadow-[4px_4px_0_rgba(23,63,59,0.1)] sm:p-5"
      >
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="font-detail text-[10px] uppercase tracking-[0.18em] text-primary/55">
              Order history
            </p>
            <h2
              id="wash-filters-title"
              className="mt-1 font-display text-2xl leading-none text-primary"
            >
              Filter washes
            </h2>
          </div>
          <p
            className="rounded-full bg-[#72cfc1]/35 px-3 py-1.5 text-xs text-primary"
            aria-live="polite"
          >
            {ordersSummary}
          </p>
        </div>

        <fieldset
          aria-label="Filter washes by status"
          className="mt-4 flex min-w-0 flex-wrap gap-2"
        >
          {statuses.map((status) => (
            <button
              key={status}
              type="button"
              onClick={() => setSelectedStatus(status)}
              aria-pressed={selectedStatus === status}
              className={`inline-flex min-h-10 items-center gap-2 rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/35 ${
                selectedStatus === status
                  ? "border-primary bg-[#173f3b] text-cream shadow-sm"
                  : "border-primary/15 bg-[#fffdf7] text-primary/75 hover:border-primary/40 hover:bg-[#ffcf4a]/25 hover:text-primary"
              }`}
            >
              {status}
              <span
                className={`min-w-5 rounded-full px-1.5 py-0.5 text-center text-[10px] ${
                  selectedStatus === status
                    ? "bg-cream/20 text-cream"
                    : "bg-[#72cfc1]/30 text-primary"
                }`}
              >
                {status === "All" ? orders.length : statusCounts.get(status)}
              </span>
            </button>
          ))}
        </fieldset>
      </section>

      <RecentOrders
        orders={filteredOrders}
        ordersStatus={ordersStatus}
        ordersError={ordersError}
        title="Wash history"
        eyebrow={
          selectedStatus === "All"
            ? "Complete history"
            : `Filtered by ${selectedStatus}`
        }
        showViewAll={false}
        limit={null}
        emptyTitle={
          selectedStatus === "All" ? "No washes just yet" : "No matching washes"
        }
        emptyDescription={
          selectedStatus === "All"
            ? "Book your first wash to get started."
            : `There are no washes marked “${selectedStatus}”. Try another filter.`
        }
      />
    </div>
  );
};

function formatStatus(status = "") {
  const normalized = status.trim().toLowerCase();
  if (normalized === "scheduled") return "Scheduled";
  if (normalized === "awaiting pickup") return "Awaiting pickup";
  if (normalized === "in progress") return "In progress";
  if (normalized === "ready") return "Ready";

  return normalized.replace(/\b\w/g, (letter) => letter.toUpperCase());
}

export default WashesPage;
