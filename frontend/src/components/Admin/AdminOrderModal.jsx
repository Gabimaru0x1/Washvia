import { useEffect, useState } from "react";
import {
  cancelOrder,
  markDelivered,
  markPickedUp,
  markReady,
  setEstimatedReady,
  setOrderPrice,
  startOrder,
} from "../../services/adminOrders";
import { formatAmount } from "../../utils/formatAmount";
import ModalCloseButton from "../ModalCloseButton";
import {
  lockModalScroll,
  unlockModalScroll,
} from "../../utils/modalScrollLock";

const AdminOrderModal = ({ order, onClose, onOrderUpdated }) => {
  const [price, setPrice] = useState(formatPriceInput(order.total_amount));
  const [readyDate, setReadyDate] = useState(order.estimated_ready_on ?? "");
  const [error, setError] = useState("");
  const [successMessage, setSuccessMessage] = useState("");
  const [isSaving, setIsSaving] = useState(false);
  const normalizedStatus = order.status?.trim().toLowerCase() || "";
  const isReadyDateLocked = ["cancelled", "ready", "delivered"].includes(
    normalizedStatus,
  );

  useEffect(() => {
    lockModalScroll();
    return unlockModalScroll;
  }, []);

  async function saveUpdate(update, message, clearPrice = false) {
    if (isSaving) return;

    setIsSaving(true);
    setError("");
    setSuccessMessage("");
    try {
      const updatedOrder = await update();
      onOrderUpdated(updatedOrder);
      if (clearPrice) {
        setPrice("");
      }
      setReadyDate(updatedOrder.estimated_ready_on ?? "");
      setSuccessMessage(message);
    } catch (updateError) {
      setError(updateError.message);
    } finally {
      setIsSaving(false);
    }
  }

  function getStatusActions() {
    if (normalizedStatus === "awaiting pickup") {
      return [
        {
          label: "Picked up",
          action: markPickedUp,
          successMessage: "Order marked as picked up.",
          primary: true,
        },
        {
          label: "Cancel order",
          action: cancelOrder,
          successMessage: "Order cancelled.",
        },
      ];
    }
    if (normalizedStatus === "scheduled") {
      return [
        {
          label: "Start wash",
          action: startOrder,
          successMessage: "Wash marked as in progress.",
          primary: true,
        },
      ];
    }
    if (normalizedStatus === "in progress") {
      return [
        {
          label: "Mark ready",
          action: markReady,
          successMessage: "Order marked ready.",
          primary: true,
        },
      ];
    }
    if (normalizedStatus === "ready") {
      return [
        {
          label: "Mark delivered",
          action: markDelivered,
          successMessage: "Order marked as delivered.",
          primary: true,
        },
      ];
    }
    return [];
  }

  const buttonClass =
    "inline-flex min-h-11 items-center justify-center rounded-xl border border-primary/20 bg-white px-4 py-2 text-sm font-medium text-primary transition-colors hover:bg-[#ffcf4a]/25 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/35 disabled:cursor-wait disabled:opacity-60";
  const primaryButtonClass =
    "inline-flex min-h-11 items-center justify-center rounded-xl border-2 border-primary bg-[#ff7a68] px-4 py-2 text-sm font-semibold text-primary shadow-[2px_2px_0_#173f3b] transition-transform hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/35 disabled:cursor-wait disabled:opacity-60";

  return (
    <dialog
      open
      aria-modal="true"
      aria-labelledby="admin-order-modal-title"
      className="fixed inset-0 z-50 m-0 flex h-full w-full max-h-none max-w-none items-center justify-center border-0 bg-primary/60 p-0 backdrop-blur-sm sm:p-4"
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
    >
      <button
        type="button"
        aria-label="Close order update dialog"
        className="absolute inset-0 h-full w-full cursor-default"
        onClick={onClose}
      />
      <section className="relative z-10 flex max-h-dvh w-full max-w-2xl flex-col overflow-hidden bg-[#fffdf7] text-primary shadow-2xl sm:max-h-[92vh] sm:rounded-2xl sm:border sm:border-white/70">
        <header className="flex items-start justify-between gap-4 border-b border-ash bg-white px-5 py-5 sm:px-7">
          <div className="min-w-0">
            <p className="font-detail text-[10px] uppercase tracking-[0.16em] text-primary/55">
              Manage wash
            </p>
            <div className="mt-1 flex flex-wrap items-center gap-2">
              <h2
                id="admin-order-modal-title"
                className="font-display text-2xl leading-none sm:text-3xl"
              >
                Update order
              </h2>
              <span className="rounded-full border border-primary/15 bg-[#ffcf4a]/45 px-2.5 py-1 font-detail text-[11px]">
                #{order.wash_id}
              </span>
            </div>
            <p className="mt-2 text-sm leading-5 text-primary/60">
              Review pickup details and update this wash.
            </p>
          </div>
          <ModalCloseButton onClick={onClose} autoFocus />
        </header>

        <div className="min-h-0 flex-1 space-y-5 overflow-y-auto p-5 sm:p-7">
          <section className="rounded-2xl border border-primary/10 bg-[#f0f8f6] p-4 sm:p-5">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <p className="font-detail text-[10px] uppercase tracking-[0.16em] text-primary/50">
                  Current status
                </p>
                <p className="mt-2 text-sm font-semibold capitalize">
                  {order.status || "Unknown"}
                </p>
              </div>
              <p className="rounded-full bg-white px-3 py-1.5 text-sm font-semibold">
                {formatAmount(order.total_amount)}
              </p>
            </div>
            <dl className="mt-4 grid gap-4 border-t border-primary/10 pt-4 sm:grid-cols-2">
              <ModalDetail label="Services" value={getServices(order)} />
              <ModalDetail
                label="Customer"
                value={order.customer_name || "Unknown customer"}
              />
              <ModalDetail label="Phone" value={order.phone_number} />
              <div className="sm:col-span-2">
                <ModalDetail label="Pickup address" value={order.pickup_address} />
              </div>
            </dl>
          </section>

          <section className="grid gap-4 sm:grid-cols-2">
            <form
              className="space-y-3 rounded-2xl border border-primary/10 bg-white p-4"
              onSubmit={(event) => {
                event.preventDefault();
                void saveUpdate(
                  () => setOrderPrice(order.id, price),
                  "Price saved successfully.",
                  true,
                );
              }}
            >
              <label className="block text-xs font-medium text-primary/75">
                Wash price (NGN)
                <input
                  type="text"
                  inputMode="decimal"
                  pattern="[0-9]+([.][0-9]{1,2})?"
                  required
                  value={price}
                  onChange={(event) => setPrice(event.target.value)}
                  className="mt-1 h-11 w-full rounded-xl border border-primary/20 bg-[#fffdf7] px-3 text-sm text-primary focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/15"
                />
              </label>
              <button
                type="submit"
                disabled={isSaving}
                className={buttonClass}
              >
                {isSaving ? "Saving…" : "Save price"}
              </button>
            </form>

            <form
              className="space-y-3 rounded-2xl border border-primary/10 bg-white p-4"
              onSubmit={(event) => {
                event.preventDefault();
                void saveUpdate(
                  () => setEstimatedReady(order.id, readyDate),
                  "Estimated ready date saved.",
                );
              }}
            >
              <label className="block text-xs font-medium text-primary/75">
                Estimated ready date
                <input
                  type="date"
                  required
                  value={readyDate}
                  disabled={isReadyDateLocked || isSaving}
                  onChange={(event) => setReadyDate(event.target.value)}
                  className="mt-1 h-11 w-full rounded-xl border border-primary/20 bg-[#fffdf7] px-3 text-sm text-primary focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/15 disabled:cursor-not-allowed disabled:bg-cream disabled:text-primary/45"
                />
              </label>
              <button
                type="submit"
                disabled={isSaving || isReadyDateLocked}
                className={buttonClass}
              >
                {isSaving ? "Saving…" : "Save date"}
              </button>
              {isReadyDateLocked && (
                <p className="text-xs leading-5 text-primary/55">
                  Ready dates can’t be changed for orders that are ready,
                  delivered, or cancelled.
                </p>
              )}
            </form>
          </section>

          {getStatusActions().length > 0 && (
            <section className="space-y-3">
              <div>
                <p className="font-detail text-[10px] uppercase tracking-[0.16em] text-primary/50">
                  Order status
                </p>
                <p className="mt-1 text-xs text-primary/60">
                  Move this order to its next step.
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
                {getStatusActions().map(
                  ({ label, action, primary, successMessage }) => (
                  <button
                    key={label}
                    type="button"
                    disabled={isSaving}
                    onClick={() =>
                      void saveUpdate(
                        () => action(order.id),
                        successMessage,
                      )
                    }
                    className={primary ? primaryButtonClass : buttonClass}
                  >
                    {label}
                  </button>
                  ),
                )}
              </div>
            </section>
          )}

          {successMessage && (
            <p
              role="status"
              aria-live="polite"
              className="rounded-xl border border-[#72cfc1]/50 bg-[#72cfc1]/20 px-4 py-3 text-sm leading-5 text-primary"
            >
              {successMessage}
            </p>
          )}
          {error && (
            <p
              role="alert"
              className="rounded-xl border border-[#ff7a68]/35 bg-[#ff7a68]/10 px-4 py-3 text-sm leading-5"
            >
              {error}
            </p>
          )}
        </div>
      </section>
    </dialog>
  );
};

function ModalDetail({ label, value }) {
  return (
    <div className="min-w-0">
      <dt className="font-detail text-[9px] uppercase tracking-[0.12em] text-primary/50">
        {label}
      </dt>
      <dd className="mt-1 break-words text-sm leading-5 text-primary/80">
        {value || "—"}
      </dd>
    </div>
  );
}

function getServices(order) {
  return Array.isArray(order.services) && order.services.length
    ? order.services.join(", ")
    : "Service not specified";
}

function formatPriceInput(value) {
  if (value == null) return "";
  return String(value).replace(/\.00$/, "");
}

export default AdminOrderModal;
