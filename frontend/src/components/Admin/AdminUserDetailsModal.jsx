import { useCallback, useEffect, useRef, useState } from "react";
import {
  LuArrowRight,
  LuMail,
  LuMapPin,
  LuMessageCircle,
  LuPhone,
  LuUserRound,
  LuWashingMachine,
} from "react-icons/lu";
import { formatAmount } from "../../utils/formatAmount";
import AdminOrderModal from "./AdminOrderModal";
import {
  lockModalScroll,
  unlockModalScroll,
} from "../../utils/modalScrollLock";
import ModalCloseButton from "../ModalCloseButton";
import { getAdminUserOrders } from "../../services/adminOrders";
import { useDataSync } from "../../hooks/useDataSync";

const ORDERS_PER_PAGE = 10;

function AdminUserDetailsModal({
  user,
  onOrderUpdated,
  onClose,
}) {
  const [ordersPage, setOrdersPage] = useState({
    items: [],
    total: 0,
    page: 1,
    pages: 1,
  });
  const [ordersError, setOrdersError] = useState("");
  const [hasLoadedOrders, setHasLoadedOrders] = useState(false);
  const [currentOrderPage, setCurrentOrderPage] = useState(1);
  const [selectedWashId, setSelectedWashId] = useState(null);
  const requestId = useRef(0);
  const name =
    [user.first_name, user.last_name].filter(Boolean).join(" ") ||
    "Unnamed user";
  const whatsappNumber = getWhatsAppNumber(user.phone_number);
  const orders = ordersPage.items;
  const totalOrders = ordersPage.total;
  const pageCount = ordersPage.pages || 1;
  const safeCurrentPage = ordersPage.page || 1;
  const pageStart = (safeCurrentPage - 1) * ORDERS_PER_PAGE;
  const pageOrders = orders;
  const selectedWash = orders.find((order) => order.id === selectedWashId);

  const loadOrders = useCallback(async (page) => {
    const activeRequestId = ++requestId.current;

    try {
      const data = await getAdminUserOrders(user.id, {
        page,
        perPage: ORDERS_PER_PAGE,
      });
      if (activeRequestId !== requestId.current) return;
      setOrdersPage(data);
      setHasLoadedOrders(true);
      setCurrentOrderPage(data.page);
      setOrdersError("");
    } catch (loadError) {
      if (activeRequestId === requestId.current) {
        setOrdersError(loadError.message);
      }
    }
  }, [user.id]);

  const refreshOrders = useCallback(
    () => loadOrders(currentOrderPage),
    [currentOrderPage, loadOrders],
  );
  useDataSync(refreshOrders, { changeKeys: ["orders"] });

  useEffect(() => {
    const activeRequestId = ++requestId.current;
    getAdminUserOrders(user.id, {
      page: currentOrderPage,
      perPage: ORDERS_PER_PAGE,
    })
      .then((data) => {
        if (activeRequestId !== requestId.current) return;
        setOrdersPage(data);
        setHasLoadedOrders(true);
        setCurrentOrderPage(data.page);
        setOrdersError("");
      })
      .catch((loadError) => {
        if (activeRequestId === requestId.current) {
          setOrdersError(loadError.message);
        }
      })
    return () => {
      requestId.current += 1;
    };
  }, [currentOrderPage, user.id]);

  let orderHistoryContent;
  if (ordersError) {
    orderHistoryContent = (
      <p
        className="m-4 rounded-xl border-2 border-[#ff7a68]/35 bg-[#ff7a68]/10 px-4 py-3 text-sm leading-5 text-primary"
        role="alert"
      >
        Could not load this user’s orders: {ordersError}
      </p>
    );
  } else if (!hasLoadedOrders) {
    orderHistoryContent = (
      <section
        aria-label="User order history"
        aria-busy="true"
        className="space-y-3 p-3 sm:p-4"
      >
        {Array.from({ length: 2 }, (_, index) => (
          <div
            key={index}
            aria-hidden="true"
            className="animate-pulse rounded-xl border-2 border-primary/10 bg-[#fffdf7] p-4"
          >
            <div className="h-4 w-2/5 rounded bg-primary/10" />
            <div className="mt-3 h-3 w-1/4 rounded bg-primary/10" />
            <div className="mt-5 h-3 w-full rounded bg-primary/10" />
          </div>
        ))}
      </section>
    );
  } else if (totalOrders === 0) {
    orderHistoryContent = (
      <div className="px-4 py-8 text-center">
        <LuWashingMachine
          className="mx-auto text-primary/45"
          size={24}
          aria-hidden="true"
        />
        <p className="mt-2 text-sm font-medium text-primary">
          No orders yet
        </p>
      </div>
    );
  } else {
    orderHistoryContent = (
      <>
        <div className="space-y-3 p-3 sm:p-4">
          {pageOrders.map((order) => (
            <article
              key={order.id}
              className="rounded-xl border-2 border-primary/10 bg-[#fffdf7] p-4"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="text-sm font-semibold text-primary">
                  {formatWashId(order.wash_id)}
                </p>
                <StatusBadge status={formatStatus(order.status)} />
              </div>
              <dl className="mt-3 grid gap-x-4 gap-y-3 border-t border-primary/10 pt-3 sm:grid-cols-2">
                <OrderDetail label="Services" value={getServices(order)} />
                <OrderDetail
                  label="Total"
                  value={formatAmount(order.total_amount)}
                />
                <OrderDetail
                  label="Payment"
                  value={order.is_paid ? "Paid" : "Unpaid"}
                />
                <OrderDetail
                  label="Order date"
                  value={formatDateTime(order.created_at)}
                />
                <OrderDetail
                  label="Ready by"
                  value={formatDate(order.estimated_ready_on)}
                />
                <OrderDetail
                  label="Pickup address"
                  value={order.pickup_address}
                />
                <OrderDetail label="Phone" value={order.phone_number} />
                {order.extra_message && (
                  <div className="sm:col-span-2">
                    <OrderDetail
                      label="Customer note"
                      value={order.extra_message}
                    />
                  </div>
                )}
              </dl>
              {order.is_paid && (
                <section className="mt-4 rounded-xl border border-primary/10 bg-white p-3">
                  <h3 className="font-detail text-[10px] font-semibold uppercase tracking-[0.14em] text-primary/55">
                    Payment history
                  </h3>
                  {order.payment_history?.length ? (
                    <ul className="mt-2 space-y-2">
                      {order.payment_history.map((payment) => (
                        <li
                          key={payment.id}
                          className="rounded-lg bg-cream/70 px-3 py-2"
                        >
                          <p className="text-xs font-semibold text-primary">
                            {payment.method} · {formatPaymentDate(payment.paid_at)}
                          </p>
                          {payment.reference && (
                            <p className="mt-1 break-all text-[11px] text-primary/65">
                              Reference: {payment.reference}
                            </p>
                          )}
                          {payment.marked_by && (
                            <p className="mt-1 text-[11px] text-primary/65">
                              Recorded by: {payment.marked_by}
                            </p>
                          )}
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p className="mt-1 text-xs text-primary/65">
                      This payment predates payment history tracking.
                    </p>
                  )}
                </section>
              )}
              <button
                type="button"
                onClick={() => setSelectedWashId(order.id)}
                aria-label={`View details for ${formatWashId(order.wash_id)}`}
                className="mt-4 inline-flex min-h-10 items-center justify-center gap-2 rounded-full border-2 border-primary bg-[#ffcf4a] px-4 py-2 text-xs font-semibold text-primary shadow-[2px_2px_0_#173f3b] transition-transform hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/35"
              >
                Details
                <LuArrowRight size={14} aria-hidden="true" />
              </button>
            </article>
          ))}
        </div>
        {pageCount > 1 && (
          <nav
            aria-label="User order history pages"
            className="flex flex-wrap items-center justify-between gap-3 border-t border-primary/10 bg-cream px-4 py-4 sm:px-5"
          >
            <p className="text-xs text-primary/60" aria-live="polite">
              Showing {pageStart + 1}–
              {Math.min(pageStart + ORDERS_PER_PAGE, totalOrders)} of{" "}
              {totalOrders} orders
            </p>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  setCurrentOrderPage(safeCurrentPage - 1);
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
                  setCurrentOrderPage(safeCurrentPage + 1);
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
    );
  }

  useEffect(() => {
    lockModalScroll();
    return unlockModalScroll;
  }, []);

  function handleWashUpdated(updatedOrder) {
    setOrdersPage((current) => ({
      ...current,
      items: current.items.map((order) =>
        order.id === updatedOrder.id ? { ...order, ...updatedOrder } : order,
      ),
    }));
    onOrderUpdated(updatedOrder);
    void loadOrders(currentOrderPage);
  }

  return (
    <>
    <dialog
      open
      aria-modal="true"
      aria-labelledby="admin-user-details-title"
      className="fixed inset-0 z-50 m-0 flex h-full w-full max-h-none max-w-none items-center justify-center border-0 bg-primary/70 p-3 sm:p-5"
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onKeyDown={(event) => {
        if (event.key === "Escape") {
          if (selectedWash) {
            setSelectedWashId(null);
          } else {
            onClose();
          }
        }
      }}
    >
      <button
        type="button"
        aria-label="Close user details"
        className="absolute inset-0 size-full cursor-default"
        onClick={onClose}
      />
      <section className="relative z-10 flex max-h-[88dvh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl border-2 border-primary bg-cream text-primary shadow-[8px_8px_0_rgba(23,63,59,0.2)] sm:max-h-[92vh] sm:rounded-3xl">
        <header className="flex shrink-0 items-center justify-between gap-4 border-b-2 border-primary/10 bg-cream/95 px-4 py-4 sm:px-7 sm:py-5">
          <div className="flex min-w-0 items-center gap-3">
            <span className="flex size-11 shrink-0 items-center justify-center rounded-xl border-2 border-primary bg-[#ffcf4a] text-primary shadow-[2px_2px_0_#173f3b]">
              <LuUserRound size={19} aria-hidden="true" />
            </span>
            <div className="min-w-0">
              <p className="font-detail text-[10px] uppercase tracking-[0.16em] text-primary/50">
                Customer details
              </p>
              <h2
                id="admin-user-details-title"
                className="mt-1 truncate font-display text-2xl leading-none sm:text-3xl"
              >
                {name}
              </h2>
            </div>
          </div>
          <ModalCloseButton onClick={onClose} autoFocus />
        </header>

        <div className="min-h-0 flex-1 space-y-5 overflow-y-auto px-4 py-5 sm:space-y-6 sm:px-7 sm:py-6">
          <section className="rounded-2xl border-2 border-primary/15 bg-white p-4 shadow-[3px_3px_0_rgba(23,63,59,0.08)] sm:p-5">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div className="min-w-0">
                <p className="font-detail text-[10px] uppercase tracking-[0.16em] text-primary/50">
                  Contact
                </p>
                <p className="mt-1 break-all text-sm font-medium text-primary">
                  {user.email || "No email address"}
                </p>
              </div>
              <span className="rounded-full bg-[#72cfc1]/25 px-3 py-1 text-[11px] font-medium capitalize text-primary">
                {user.role || "Customer"}
              </span>
            </div>

            <dl className="mt-4 grid gap-3 border-t border-primary/10 pt-4 sm:grid-cols-2">
              <UserDetail
                icon={LuPhone}
                label="Phone"
                value={user.phone_number || "No phone number"}
              />
              <UserDetail
                icon={LuMapPin}
                label="Address"
                value={user.address || "No address saved"}
              />
            </dl>

            <div className="mt-4 flex flex-wrap gap-2 border-t border-primary/10 pt-4">
              {user.email && (
                <a
                  href={`mailto:${user.email}`}
                  className="inline-flex min-h-10 items-center justify-center gap-2 rounded-full border-2 border-primary bg-[#ffcf4a] px-4 py-2 text-xs font-semibold text-primary shadow-[2px_2px_0_#173f3b] transition-transform hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/35"
                >
                  <LuMail size={15} aria-hidden="true" />
                  Email
                </a>
              )}
              {whatsappNumber && (
                <a
                  href={`https://wa.me/${whatsappNumber}`}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-10 items-center justify-center gap-2 rounded-full border-2 border-primary bg-[#72cfc1]/45 px-4 py-2 text-xs font-semibold text-primary shadow-[2px_2px_0_#173f3b] transition-transform hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/35"
                >
                  <LuMessageCircle size={15} aria-hidden="true" />
                  WhatsApp
                </a>
              )}
            </div>
          </section>

          <section className="overflow-hidden rounded-2xl border-2 border-primary/15 bg-white shadow-[3px_3px_0_rgba(23,63,59,0.08)]">
            <header className="flex flex-wrap items-center justify-between gap-3 border-b border-primary/10 bg-[#72cfc1]/20 px-4 py-4 sm:px-5">
              <div>
                {/* <p className="font-detail text-[10px] uppercase tracking-[0.16em] text-primary/50">
                  Order history
                </p> */}
                <h3 className="mt-1 font-subtitle text-xl font-black text-primary">
                  All washes
                </h3>
              </div>
              {!ordersError && (
                <span className="rounded-full bg-[#ffcf4a]/55 px-3 py-1.5 text-xs font-semibold text-primary">
                  Total orders: {hasLoadedOrders ? totalOrders : "—"}
                </span>
              )}
            </header>

            {orderHistoryContent}
          </section>
        </div>
      </section>
    </dialog>
    {selectedWash && (
      <AdminOrderModal
        order={selectedWash}
        onClose={() => setSelectedWashId(null)}
        onOrderUpdated={handleWashUpdated}
      />
    )}
    </>
  );
}

function UserDetail({ icon: Icon, label, value }) {
  return (
    <div className="flex min-w-0 items-start gap-2.5 rounded-xl border border-primary/10 bg-cream/60 p-3">
      <Icon
        size={16}
        aria-hidden="true"
        className="mt-0.5 shrink-0 text-primary/55"
      />
      <div className="min-w-0">
        <dt className="font-detail text-[10px] uppercase tracking-[0.14em] text-primary/50">
          {label}
        </dt>
        <dd className="mt-1 wrap-break-words text-sm leading-5 text-primary">
          {value}
        </dd>
      </div>
    </div>
  );
}

function OrderDetail({ label, value }) {
  return (
    <div className="min-w-0">
      <dt className="font-detail text-[9px] uppercase tracking-[0.12em] text-primary/50">
        {label}
      </dt>
      <dd className="mt-1 wrap-break-words text-xs leading-5 text-primary/80">
        {value || "—"}
      </dd>
    </div>
  );
}

function StatusBadge({ status }) {
  const badgeStyles = {
    "awaiting pickup": "bg-[#f1edff] text-[#51418b]",
    "picked up": "bg-[#ffcf4a]/55 text-primary",
    scheduled: "bg-[#dbeafe] text-[#1e40af]",
    "in progress": "bg-[#ffcf4a]/65 text-primary",
    ready: "bg-[#72cfc1]/55 text-[#173f3b]",
    delivered: "bg-[#72cfc1]/35 text-[#173f3b]",
    cancelled: "bg-[#ff7a68]/25 text-[#7b3026]",
  };
  const normalizedStatus = status.toLowerCase();

  return (
    <span
      className={`inline-flex shrink-0 rounded-full px-2.5 py-1 text-[11px] font-medium ${
        badgeStyles[normalizedStatus] || "bg-stone-100 text-stone-700"
      }`}
    >
      {status}
    </span>
  );
}

function getServices(order) {
  return Array.isArray(order.services) && order.services.length
    ? order.services.join(", ")
    : "Service not specified";
}

function formatWashId(value) {
  if (value == null) return "—";
  const washId = String(value);

  if (/^\d+$/.test(washId)) {
    return `#WV-${washId.padStart(4, "0")}`;
  }
  return `#WV-${washId.replaceAll("-", "").slice(-8).toUpperCase()}`;
}

function formatStatus(status) {
  const normalized = status?.trim().toLowerCase() || "";
  if (normalized === "picked_up" || normalized === "picked up") {
    return "Picked up";
  }
  if (normalized === "awaiting pickup") return "Awaiting pickup";
  return (
    normalized.replace(/\b\w/g, (letter) => letter.toUpperCase()) || "Unknown"
  );
}

function formatDate(value) {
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

function formatDateTime(value) {
  if (!value) return "Unavailable";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "Unavailable";

  return new Intl.DateTimeFormat("en-NG", {
    day: "numeric",
    month: "short",
    year: "numeric",
  }).format(date);
}

function formatPaymentDate(value) {
  if (!value) return "Date unavailable";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "Date unavailable";

  return new Intl.DateTimeFormat("en-NG", {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(date);
}

function getWhatsAppNumber(value) {
  const digits = value?.replace(/\D/g, "") || "";
  if (!digits) return "";
  if (digits.startsWith("234")) return digits;
  if (digits.startsWith("0")) return `234${digits.slice(1)}`;
  return digits;
}

export default AdminUserDetailsModal;
