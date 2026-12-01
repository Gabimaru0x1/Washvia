import { useMemo, useState } from "react";
import { LuCalendarPlus } from "react-icons/lu";
import { useOutletContext } from "react-router-dom";
import RecentOrders from "../components/Dashboard/RecentOrders";
import TopBar from "../components/Dashboard/TopBar";
import { createOrder } from "../services/orders";

const WashesPage = () => {
  const {
    orders,
    ordersStatus,
    ordersError,
    onOrderCreated,
    profile,
  } = useOutletContext();
  const [selectedStatus, setSelectedStatus] = useState("All");
  const [service, setService] = useState("Wash & Fold");
  const [pickupAddress, setPickupAddress] = useState(profile?.address || "");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [requestError, setRequestError] = useState("");
  const [requestSuccess, setRequestSuccess] = useState("");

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

  async function handleSubmit(event) {
    event.preventDefault();
    if (isSubmitting) return;

    setIsSubmitting(true);
    setRequestError("");
    setRequestSuccess("");

    try {
      const order = await createOrder({
        service,
        pickup_address: pickupAddress.trim(),
      });
      onOrderCreated(order);
      setSelectedStatus("All");
      setRequestSuccess("Your pickup request has been received.");
    } catch (error) {
      console.error("Pickup request failed:", error);
      setRequestError(error.message);
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <div className="min-w-0 py-2 lg:py-1">
      <TopBar
        title="Your washes"
        eyebrow="YOUR ORDERS"
        description="Request a pickup and follow each wash as it moves through care."
        showScheduleButton={false}
      />

      <section className="my-6 rounded-2xl bg-primary p-5 text-cream sm:p-7">
        <div className="max-w-2xl">
          <p className="font-detail text-[10px] uppercase tracking-[0.2em] text-cream/60">
            Start a fresh cycle
          </p>
          <h2 className="mt-2 font-display text-3xl leading-none sm:text-4xl">
            Request a pickup
          </h2>
        </div>

        <form
          onSubmit={handleSubmit}
          className="mt-5 grid gap-3 sm:grid-cols-[1fr_1.5fr_auto] sm:items-end"
        >
          <label className="block text-xs text-cream/75">
            <span className="block">Service</span>
            <select
              value={service}
              onChange={(event) => setService(event.target.value)}
              className="mt-2 block h-11 w-full rounded-xl border border-cream/20 bg-cream px-3 text-sm text-primary focus:outline-none focus:ring-2 focus:ring-cream/70"
            >
              <option>Wash &amp; Fold</option>
              <option>Dry Cleaning</option>
              <option>Ironing</option>
              <option>Stain Removal</option>
            </select>
          </label>

          <label className="block text-xs text-cream/75">
            Pickup address{" "}
            <input
              value={pickupAddress}
              onChange={(event) => setPickupAddress(event.target.value)}
              required
              maxLength={128}
              placeholder="Where should we collect your laundry?"
              className="mt-2 block h-11 w-full rounded-xl border border-cream/20 bg-cream px-3 text-sm text-primary placeholder:text-primary/45 focus:outline-none focus:ring-2 focus:ring-cream/70"
            />
          </label>

          <button
            type="submit"
            disabled={isSubmitting || !pickupAddress.trim()}
            className="inline-flex h-11 items-center justify-center gap-2 rounded-full bg-cream px-5 text-sm font-medium text-primary transition-colors hover:bg-white disabled:cursor-not-allowed disabled:opacity-60"
          >
            <LuCalendarPlus size={16} />
            {isSubmitting ? "Requesting…" : "Request pickup"}
          </button>
        </form>

        {requestError && (
          <p role="alert" className="mt-3 text-sm text-red-200">
            {requestError}
          </p>
        )}
        {requestSuccess && (
          <output className="mt-3 block text-sm text-cream/80">
            {requestSuccess}
          </output>
        )}
      </section>

      <section className="mb-4">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="font-detail text-[10px] uppercase tracking-[0.18em] text-primary/50">
              Order history
            </p>
            <h2 className="mt-1 font-display text-3xl leading-none">
              Every wash, in view
            </h2>
          </div>
          <span className="text-xs text-primary/55">
            {orders.length} {orders.length === 1 ? "wash" : "washes"}
          </span>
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
          eyebrow={`${filteredOrders.length} shown`}
          showViewAll={false}
          limit={null}
        />
      </section>
    </div>
  );
};

function formatStatus(status = "") {
  const normalized = status.trim().toLowerCase();
  if (normalized === "picked_up") return "Picked up";
  if (normalized === "awaiting pickup") return "Awaiting pickup";

  return normalized.replace(/\b\w/g, (letter) => letter.toUpperCase());
}

export default WashesPage;
