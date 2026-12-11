import { useState, useEffect, useMemo, useCallback, useRef } from "react";
import { getAdminOrders } from "../../services/adminOrders";
import { useDataSync } from "../../hooks/useDataSync";
import TopBar from "../../components/Dashboard/TopBar";
import OrderStatusOverview from "../../components/Dashboard/OrderStatusOverview";
import AdminOrderModal from "./AdminOrderModal";
import { formatAmount } from "../../utils/formatAmount";
import { LuArrowRight } from "react-icons/lu";

const ORDERS_PER_PAGE = 10;
const EMPTY_ORDERS_PAGE = {
  items: [],
  total: 0,
  page: 1,
  pages: 1,
  status_counts: [],
};

const AdminOrdersPage = () => {
  const [ordersPage, setOrdersPage] = useState(EMPTY_ORDERS_PAGE);
  const [status, setStatus] = useState("loading");
  const [error, setError] = useState(null);
  const [selectedOrderId, setSelectedOrderId] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedStatus, setSelectedStatus] = useState("All");
  const requestId = useRef(0);

  const fetchOrders = useCallback(async (page, filter) => {
    const activeRequestId = ++requestId.current;
    try {
      const data = await getAdminOrders({
        page,
        perPage: ORDERS_PER_PAGE,
        status: filter === "All" ? undefined : filter,
      });
      if (activeRequestId !== requestId.current) return;
      setOrdersPage(data);
      setCurrentPage(data.page);
      setStatus("ready");
      setError(null);
    } catch (loadError) {
      if (activeRequestId !== requestId.current) return;
      setError(loadError.message);
      setStatus((currentStatus) =>
        currentStatus === "loading" ? "error" : currentStatus,
      );
    }
  }, []);

  const refreshOrders = useCallback(
    () => fetchOrders(currentPage, selectedStatus),
    [currentPage, fetchOrders, selectedStatus],
  );

  useDataSync(refreshOrders, { changeKeys: ["orders"] });

  useEffect(() => {
    const activeRequestId = ++requestId.current;
    getAdminOrders({ page: 1, perPage: ORDERS_PER_PAGE })
      .then((data) => {
        if (activeRequestId !== requestId.current) return;
        setOrdersPage(data);
        setCurrentPage(data.page);
        setStatus("ready");
        setError(null);
      })
      .catch((loadError) => {
        if (activeRequestId !== requestId.current) return;
        setError(loadError.message);
        setStatus("error");
      });

    return () => {
      requestId.current += 1;
    };
  }, []);

  const replaceOrder = (updatedOrder) => {
    const previousOrder = ordersPage.items.find(
      (order) => order.id === updatedOrder.id,
    );
    setOrdersPage((current) => ({
      ...current,
      items: current.items.map((order) =>
        order.id === updatedOrder.id ? { ...order, ...updatedOrder } : order,
      ),
    }));
    if (previousOrder?.status !== updatedOrder.status) {
      void fetchOrders(currentPage, selectedStatus);
    }
  };

  const orders = ordersPage.items;
  const selectedOrder = orders.find((order) => order.id === selectedOrderId);
  const statusCounts = useMemo(
    () =>
      ordersPage.status_counts.reduce((counts, item) => {
        const orderStatus = formatStatus(item.status);
        counts.set(
          orderStatus,
          (counts.get(orderStatus) ?? 0) + item.count,
        );
        return counts;
      }, new Map()),
    [ordersPage.status_counts],
  );
  const totalOrders = [...statusCounts.values()].reduce(
    (total, count) => total + count,
    0,
  );
  const statuses = ["All", ...statusCounts.keys()];
  const filteredTotal =
    selectedStatus === "All" ? totalOrders : statusCounts.get(selectedStatus) || 0;
  const pageCount = ordersPage.pages || 1;
  const safeCurrentPage = ordersPage.page || 1;
  const pageStart = (safeCurrentPage - 1) * ORDERS_PER_PAGE;
  const pageOrders = orders;

  let orderContent;
  if (status === "error") {
    orderContent = (
      <section
        role="alert"
        className="rounded-[1.75rem] border-2 border-primary bg-white p-6 shadow-[5px_5px_0_rgba(23,63,59,0.14)] sm:p-8"
      >
        <h2 className="font-subtitle text-2xl font-bold leading-tight text-primary sm:text-3xl">
          Could not load orders
        </h2>
        <p className="mt-2 text-sm leading-6 text-primary/65">{error}</p>
        <button
          type="button"
          onClick={() => {
            setStatus("loading");
            void fetchOrders(currentPage, selectedStatus);
          }}
          className="mt-4 inline-flex min-h-11 items-center justify-center rounded-full border-2 border-primary bg-[#ff7a68] px-5 py-2.5 text-sm font-semibold text-primary shadow-[3px_3px_0_#173f3b] transition-transform hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40 focus-visible:ring-offset-2"
        >
          Try again
        </button>
      </section>
    );
  } else if (status === "loading") {
    orderContent = (
      <OrderPanel>
        <section
          aria-label="Orders"
          aria-busy="true"
          className="space-y-3 bg-white p-4 sm:p-5"
        >
          {Array.from({ length: 4 }, (_, index) => (
            <div
              key={index}
              aria-hidden="true"
              className="animate-pulse rounded-2xl border-2 border-primary/10 bg-[#fffdf7] p-4 sm:p-5"
            >
              <div className="h-4 w-2/5 rounded bg-primary/10" />
              <div className="mt-3 h-3 w-1/4 rounded bg-primary/10" />
              <div className="mt-5 h-3 w-full rounded bg-primary/10" />
            </div>
          ))}
        </section>
      </OrderPanel>
    );
  } else if (filteredTotal === 0 && totalOrders === 0) {
    orderContent = (
      <OrderPanel>
        <div className="bg-cream px-5 py-12 text-center sm:px-6">
          <p className="font-detail text-[10px] uppercase tracking-[0.16em] text-primary/55">
            Order queue
          </p>
          <h2 className="mt-2 font-subtitle text-3xl font-black leading-tight text-primary sm:text-4xl">
            No orders yet
          </h2>
          <p className="mt-2 text-sm leading-6 text-primary/65">
            New pickup requests will appear here.
          </p>
        </div>
      </OrderPanel>
    );
  } else if (filteredTotal === 0) {
    orderContent = (
      <OrderPanel count={0}>
        <div className="bg-cream px-5 py-10 text-center sm:px-6">
          <h2 className="font-subtitle text-2xl font-black text-primary">
            No washes match this status
          </h2>
          <button
            type="button"
            onClick={() => {
              setSelectedStatus("All");
              setCurrentPage(1);
              void fetchOrders(1, "All");
            }}
            className="mt-4 inline-flex min-h-10 items-center justify-center rounded-full border-2 border-primary bg-[#ffcf4a] px-4 py-2 text-xs font-semibold text-primary shadow-[2px_2px_0_#173f3b] transition-transform hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/35"
          >
            Clear filters
          </button>
        </div>
      </OrderPanel>
    );
  } else {
    orderContent = (
      <OrderPanel count={ordersPage.total}>
        <>
          <section aria-label="Orders" className="space-y-3 bg-white p-4 sm:p-5">
            {pageOrders.map((order) => (
              <article
                key={order.id}
                className="grid min-w-0 gap-3 rounded-2xl border-2 border-primary/10 bg-[#fffdf7] p-4 transition-colors hover:border-primary/25 hover:bg-[#72cfc1]/10 md:grid-cols-[minmax(0,1.4fr)_minmax(8rem,.8fr)_minmax(7rem,.6fr)_minmax(7rem,.6fr)_minmax(8rem,.75fr)_6rem] md:items-center md:gap-4"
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
                  <RowDetail
                    label="Ready by"
                    value={formatReadyDate(order.estimated_ready_on)}
                  />
                  <RowDetail label="Total" value={formatAmount(order.total_amount)} />
                  <RowDetail
                    label="Payment"
                    value={order.is_paid ? "Paid" : "Unpaid"}
                  />
                </div>

                <div className="hidden md:block">
                  <StatusBadge status={formatStatus(order.status)} />
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedOrderId(order.id)}
                  aria-label={`Update details for ${getServiceSummary(order)} ${formatWashId(order.wash_id)}`}
                  className="inline-flex min-h-10 w-full items-center justify-center gap-2 whitespace-nowrap rounded-full border-2 border-primary bg-[#ffcf4a] px-2 text-xs font-semibold text-primary shadow-[2px_2px_0_#173f3b] transition-transform hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/35"
                >
                  Update
                  <LuArrowRight size={14} aria-hidden="true" />
                </button>
              </article>
            ))}
          </section>
          {pageCount > 1 && (
            <nav
              aria-label="Order pages"
              className="flex flex-wrap items-center justify-between gap-3 border-t border-primary/10 bg-cream px-4 py-4 sm:px-6"
            >
              <p className="text-xs text-primary/60" aria-live="polite">
                Showing {pageStart + 1}–
                {Math.min(pageStart + ORDERS_PER_PAGE, ordersPage.total)} of{" "}
                {ordersPage.total} orders
              </p>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setCurrentPage(safeCurrentPage - 1);
                    void fetchOrders(safeCurrentPage - 1, selectedStatus);
                  }}
                  disabled={safeCurrentPage === 1}
                  className="min-h-10 rounded-xl border border-primary/20 bg-white px-4 py-2 text-xs font-medium text-primary transition-colors hover:border-primary/40 hover:bg-[#ffcf4a]/25 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/35 disabled:cursor-not-allowed disabled:opacity-45 disabled:hover:bg-white"
                >
                  Previous
                </button>
                <span className="min-w-24 rounded-xl bg-[#72cfc1]/25 px-3 py-2 text-center text-xs font-medium text-primary">
                  Page {safeCurrentPage} of {pageCount}
                </span>
                <button
                  type="button"
                  onClick={() => {
                    setCurrentPage(safeCurrentPage + 1);
                    void fetchOrders(safeCurrentPage + 1, selectedStatus);
                  }}
                  disabled={safeCurrentPage === pageCount}
                  className="min-h-10 rounded-xl border border-primary/20 bg-white px-4 py-2 text-xs font-medium text-primary transition-colors hover:border-primary/40 hover:bg-[#ffcf4a]/25 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/35 disabled:cursor-not-allowed disabled:opacity-45 disabled:hover:bg-white"
                >
                  Next
                </button>
              </div>
            </nav>
          )}
        </>
      </OrderPanel>
    );
  }

  return (
    <main className="min-w-0 space-y-6 py-2 lg:py-1">
      <TopBar
        title="Washes"
        eyebrow="ADMIN / Washes"
        description="Review customer pickups and move each wash through care."
        showScheduleButton={false}
      />
      <OrderStatusOverview
        orders={orders}
        ordersStatus={status}
        summaryCounts={{
          awaitingPickup: statusCounts.get("Awaiting pickup") || 0,
          inProgress:
            (statusCounts.get("Picked up") || 0) +
            (statusCounts.get("Scheduled") || 0) +
            (statusCounts.get("In Progress") || 0),
          ready: statusCounts.get("Ready") || 0,
        }}
      />

      {(status === "loading" || totalOrders > 0) && (
        <section
          aria-labelledby="admin-wash-filters-title"
          className="my-6 rounded-[1.75rem] border-2 border-primary bg-cream p-4 shadow-[5px_5px_0_rgba(23,63,59,0.12)] sm:p-5"
          aria-busy={status === "loading"}
        >
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="font-detail text-[10px] uppercase tracking-[0.18em] text-primary/55">
                Order queue
              </p>
              <h2
                id="admin-wash-filters-title"
                className="mt-1 font-subtitle text-2xl font-black leading-none text-primary"
              >
                Filter washes
              </h2>
            </div>
            <p
              className="rounded-full border border-primary/15 bg-[#72cfc1]/40 px-3 py-1.5 text-xs font-medium text-primary"
              aria-live="polite"
            >
              {status === "loading"
                ? "— of — washes"
                : `${filteredTotal} of ${totalOrders} washes`}
            </p>
          </div>

          <fieldset
            aria-label="Filter washes by status"
            className="mt-4 flex min-w-0 flex-wrap gap-2"
          >
            {statuses.map((statusOption) => {
              let statusCount = "—";

              if (status !== "loading") {
                if (statusOption === "All") {
                  statusCount = totalOrders;
                } else {
                  statusCount = statusCounts.get(statusOption) ?? 0;
                }
              }

              return (
                <button
                  key={statusOption}
                  type="button"
                  onClick={() => {
                    setSelectedStatus(statusOption);
                    setCurrentPage(1);
                    void fetchOrders(1, statusOption);
                  }}
                  disabled={status === "loading"}
                  aria-pressed={selectedStatus === statusOption}
                  className={`inline-flex min-h-10 items-center gap-2 rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/35 ${
                    selectedStatus === statusOption
                      ? "border-primary bg-[#173f3b] text-cream shadow-[2px_2px_0_rgba(23,63,59,0.2)]"
                      : "border-primary/20 bg-white text-primary/75 hover:border-primary/40 hover:bg-[#ffcf4a]/35 hover:text-primary"
                  }`}
                >
                  {statusOption}
                  <span
                    className={`min-w-5 rounded-full px-1.5 py-0.5 text-center text-[10px] ${
                      selectedStatus === statusOption
                        ? "bg-cream/20 text-cream"
                        : "bg-[#72cfc1]/30 text-primary"
                    }`}
                  >
                    {statusCount}
                  </span>
                </button>
              );
            })}
          </fieldset>
        </section>
      )}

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
    <section className="overflow-hidden rounded-[1.75rem] border-2 border-primary bg-white shadow-[5px_5px_0_rgba(23,63,59,0.14)]">
      <header className="border-b-2 border-primary/15 bg-[#72cfc1]/30 px-5 py-5 sm:px-6">
        <div className="flex flex-wrap items-center gap-2">
          <p className="font-detail text-[10px] uppercase tracking-[0.16em] text-primary/50">
            All
          </p>
          {count !== undefined && (
            <span className="rounded-full bg-[#ffcf4a]/55 px-2.5 py-1 text-[10px] font-medium text-primary">
              {count} {count === 1 ? "wash" : "washes"}
            </span>
          )}
        </div>
        <h2 className="mt-1 font-subtitle text-2xl font-black leading-none text-primary sm:text-3xl">
          Wash queue
        </h2>
        {/* <p className="mt-2 text-xs text-primary/55 sm:text-sm">
          Review each wash and update its price, schedule, or status.
        </p> */}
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
    "awaiting pickup": "bg-[#f1edff] text-[#51418b]",
    "picked up": "bg-[#ffcf4a]/55 text-primary",
    scheduled: "bg-[#dbeafe] text-[#1e40af]",
    "in progress": "bg-[#ffcf4a]/65 text-primary",
    ready: "bg-[#72cfc1]/55 text-[#173f3b]",
    delivered: "bg-primary text-cream",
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
  if (normalized === "picked_up" || normalized === "picked up") {
    return "Picked up";
  }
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