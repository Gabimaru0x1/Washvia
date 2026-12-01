import { useState } from "react";
import { Link } from "react-router-dom";

const RecentOrders = ({
  orders = [],
  ordersStatus = "ready",
  ordersError = "",
  limit = 5,
  title = "Recent washes",
  eyebrow = "The latest",
  showViewAll = true,
}) => {
  const visibleOrders = limit ? orders.slice(0, limit) : orders;
  const [selectedOrder, setSelectedOrder] = useState(null);
  let ordersContent;

  if (ordersStatus === "loading") {
    ordersContent = (
      <p className="border-t border-ash px-6 py-8 text-sm text-primary/65">
        Gathering your washes…
      </p>
    );
  } else if (ordersStatus === "error") {
    ordersContent = (
      <p
        className="border-t border-ash px-6 py-8 text-sm text-red-800"
        role="alert"
      >
        {ordersError || "Could not load your washes."}
      </p>
    );
  } else if (visibleOrders.length === 0) {
    ordersContent = (
      <div className="border-t border-ash px-6 py-10 text-center">
        <p className="font-display text-2xl text-primary">No washes just yet</p>
        <p className="mt-2 text-sm text-primary/60">
          Your orders will appear here once you request a pickup.
        </p>
      </div>
    );
  } else {
    ordersContent = (
      <div className="overflow-x-auto">
        <table className="w-full min-w-180 table-fixed border-collapse text-left">
          <colgroup>
            <col className="w-[30%]" />
            <col className="w-[22%]" />
            <col className="w-[18%]" />
            <col className="w-[16%]" />
            <col className="w-[14%]" />
          </colgroup>
          <TableHead />
          <tbody>
            {visibleOrders.map((order) => (
              <TableRow
                key={order.id}
                order={order}
                onViewDetails={() => setSelectedOrder(order)}
              />
            ))}
          </tbody>
        </table>
      </div>
    );
  }

  return (
    <section className="col-span-12 overflow-hidden rounded-2xl border border-ash bg-white/45">
      <div className="flex items-center justify-between px-5 py-5 sm:px-6">
        <div>
          <p className="font-detail text-[10px] uppercase tracking-[0.18em] text-primary/50">
            {eyebrow}
          </p>
          <h3 className="mt-1 font-display text-3xl leading-none text-primary">
            {title}
          </h3>
        </div>
        {showViewAll && (
          <Link
            to="/dashboard/washes"
            className="rounded-full border border-ash px-4 py-2 text-xs font-medium text-primary transition-colors hover:bg-primary hover:text-cream"
          >
            View all
          </Link>
        )}
      </div>

      {ordersContent}
      {selectedOrder && (
        <OrderDetails
          order={selectedOrder}
          onClose={() => setSelectedOrder(null)}
        />
      )}
    </section>
  );
};

export default RecentOrders;

const TableHead = () => {
  return (
    <thead>
      <tr className="border-y border-ash bg-primary/4 font-detail text-[10px] uppercase tracking-[0.12em] text-primary/55">
        <th scope="col" className="py-3 pl-5 font-medium sm:pl-6">
          Order
        </th>
        <th scope="col" className="py-3 pr-5 font-medium">
          Ready by
        </th>
        <th scope="col" className="py-3 font-medium">
          Status
        </th>
        <th scope="col" className="py-3 font-medium">
          Total
        </th>
        <th scope="col" className="py-3 pr-5 font-medium">
          Details
        </th>
      </tr>
    </thead>
  );
};

const TableRow = ({ order, onViewDetails }) => {
  const status = formatStatus(order.status);
  const statusStyles = {
    "awaiting pickup": "bg-[#f3ead8] text-[#7d6336]",
    "picked up": "bg-[#e6e9e4] text-primary",
    scheduled: "bg-[#e6e9e4] text-primary",
    "in progress": "bg-[#dce7de] text-[#28543e]",
    ready: "bg-[#e2ece3] text-[#2c5b40]",
    delivered: "bg-[#e4e9e2] text-[#3d5945]",
    cancelled: "bg-[#f2e3df] text-[#7b453c]",
  };

  const statusClass =
    statusStyles[status.trim().toLowerCase()] ?? "bg-stone-100 text-stone-700";
  const readyDateText = formatReadyDate(
    order.estimated_ready_on,
    order.created_at,
  );
  const serviceLabel = getServiceSummary(order);
  const washIdLabel = formatWashId(order.wash_id);
  const detailsAriaLabel =
    "View details for " + serviceLabel + " " + washIdLabel;

  return (
    <tr className="border-y border-ash/70 text-sm transition-colors hover:bg-primary/2.5">
      <th
        scope="row"
        className="py-4 pl-5 text-left font-detail text-xs font-normal sm:pl-6"
      >
        <span className="flex flex-col gap-1">
          <span className="font-medium capitalize text-primary">
            {serviceLabel}
          </span>
          <span className="text-[11px] text-primary/55">{washIdLabel}</span>
        </span>
      </th>
      <td className="py-4 pr-5 font-detail text-xs text-primary/65">
        {readyDateText}
      </td>
      <td className="py-4">
        <span
          className={`${statusClass} inline-flex rounded-full px-2.5 py-1 text-[11px] font-medium`}
        >
          {status}
        </span>
      </td>
      <td className="py-4 font-detail text-xs text-primary/70">
        {formatAmount(order.total_amount)}
      </td>
      <td className="py-4 pr-5">
        <button
          type="button"
          onClick={onViewDetails}
          className="whitespace-nowrap rounded-full border border-ash px-2 py-1.5 text-xs font-medium text-primary transition-colors hover:bg-primary hover:text-cream"
          aria-label={detailsAriaLabel}
        >
          View details
        </button>
      </td>
    </tr>
  );
};

function OrderDetails({ order, onClose }) {
  const services = getServices(order);
  const washId = formatWashId(order.wash_id);

  return (
    <dialog
      open
      aria-modal="true"
      className="fixed inset-0 z-50 m-0 flex h-full w-full max-h-none max-w-none items-center justify-center border-0 bg-primary/50 p-4"
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
    >
      <button
        type="button"
        aria-label="Close order details"
        className="absolute inset-0 h-full w-full cursor-default"
        onClick={onClose}
      />
      <section
        aria-labelledby="order-details-title"
        className="relative z-10 max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-2xl bg-cream p-5 text-primary shadow-2xl sm:p-7"
      >
        <div className="flex items-start justify-between gap-4 border-b border-ash pb-4">
          <div>
            <p className="font-detail text-[10px] uppercase tracking-[0.16em] text-primary/55">
              Order details
            </p>
            <h2
              id="order-details-title"
              className="mt-1 font-display text-3xl leading-none"
            >
              Order summary
            </h2>
            <p className="mt-2 font-detail text-xs text-primary/60">{washId}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            autoFocus
            className="rounded-full border border-ash px-3 py-1.5 text-xs text-primary transition-colors hover:bg-primary hover:text-cream"
          >
            Close
          </button>
        </div>

        <dl className="mt-5 grid gap-4 text-sm sm:grid-cols-2">
          <OrderDetail label="Status" value={formatStatus(order.status)} />
          <OrderDetail
            label="Services"
            value={services.join(", ") || "—"}
          />
          <OrderDetail
            label="Ready by"
            value={formatReadyDate(order.estimated_ready_on, order.created_at)}
          />
          <OrderDetail label="Total" value={formatAmount(order.total_amount)} />
          <OrderDetail
            label="Placed"
            value={formatDateTime(order.created_at)}
          />
          <OrderDetail
            label="Picked up"
            value={formatDateTime(order.picked_up_on)}
          />
          <OrderDetail
            label="Delivered"
            value={formatDateTime(order.delivered_on)}
          />
          <OrderDetail label="Phone number" value={order.phone_number || "—"} />
          <div className="sm:col-span-2">
            <OrderDetail
              label="Pickup address"
              value={order.pickup_address || "—"}
            />
          </div>
          {order.extra_message && (
            <div className="sm:col-span-2">
              <OrderDetail label="Extra message" value={order.extra_message} />
            </div>
          )}
        </dl>
      </section>
    </dialog>
  );
}

function OrderDetail({ label, value }) {
  return (
    <div>
      <dt className="font-detail text-[10px] uppercase tracking-[0.14em] text-primary/50">
        {label}
      </dt>
      <dd className="mt-1 wrap-break-word text-primary">{value}</dd>
    </div>
  );
}

function formatStatus(status = "") {
  const normalized = status.trim().toLowerCase();

  if (normalized === "picked_up") return "Picked up";
  if (normalized === "awaiting pickup") return "Awaiting pickup";

  return normalized.replace(/\b\w/g, (letter) => letter.toUpperCase());
}

function formatAmount(amount) {
  if (amount == null) return "Pending";

  const numericAmount = Number(amount);
  if (!Number.isFinite(numericAmount)) return "Unavailable";

  return new Intl.NumberFormat("en-NG", {
    style: "currency",
    currency: "NGN",
    minimumFractionDigits: 0,
  }).format(numericAmount);
}

function getServices(order) {
  if (Array.isArray(order.services) && order.services.length > 0) {
    return order.services;
  }
  return order.service ? [order.service] : [];
}

function getServiceSummary(order) {
  const services = getServices(order);
  if (services.length === 0) return "Service not specified";

  return `${services[0]}${services.length > 1 ? "..." : ""}`;
}

function formatWashId(value) {
  if (value == null) return "—";
  const washId = String(value);

  if (/^\d+$/.test(washId)) {
    return `#WV-${washId.padStart(4, "0")}`;
  }

  return `#WV-${washId.replaceAll("-", "").slice(-8).toUpperCase()}`;
}

function formatReadyDate(value, createdAt) {
  let readyDate;

  if (value != null) {
    readyDate = new Date(`${value}T00:00:00Z`);
  } else if (createdAt) {
    readyDate = new Date(createdAt);
    if (!Number.isNaN(readyDate.getTime())) {
      readyDate.setUTCDate(readyDate.getUTCDate() + 5);
    }
  } else {
    return "Pending";
  }

  if (Number.isNaN(readyDate.getTime())) return "Unavailable";

  return new Intl.DateTimeFormat("en-NG", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  }).format(readyDate);
}

function formatDateTime(value) {
  if (!value) return "—";

  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "Unavailable";

  return new Intl.DateTimeFormat("en-NG", {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(date);
}
