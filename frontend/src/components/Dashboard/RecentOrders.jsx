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
        <table className="w-full min-w-180 table-auto border-collapse text-left">
          <TableHead />
          <tbody>
            {visibleOrders.map((order) => (
              <TableRow key={order.id} order={order} />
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
    </section>
  );
};

export default RecentOrders;

const TableHead = () => {
  return (
    <thead>
      <tr className="border-y border-ash bg-primary/4 font-detail text-[10px] uppercase tracking-[0.12em] text-primary/55">
        <th scope="col" className="py-3 pl-5 font-medium sm:pl-6">
          Wash ID
        </th>
        <th scope="col" className="py-3 font-medium">
          Service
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
      </tr>
    </thead>
  );
};

const TableRow = ({ order }) => {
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

  return (
    <tr className="border-y border-ash/70 text-sm transition-colors hover:bg-primary/2.5">
      <th
        scope="row"
        className="py-4 pl-5 text-left font-detail text-xs font-normal sm:pl-6"
      >
        <span className="font-medium text-primary">
          {order.wash_id != null
            ? `#WV-${String(order.wash_id).padStart(4, "0")}`
            : "—"}
        </span>
      </th>
      <td className="py-4 text-xs capitalize text-primary/70">
        {order.service || "Service not specified"}
      </td>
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
        {formatAmount(5000)}
      </td>
    </tr>
  );
};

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
