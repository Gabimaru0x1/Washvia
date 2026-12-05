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

  const statuses = useMemo(
    () => [
      "All",
      ...new Set(orders.map((order) => formatStatus(order.status))),
    ],
    [orders],
  );
  const filteredOrders =
    selectedStatus === "All"
      ? orders
      : orders.filter(
          (order) => formatStatus(order.status) === selectedStatus,
        );

  return (
    <div className="min-w-0 py-2 lg:py-1">
      <TopBar
        title="Your washes"
        // eyebrow="WASH HISTORY"
        description="Request a pickup and follow each wash as it moves through care."
        onSchedulePickup={onOpenPickupModal}
      />

      <section className="mb-4">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
          <div>
            {/* <p className="font-detail text-[10px] uppercase tracking-[0.18em] text-primary/50">
              Order history
            </p> */}
            <h2 className="mt-1 font-display text-3xl leading-none">
              Every wash, in view
            </h2>
          </div>
          {/* <span className="text-sm text-primary/55">
            {orders.length} {orders.length === 1 ? "wash" : "washes"}
          </span> */}
        </div>

        <div className="mb-3 flex flex-wrap gap-2">
          {statuses.map((status) => (
            <button
              key={status}
              type="button"
              onClick={() => setSelectedStatus(status)}
              aria-pressed={selectedStatus === status}
              className={`rounded-full border px-3 py-1.5 text-xs transition-colors ${
                selectedStatus === status
                  ? "border-primary bg-primary text-cream"
                  : "border-ash text-primary/65 hover:border-primary/40 hover:text-primary"
              }`}
            >
              {status}
            </button>
          ))}
        </div>

        <RecentOrders
          orders={filteredOrders}
          ordersStatus={ordersStatus}
          ordersError={ordersError}
          title="Wash history"
          eyebrow={`${filteredOrders.length} washes`}
          showViewAll={false}
          limit={null}
        />
      </section>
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
