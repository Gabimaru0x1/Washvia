import { useEffect, useState } from "react";
import { Link, useOutletContext } from "react-router-dom";
import {
  LuCalendarDays,
  LuCircleCheck,
  LuArrowRight,
  LuMapPin,
  LuSparkles,
  LuTruck,
  LuWashingMachine,
} from "react-icons/lu";
import { cancelOrder } from "../../services/orders";
import ModalCloseButton from "../ModalCloseButton";
import {
  lockModalScroll,
  unlockModalScroll,
} from "../../utils/modalScrollLock";
import { formatAmount } from "../../utils/formatAmount";

const ORDERS_PER_PAGE = 10;

const RecentOrders = ({
  orders = [],
  ordersStatus = "ready",
  ordersError = "",
  limit = 5,
  title = "Recent washes",
  eyebrow = "Recent",
  showViewAll = true,
  emptyTitle = "No washes just yet",
  emptyDescription =
    "Your washes will appear here after your first request.",
}) => {
  const { onEditOrder, onOrderUpdated, onShowSuccessMessage } =
    useOutletContext();
  const isHistoryView = limit === null;
  const visibleOrders = limit ? orders.slice(0, limit) : orders;
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const pageCount = Math.ceil(visibleOrders.length / ORDERS_PER_PAGE);
  const safeCurrentPage = Math.min(currentPage, Math.max(pageCount, 1));
  const pageStart = (safeCurrentPage - 1) * ORDERS_PER_PAGE;
  const pageOrders = visibleOrders.slice(
    pageStart,
    pageStart + ORDERS_PER_PAGE,
  );

  let ordersContent;

  if (ordersStatus === "error") {
    ordersContent = (
      <div
        className="m-4 rounded-2xl border-2 border-[#ff7a68]/40 bg-[#ff7a68]/10 px-4 py-3 sm:m-6"
        role="alert"
      >
        <p className="text-sm font-semibold text-primary">
          Could not load your washes
        </p>
        <p className="mt-1 text-sm text-primary/75">
          {ordersError || "Try refreshing this page."}
        </p>
      </div>
    );
  } else if (ordersStatus === "loading") {
    ordersContent = (
      <section
        aria-label={title}
        aria-busy="true"
        className="space-y-3 border-t border-primary/10 bg-white p-4 sm:p-5"
      >
        {Array.from({ length: 3 }, (_, index) => (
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
    );
  } else if (pageOrders.length === 0) {
    ordersContent = (
      <div className="border-t border-primary/10 bg-cream px-5 py-12 text-center sm:px-6">
        <span className="mx-auto flex size-14 items-center justify-center rounded-2xl border-2 border-primary/15 bg-[#72cfc1]/35 text-primary">
          <LuWashingMachine size={22} aria-hidden="true" />
        </span>
        <p className="mt-4 font-display text-2xl text-primary sm:text-3xl">
          {emptyTitle}
        </p>
        <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-primary/65">
          {emptyDescription}
        </p>
      </div>
    );
  } else {
    ordersContent = (
      <>
        {isHistoryView ? (
          <div className="space-y-3 p-4 sm:p-5">
            <div
              aria-hidden="true"
              className="hidden grid-cols-[minmax(0,1.4fr)_minmax(8rem,.8fr)_minmax(7rem,.6fr)_minmax(7rem,.6fr)_minmax(8rem,.75fr)_6rem] gap-4 px-4 pb-1 text-[10px] font-medium uppercase tracking-[0.12em] text-primary/45 md:grid"
            >
              <span>Wash</span>
              <span>Ready date</span>
              <span>Total</span>
              <span>Payment</span>
              <span>Status</span>
            </div>
            {pageOrders.map((order) => (
              <WashHistoryRow
                key={order.id}
                order={order}
                onViewDetails={() => setSelectedOrder(order)}
              />
            ))}
          </div>
        ) : (
          <div className="space-y-3 p-4 sm:p-5">
            {pageOrders.map((order) => (
              <WashHistoryRow
                key={order.id}
                order={order}
                onViewDetails={() => setSelectedOrder(order)}
              />
            ))}
          </div>
        )}
        {pageCount > 1 && (
          <nav
            aria-label="Order pages"
            className="flex flex-wrap items-center justify-between gap-3 border-t border-primary/10 bg-cream px-4 py-4 sm:px-6"
          >
            <p className="text-xs text-primary/60" aria-live="polite">
              Showing {pageStart + 1}–
              {Math.min(pageStart + ORDERS_PER_PAGE, visibleOrders.length)} of{" "}
              {visibleOrders.length} orders
            </p>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setCurrentPage(safeCurrentPage - 1)}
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
                onClick={() => setCurrentPage(safeCurrentPage + 1)}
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

  return (
    <section className="col-span-12 overflow-hidden rounded-[1.75rem] border-2 border-primary bg-white shadow-[5px_5px_0_rgba(23,63,59,0.14)]">
      <header className="flex justify-between gap-4 border-b-2 border-primary/15 bg-[#72cfc1]/30 px-5 py-5 sm:items-center sm:px-6">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            {eyebrow && (
              <p className="font-detail text-[10px] uppercase tracking-[0.16em] text-primary/60">
                {eyebrow}
              </p>
            )}
            {ordersStatus === "ready" && (
              <span className="rounded-full bg-[#ffcf4a]/55 px-2.5 py-1 text-[10px] font-medium text-primary">
                {visibleOrders.length}{" "}
                {/* {isHistoryView ? "washes" : "recent"} */}
              </span>
            )}
          </div>
          <h3 className="mt-1 font-subtitle text-2xl font-black leading-none text-primary sm:text-3xl">
            {title}
          </h3>
          {/* <p className="mt-2 text-xs text-primary/55 sm:text-sm">
            {isHistoryView
              ? "Browse each wash from pickup through delivery."
              : "Track your latest wash; pickup & delivery are arranged for you."}
          </p> */}
        </div>
        {showViewAll && (
          <Link
            to="/dashboard/washes"
            className="inline-flex min-h-11 shrink-0 items-center justify-center gap-2 self-start rounded-full border-2 border-primary bg-[#ff7a68] px-4 py-2 text-xs font-semibold text-primary shadow-[2px_2px_0_#173f3b] transition-transform hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/35 focus-visible:ring-offset-2 focus-visible:ring-offset-white sm:self-auto"
          >
            View All
            <LuArrowRight size={14} aria-hidden="true" />
          </Link>
        )}
      </header>

      {ordersContent}
      {selectedOrder && (
        <OrderDetails
          order={selectedOrder}
          onClose={() => setSelectedOrder(null)}
          onEdit={() => {
            setSelectedOrder(null);
            onEditOrder(selectedOrder);
          }}
          onOrderUpdated={(order) => {
            setSelectedOrder(order);
            onOrderUpdated(order);
          }}
          onShowSuccessMessage={onShowSuccessMessage}
        />
      )}
    </section>
  );
};

export default RecentOrders;

const statusStyles = {
  "awaiting pickup": {
    badge: "bg-[#f1edff] text-[#51418b]",
  },
  "picked up": {
    badge: "bg-[#ffcf4a]/55 text-primary",
  },
  scheduled: {
    badge: "bg-[#dbeafe] text-[#1e40af]",
  },
  "in progress": {
    badge: "bg-[#ffcf4a]/65 text-primary",
  },
  ready: {
    badge: "bg-[#72cfc1]/55 text-[#173f3b]",
  },
  delivered: {
    badge: "bg-primary text-cream",
  },
  cancelled: {
    badge: "bg-[#ff7a68]/25 text-[#7b3026]",
  },
};

function getStatusStyles(status) {
  return (
    statusStyles[status.trim().toLowerCase()] ?? {
      badge: "bg-stone-100 text-stone-700",
    }
  );
}

function StatusBadge({ status }) {
  return (
    <span
      className={`${getStatusStyles(status).badge} inline-flex shrink-0 rounded-full px-2.5 py-1 text-[11px] font-medium`}
    >
      {status}
    </span>
  );
}

function PaymentBadge({ isPaid }) {
  return (
    <span
      className={`inline-flex w-fit rounded-full px-2.5 py-1 text-[11px] font-medium ${
        isPaid
          ? "bg-[#72cfc1]/35 text-[#173f3b]"
          : "bg-[#ffcf4a]/45 text-primary"
      }`}
    >
      {isPaid ? "Paid" : "Unpaid"}
    </span>
  );
}

function WashHistoryRow({ order, onViewDetails }) {
  const status = formatStatus(order.status);
  const serviceLabel = getServiceSummary(order);
  const washIdLabel = formatWashId(order.wash_id);

  return (
    <article className="grid gap-3 rounded-2xl border-2 border-primary/10 bg-[#fffdf7] p-4 transition-colors hover:border-primary/35 hover:bg-[#72cfc1]/10 md:grid-cols-[minmax(0,1.4fr)_minmax(8rem,.8fr)_minmax(7rem,.6fr)_minmax(7rem,.6fr)_minmax(8rem,.75fr)_6rem] md:items-center md:gap-4">
      <div className="flex min-w-0 items-center justify-between gap-3">
        <div className="min-w-0">
          <h4 className="wrap-break-word text-sm font-semibold capitalize text-primary">
            {serviceLabel}
          </h4>
          <p className="mt-1 font-detail text-[11px] text-primary/50">
            {washIdLabel}
          </p>
        </div>
        <span className="md:hidden">
          <StatusBadge status={status} />
        </span>
      </div>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:contents">
        <div className="min-w-0">
          <p className="text-[10px] uppercase tracking-widest text-primary/45 md:sr-only">
            Ready by
          </p>
          <p className="mt-1 truncate text-xs font-medium text-primary md:mt-0">
            {formatReadyDate(order.estimated_ready_on)}
          </p>
        </div>
        <div className="min-w-0">
          <p className="text-[10px] uppercase tracking-widest text-primary/45 md:sr-only">
            Total
          </p>
          <p className="mt-1 truncate text-xs font-medium text-primary md:mt-0">
            {formatAmount(order.total_amount)}
          </p>
        </div>
        <div className="min-w-0">
          <p className="text-[10px] uppercase tracking-widest text-primary/45 md:sr-only">
            Payment
          </p>
          <div className="mt-1 md:mt-0">
            <PaymentBadge isPaid={order.is_paid} />
          </div>
        </div>
      </div>

      <div className="hidden md:block">
        <StatusBadge status={status} />
      </div>
      <button
        type="button"
        onClick={onViewDetails}
        aria-label={`View details for ${serviceLabel} ${washIdLabel}`}
        className="inline-flex min-h-10 w-full items-center justify-center gap-2 whitespace-nowrap rounded-full border-2 border-primary bg-[#ffcf4a] px-2 text-xs font-semibold text-primary shadow-[2px_2px_0_#173f3b] transition-transform hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/35"
      >
        Details
        <LuArrowRight size={14} aria-hidden="true" />
      </button>
    </article>
  );
}

function OrderDetails({
  order,
  onClose,
  onEdit,
  onOrderUpdated,
  onShowSuccessMessage,
}) {
  const services = getServices(order);
  const washId = formatWashId(order.wash_id);
  const status = order.status?.trim().toLowerCase();
  const canEditOrCancel = status === "awaiting pickup";
  const [isCancelling, setIsCancelling] = useState(false);
  const [cancelError, setCancelError] = useState("");
  const [isCancelConfirmationOpen, setIsCancelConfirmationOpen] =
    useState(false);

  useEffect(() => {
    lockModalScroll();
    return unlockModalScroll;
  }, []);

  async function confirmCancel() {
    if (isCancelling) return;

    setIsCancelling(true);
    setCancelError("");
    try {
      const updatedOrder = await cancelOrder(order.id);
      onOrderUpdated(updatedOrder);
      setIsCancelConfirmationOpen(false);
      onShowSuccessMessage("Pickup request cancelled.");
    } catch (error) {
      console.error("Pickup cancellation failed:", error);
      setCancelError(error.message);
    } finally {
      setIsCancelling(false);
    }
  }

  return (
    <dialog
      open
      aria-modal="true"
      aria-labelledby="order-details-title"
      className="fixed inset-0 z-50 m-0 flex h-full w-full max-h-none max-w-none items-center justify-center border-0 bg-primary/70 p-3 backdrop-blur-md sm:p-5"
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
      <section className="relative z-10 flex max-h-[88dvh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl border-2 border-primary bg-cream text-primary shadow-[8px_8px_0_rgba(23,63,59,0.2)] sm:max-h-[92vh] sm:rounded-3xl">
        <header className="flex shrink-0 items-center justify-between gap-4 border-b-2 border-primary/10 bg-cream/95 px-4 py-4 sm:px-7 sm:py-5">
          <div className="flex min-w-0 items-center gap-3">
            <span className="flex size-11 shrink-0 items-center justify-center rounded-xl border-2 border-primary bg-[#ffcf4a] text-primary shadow-[2px_2px_0_#173f3b]">
              <LuWashingMachine size={19} aria-hidden="true" />
            </span>
            <div className="min-w-0">
              {/* <p className="font-detail text-[10px] uppercase tracking-[0.16em] text-primary/55">
                Order overview
              </p> */}
              <div className="mt-1 flex flex-wrap items-center gap-2">
                <h2
                  id="order-details-title"
                  className="font-display text-2xl leading-none sm:text-3xl"
                >
                  Wash details
                </h2>
                <span className="rounded-full border border-primary/15 bg-[#ffcf4a]/45 px-2.5 py-1 font-detail text-[11px] text-primary">
                  {washId}
                </span>
                <StatusBadge status={formatStatus(order.status)} />
              </div>
            </div>
          </div>
          <ModalCloseButton onClick={onClose} autoFocus />
        </header>

        <div className="min-h-0 flex-1 space-y-5 overflow-y-auto px-5 py-5 sm:space-y-6 sm:px-7 sm:py-6">
          <OrderTimeline order={order} />

          <section className="rounded-2xl border-2 border-primary/10 bg-white p-4 shadow-[3px_3px_0_rgba(23,63,59,0.08)] sm:p-5">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <h3 className="font-display text-xl leading-none text-primary">
                Wash summary
              </h3>
              <span className="rounded-full bg-[#ffcf4a]/45 px-3 py-1.5 text-xs font-semibold text-primary">
                {services.length} {services.length === 1 ? "service" : "services"}
              </span>
            </div>
            <div className="mt-2 flex flex-wrap gap-2">
              {(services.length ? services : ["Service not specified"]).map(
                (service) => (
                  <span
                    key={service}
                    className="rounded-xl border-2 border-primary/10 bg-[#f0f8f6] px-3 py-2 text-sm font-medium capitalize text-primary"
                  >
                    {service}
                  </span>
                ),
              )}
            </div>
            <dl className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              <OrderDetail
                label="Ready date"
                value={formatReadyDate(order.estimated_ready_on)}
              />
              <OrderDetail
                label="Total"
                value={formatAmount(order.total_amount)}
              />
              <OrderDetail
                label="Payment"
                value={order.is_paid ? "Paid" : "Unpaid"}
              />
              <OrderDetail
                label="Requested date"
                value={formatDateTime(order.created_at)}
              />
              {order.payment_history?.map((payment) => (
                <OrderDetail
                  key={payment.id}
                  label={`Payment via ${payment.method}`}
                  value={`${formatDateTime(payment.paid_at)}${
                    payment.reference
                      ? ` · Reference: ${payment.reference}`
                      : ""
                  }`}
                />
              ))}
            </dl>
          </section>

          <section
            aria-labelledby="pickup-details-title"
            className="rounded-2xl border-2 border-primary/10 bg-white p-4 shadow-[3px_3px_0_rgba(23,63,59,0.08)] sm:p-5"
          >
            <div className="mb-4 flex items-center gap-3">
              <span className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-[#72cfc1]/40 text-primary">
                <LuMapPin size={17} aria-hidden="true" />
              </span>
              <h3
                id="pickup-details-title"
                className="font-display text-xl leading-none text-primary"
              >
                Pickup details
              </h3>
            </div>
            <dl className="grid gap-3 sm:grid-cols-2">
              {order.requested_ready_on && (
                <OrderDetail
                  label="Requested ready date"
                  value={formatReadyDate(order.requested_ready_on)}
                />
              )}
              <OrderDetail
                label="Phone number"
                value={order.phone_number || "—"}
              />
              <div className="sm:col-span-2">
                <OrderDetail
                  label="Pickup address"
                  value={order.pickup_address || "—"}
                />
              </div>
              {order.extra_message && (
                <div className="sm:col-span-2">
                  <OrderDetail
                    label="Extra message"
                    value={order.extra_message}
                  />
                </div>
              )}
            </dl>
          </section>
        </div>
        {canEditOrCancel && (
          <footer className="flex shrink-0 flex-col gap-3 border-t-2 border-primary/10 bg-cream/95 px-4 py-4 pb-[calc(1rem+env(safe-area-inset-bottom))] sm:flex-row sm:items-center sm:justify-between sm:px-7 sm:pb-4">
            <div>
              <p className="text-sm font-medium text-primary">
                Need to make a change?
              </p>
              <p className="mt-0.5 text-xs text-primary/60">
                You can edit or cancel until pickup.
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={onEdit}
                className="min-h-11 flex-1 rounded-full border-2 border-primary bg-[#ff7a68] px-5 py-2.5 text-sm font-semibold text-primary shadow-[3px_3px_0_#173f3b] transition-transform hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/35 focus-visible:ring-offset-2 focus-visible:ring-offset-cream sm:flex-none"
              >
                Edit request
              </button>
              <button
                type="button"
                onClick={() => setIsCancelConfirmationOpen(true)}
                disabled={isCancelling}
                className="min-h-11 flex-1 rounded-full border-2 border-red-200 bg-white px-5 py-2.5 text-sm font-medium text-red-800 transition-colors hover:bg-red-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-300 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 sm:flex-none"
              >
                Cancel request
              </button>
            </div>
          </footer>
        )}
      </section>
      {isCancelConfirmationOpen && (
        <div className="fixed inset-0 z-60 flex items-center justify-center bg-primary/70 p-3 backdrop-blur-md sm:p-4">
          <button
            type="button"
            aria-label="Keep request"
            className="absolute inset-0 h-full w-full cursor-default"
            onClick={() => setIsCancelConfirmationOpen(false)}
            disabled={isCancelling}
          />
          <section
            role="alertdialog"
            aria-modal="true"
            aria-labelledby="cancel-confirmation-title"
            aria-describedby="cancel-confirmation-description"
            className="relative z-10 w-full max-w-sm rounded-2xl border-2 border-primary bg-cream p-5 text-primary shadow-[6px_6px_0_rgba(23,63,59,0.18)] sm:p-6"
          >
            <h2
              id="cancel-confirmation-title"
              className="font-display text-2xl leading-tight"
            >
              Cancel this request?
            </h2>
            <p
              id="cancel-confirmation-description"
              className="mt-2 text-sm leading-6 text-primary/65"
            >
              Are you sure you want to cancel wash {washId}? This cannot be
              undone.
            </p>
            {cancelError && (
              <p role="alert" className="mt-3 text-sm text-red-800">
                {cancelError}
              </p>
            )}
            <div className="mt-5 flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setIsCancelConfirmationOpen(false)}
                disabled={isCancelling}
                autoFocus
                className="rounded-full border-2 border-primary/20 px-4 py-2 text-xs font-medium text-primary transition-colors hover:bg-[#ffcf4a]/30 disabled:cursor-not-allowed disabled:opacity-50"
              >
                Keep request
              </button>
              <button
                type="button"
                onClick={confirmCancel}
                disabled={isCancelling}
                className="rounded-full border-2 border-red-900 bg-red-800 px-4 py-2 text-xs font-medium text-white transition-colors hover:bg-red-900 disabled:cursor-not-allowed disabled:opacity-50"
              >
                {isCancelling ? "Cancelling…" : "Yes, cancel"}
              </button>
            </div>
          </section>
        </div>
      )}
    </dialog>
  );
}

function OrderTimeline({ order }) {
  const status = order.status?.trim().toLowerCase();
  const cancelled = status === "cancelled";
  const currentStep = {
    "awaiting pickup": 0,
    picked_up: 1,
    scheduled: 2,
    "in progress": 2,
    ready: 3,
    delivered: 4,
  }[status];
  const steps = [
    { label: "Requested", Icon: LuCalendarDays, date: order.created_at },
    { label: "Picked up", Icon: LuTruck, date: order.picked_up_on },
    { label: "In care", Icon: LuWashingMachine },
    { label: "Ready", Icon: LuSparkles },
    { label: "Delivered", Icon: LuCircleCheck, date: order.delivered_on },
  ];
  // const nextStep =
  //   currentStep === undefined ? null : steps[currentStep + 1] ?? null;
  const progressValue =
    currentStep === undefined || cancelled
      ? 0
      : Math.round(((currentStep + 1) / steps.length) * 100);

  return (
    <section className="rounded-2xl border-2 border-primary/10 bg-white p-4 shadow-[3px_3px_0_rgba(23,63,59,0.08)] sm:p-5">
      <div className="flex items-center gap-3">
        <span className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-[#72cfc1]/40 text-primary">
          <LuCircleCheck size={17} aria-hidden="true" />
        </span>
        <h3 className="font-display text-xl leading-none text-primary">
          Wash progress
        </h3>
      </div>
      {cancelled && (
        <p className="mt-2 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm leading-5 text-red-800">
          This request was cancelled.
        </p>
      )}
      {/* {!cancelled && currentStep !== undefined && (
        <p className="mt-3 text-sm text-primary/65">
          {nextStep ? (
            <>
              Next up:{" "}
              <span className="font-semibold text-primary">
                {nextStep.label}
              </span>
            </>
          ) : (
            <span className="font-medium text-primary">Wash complete</span>
          )}
        </p>
      )} */}
      {!cancelled && (
        <progress
          className="mt-4 h-1.5 w-full appearance-none overflow-hidden rounded-full bg-ash/70 [&::-webkit-progress-bar]:rounded-full [&::-webkit-progress-bar]:bg-ash/70 [&::-webkit-progress-value]:rounded-full [&::-webkit-progress-value]:bg-[#72cfc1] [&::-moz-progress-bar]:rounded-full [&::-moz-progress-bar]:bg-[#72cfc1]"
          aria-label="Order progress"
          value={progressValue}
          max={100}
        />
      )}
      <ol
        aria-label="Order progress stages"
        className="mt-4 lg:hidden"
      >
        {steps.map(({ label, Icon, date }, index) => {
          const isComplete = cancelled
            ? index === 0
            : currentStep !== undefined && index < currentStep;
          const isCurrent = !cancelled && currentStep === index;
          let stepClassName = "border border-ash bg-cream text-primary/40";
          if (isComplete) {
            stepClassName = "bg-[#72cfc1] text-primary";
          }
          if (isCurrent) {
            stepClassName = "bg-primary text-cream";
          }

          return (
            <li
              key={label}
              aria-current={isCurrent ? "step" : undefined}
              className="relative flex gap-3 pb-3 last:pb-0"
            >
              <span className="relative flex w-9 shrink-0 justify-center">
                {index < steps.length - 1 && !cancelled && (
                  <span
                    aria-hidden="true"
                    className={`absolute top-9 -bottom-3 left-1/2 z-0 w-px -translate-x-1/2 ${
                      currentStep !== undefined && index < currentStep
                        ? "bg-[#72cfc1]"
                        : "bg-ash"
                    }`}
                  />
                )}
                <span
                  className={`relative z-10 isolate flex size-9 items-center justify-center rounded-full ring-4 ring-white ${
                    isCurrent
                      ? "scale-105 shadow-md shadow-primary/15"
                      : "transition-colors"
                  } ${stepClassName}`}
                >
                  <Icon size={15} strokeWidth={1.7} />
                </span>
              </span>
              <span
                className={`flex min-h-9 flex-1 flex-col justify-center ${
                  isCurrent
                    ? "rounded-xl bg-cream/70 px-3 py-2"
                    : "py-1"
                }`}
              >
                <span
                  className={`text-sm ${
                    isCurrent || isComplete
                      ? "font-medium text-primary"
                      : "text-primary/50"
                  }`}
                >
                  {label}
                  {isCurrent && (
                    <span className="ml-2 rounded-full bg-primary/10 px-2 py-0.5 text-[10px] font-medium text-primary/70">
                      Current
                    </span>
                  )}
                </span>
                {date && (isComplete || isCurrent) && (
                  <span className="mt-0.5 text-xs text-primary/55">
                    {label === "Picked up"
                      ? formatTimelineDate(date)
                      : formatDateTime(date)}
                  </span>
                )}
              </span>
            </li>
          );
        })}
      </ol>
      <ol
        aria-label="Order progress stages"
        className="mt-5 hidden grid-cols-5 lg:grid"
      >
        {steps.map(({ label, Icon, date }, index) => {
          const isComplete = cancelled
            ? index === 0
            : currentStep !== undefined && index < currentStep;
          const isCurrent = !cancelled && currentStep === index;
          const leftLineIsComplete =
            !cancelled && currentStep !== undefined && currentStep >= index;
          const rightLineIsComplete =
            !cancelled && currentStep !== undefined && currentStep > index;
          let stepClassName = "border border-ash bg-cream text-primary/40";
          if (isComplete) {
            stepClassName = "bg-[#72cfc1] text-primary";
          }
          if (isCurrent) {
            stepClassName = "bg-primary text-cream";
          }

          return (
            <li
              key={label}
              aria-current={isCurrent ? "step" : undefined}
              className="relative flex min-w-0 flex-col items-center text-center"
            >
              {index > 0 && (
                <span
                  aria-hidden="true"
                  className={`absolute top-4.5 right-1/2 left-0 z-0 h-px ${
                    leftLineIsComplete ? "bg-[#72cfc1]" : "bg-ash"
                  }`}
                />
              )}
              {index < steps.length - 1 && (
                <span
                  aria-hidden="true"
                  className={`absolute top-4.5 right-0 left-1/2 z-0 h-px ${
                    rightLineIsComplete ? "bg-[#72cfc1]" : "bg-ash"
                  }`}
                />
              )}
              <span
                className={`relative z-10 isolate flex size-9 items-center justify-center rounded-full ring-4 ring-white ${
                  isCurrent ? "shadow-md shadow-primary/15" : ""
                } ${stepClassName}`}
              >
                <Icon size={15} strokeWidth={1.7} />
              </span>
              <span
                className={`mt-2 text-xs ${
                  isCurrent || isComplete
                    ? "font-medium text-primary"
                    : "text-primary/50"
                }`}
              >
                {label}
              </span>
              {date && (isComplete || isCurrent) && (
                <span className="mt-1 text-[10px] text-primary/55">
                  {label === "Picked up"
                    ? formatTimelineDate(date)
                    : formatDateTime(date)}
                </span>
              )}
            </li>
          );
        })}
      </ol>
    </section>
  );
}

function OrderDetail({ label, value }) {
  return (
    <div className="min-w-0 rounded-xl border-2 border-primary/10 bg-[#fffdf7] p-3 sm:p-4">
      <dt className="font-detail text-[10px] uppercase tracking-[0.14em] text-primary/50">
        {label}
      </dt>
      <dd className="mt-1.5 wrap-break-word text-sm leading-6 text-primary">
        {value}
      </dd>
    </div>
  );
}

function formatStatus(status = "") {
  const normalized = status.trim().toLowerCase();

  if (normalized === "picked_up") return "Picked up";
  if (normalized === "awaiting pickup") return "Awaiting pickup";

  return normalized.replace(/\b\w/g, (letter) => letter.toUpperCase());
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

function formatReadyDate(value) {
  if (!value) return "Pending";
  const readyDate = new Date(`${value}T00:00:00Z`);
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

function formatTimelineDate(value) {
  if (!value) return "—";
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return formatDateTime(value);

  const date = new Date(`${value}T00:00:00Z`);
  if (Number.isNaN(date.getTime())) return "Unavailable";

  return new Intl.DateTimeFormat("en-NG", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  }).format(date);
}
