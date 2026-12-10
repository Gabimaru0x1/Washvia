import { useState, useEffect } from "react";
import { getAdminOrders } from "../../services/adminOrders";
import TopBar from "../../components/Dashboard/TopBar";
import AdminOrderModal from "./AdminOrderModal";
import { formatAmount } from "../../utils/formatAmount";
import { LuArrowRight } from "react-icons/lu";

const AdminOrdersPage = () => {
  const [orders, setOrders] = useState([]);
  const [status, setStatus] = useState("loading");
  const [error, setError] = useState(null);
  const [selectedOrderId, setSelectedOrderId] = useState(null);

  async function loadOrders() {
    setStatus("loading");
    setError(null);

    try {
      const data = await getAdminOrders();
      setOrders(data);
      setStatus("ready");
      setError(null);
    } catch (loadError) {
      setError(loadError.message);
      setStatus("error");
    }
  }

  useEffect(() => {
    let isMounted = true;

    getAdminOrders()
      .then((data) => {
        if (!isMounted) return;
        setOrders(data);
        setStatus("ready");
        setError(null);
      })
      .catch((loadError) => {
        if (!isMounted) return;
        setError(loadError.message);
        setStatus("error");
      });

    return () => {
      isMounted = false;
    };
  }, []);

  const replaceOrder = (updatedOrder) => {
    setOrders((currentOrders) =>
      currentOrders.map((order) =>
        order.id === updatedOrder.id
          ? { ...order, ...updatedOrder }
          : order,
      ),
    );
  };

  const selectedOrder = orders.find((order) => order.id === selectedOrderId);

  if (status === "loading") {
    return (
      <main className="min-w-0 py-2 lg:py-1">
        <TopBar
          title="Orders"
          eyebrow="ADMIN / ORDERS"
          description="Review customer pickups and move each order through care."
          showScheduleButton={false}
        />
        <section
          className="mt-6 rounded-3xl border border-primary/10 bg-white p-6 text-primary shadow-[0_12px_36px_rgba(34,61,59,0.06)] sm:p-8"
          role="status"
          aria-live="polite"
        >
          <p className="font-display text-2xl">Loading orders…</p>
        </section>
      </main>
    );
  }

  let orderContent;
  if (status === "error") {
    orderContent = (
      <section
        role="alert"
        className="rounded-3xl border border-[#ff7a68]/35 bg-white p-6 shadow-[0_12px_36px_rgba(34,61,59,0.06)] sm:p-8"
      >
        <h2 className="font-display text-2xl leading-tight text-primary sm:text-3xl">
          Could not load orders
        </h2>
        <p className="mt-2 text-sm leading-6 text-primary/65">{error}</p>
        <button
          type="button"
          onClick={() => void loadOrders()}
          className="mt-4 inline-flex min-h-11 items-center justify-center rounded-xl border-2 border-primary bg-[#ff7a68] px-5 py-2.5 text-sm font-semibold text-primary shadow-[3px_3px_0_#173f3b] transition-transform hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40 focus-visible:ring-offset-2"
        >
          Try again
        </button>
      </section>
    );
  } else if (orders.length === 0) {
    orderContent = (
      <OrderPanel>
        <div className="bg-cream px-5 py-12 text-center sm:px-6">
          <p className="font-detail text-[10px] uppercase tracking-[0.16em] text-primary/55">
            Order queue
          </p>
          <h2 className="mt-2 font-display text-3xl leading-tight text-primary sm:text-4xl">
            No orders yet
          </h2>
          <p className="mt-2 text-sm leading-6 text-primary/65">
            New pickup requests will appear here.
          </p>
        </div>
      </OrderPanel>
    );
  } else {
    orderContent = (
      <OrderPanel count={orders.length}>
        <section aria-label="Orders" className="space-y-3 bg-white p-4 sm:p-5">
          {orders.map((order) => (
            <article
              key={order.id}
              className="grid min-w-0 gap-3 rounded-2xl border border-primary/15 p-4 transition-colors hover:border-primary/35 md:grid-cols-[minmax(0,1.4fr)_minmax(8rem,.8fr)_minmax(7rem,.6fr)_minmax(8rem,.75fr)_6rem] md:items-center md:gap-4"
            >
              <div className="flex min-w-0 items-center justify-between gap-3">
                <div className="min-w-0">
                  <p className="wrap-break-word text-sm font-semibold capitalize text-primary">
                    {getServiceSummary(order)}
                  </p>
                  <p className="mt-1 font-detail text-[11px] text-primary/50">
                    {formatWashId(order.wash_id)}
                  </p>
                </div>
                <span className="md:hidden">
                  <StatusBadge status={formatStatus(order.status)} />
                </span>
              </div>

              <div className="grid min-w-0 grid-cols-2 gap-3 md:contents">
                <RowDetail label="Ready by" value={formatReadyDate(order.estimated_ready_on)} />
                <RowDetail label="Total" value={formatAmount(order.total_amount)} />
              </div>

              <div className="hidden md:block">
                <StatusBadge status={formatStatus(order.status)} />
              </div>
              <button
                type="button"
                onClick={() => setSelectedOrderId(order.id)}
                aria-label={`Update details for ${getServiceSummary(order)} ${formatWashId(order.wash_id)}`}
                className="inline-flex min-h-10 w-full items-center justify-center gap-2 whitespace-nowrap rounded-xl border border-primary/25 bg-white px-2 text-xs font-medium text-primary transition-colors hover:border-primary/40 hover:bg-[#72cfc1]/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/35"
              >
                Update
                <LuArrowRight size={14} aria-hidden="true" />
              </button>
            </article>
          ))}
        </section>
      </OrderPanel>
    );
  }

  return (
    <main className="min-w-0 space-y-6 py-2 lg:py-1">
      <TopBar
        title="Orders"
        eyebrow="ADMIN / ORDERS"
        description="Review customer pickups and move each order through care."
        showScheduleButton={false}
      />

      {error && status !== "error" && (
        <p
          role="alert"
          className="rounded-2xl border border-[#ff7a68]/35 bg-[#ff7a68]/10 px-4 py-3 text-sm leading-6 text-primary"
        >
          {error}
        </p>
      )}

      {orderContent}
      {selectedOrder && (
        <AdminOrderModal
          order={selectedOrder}
          onClose={() => setSelectedOrderId(null)}
          onOrderUpdated={replaceOrder}
        />
      )}
    </main>
  );
};

function OrderPanel({ count, children }) {
  return (
    <section className="overflow-hidden rounded-3xl border-2 border-primary/15 bg-white shadow-[5px_5px_0_rgba(23,63,59,0.12)]">
      <header className="border-b-2 border-primary/10 bg-[#72cfc1]/20 px-5 py-5 sm:px-6">
        <div className="flex flex-wrap items-center gap-2">
          <p className="font-detail text-[10px] uppercase tracking-[0.16em] text-primary/50">
            The latest
          </p>
          {count !== undefined && (
            <span className="rounded-full bg-[#ffcf4a]/55 px-2.5 py-1 text-[10px] font-medium text-primary">
              {count} {count === 1 ? "order" : "orders"}
            </span>
          )}
        </div>
        <h2 className="mt-1 font-display text-2xl leading-none text-primary sm:text-3xl">
          Order queue
        </h2>
        <p className="mt-2 text-xs text-primary/55 sm:text-sm">
          Review each wash and update its price, schedule, or status.
        </p>
      </header>
      {children}
    </section>
  );
}

function RowDetail({ label, value }) {
  return (
    <div className="min-w-0">
      <p className="text-[10px] uppercase tracking-widest text-primary/45 md:sr-only">
        {label}
      </p>
      <p className="mt-1 truncate text-xs font-medium text-primary md:mt-0">
        {value}
      </p>
    </div>
  );
}

function StatusBadge({ status = "Unknown" }) {
  const normalizedStatus = status?.trim().toLowerCase() || "";
  const badgeStyles = {
    "awaiting pickup": "bg-[#ff7a68]/25 text-[#7b3026]",
    "picked up": "bg-[#ffcf4a]/55 text-primary",
    scheduled: "bg-[#d7eadc] text-primary",
    "in progress": "bg-[#72cfc1]/40 text-[#173f3b]",
    ready: "bg-[#ffcf4a]/55 text-[#173f3b]",
    delivered: "bg-[#72cfc1]/35 text-[#173f3b]",
    cancelled: "bg-[#ff7a68]/25 text-[#7b3026]",
  };
  return (
    <span
      className={`inline-flex max-w-full shrink-0 rounded-full px-2.5 py-1 text-[11px] font-medium capitalize ${
        badgeStyles[normalizedStatus] || "bg-stone-100 text-stone-700"
      }`}
    >
      {status || "Unknown"}
    </span>
  );
}

function getServiceSummary(order) {
  if (!Array.isArray(order.services) || order.services.length === 0) {
    return "Service not specified";
  }
  return `${order.services[0]}${order.services.length > 1 ? "..." : ""}`;
}

function formatWashId(value) {
  if (value == null) return "—";
  const washId = String(value);

  if (/^\d+$/.test(washId)) {
    return `#WV-${washId.padStart(4, "0")}`;
  }

  return `#WV-${washId.replaceAll("-", "").slice(-8).toUpperCase()}`;
}

function formatStatus(status = "") {
  const normalized = status.trim().toLowerCase();
  if (normalized === "picked_up") return "Picked up";
  if (normalized === "awaiting pickup") return "Awaiting pickup";

  return normalized.replace(/\b\w/g, (letter) => letter.toUpperCase());
}

function formatReadyDate(value) {
  if (!value) return "Pending";

  const date = new Date(`${value}T00:00:00Z`);
  if (Number.isNaN(date.getTime())) return "Unavailable";

  return new Intl.DateTimeFormat("en-NG", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  }).format(date);
}

export default AdminOrdersPage;
