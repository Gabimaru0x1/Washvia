import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import {
  // LuCalendarDays,
  LuCheck,
  LuChevronDown,
  LuChevronLeft,
  LuChevronRight,
  LuCircleCheck,
  LuWashingMachine,
} from "react-icons/lu";
import {
  cancelOrder,
  markDelivered,
  markOrderPaid,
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
  const [isCalendarOpen, setIsCalendarOpen] = useState(false);
  const [isPaymentFormOpen, setIsPaymentFormOpen] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState("Cash");
  const [isPaymentMethodMenuOpen, setIsPaymentMethodMenuOpen] =
    useState(false);
  const [paymentMethodMenuPosition, setPaymentMethodMenuPosition] =
    useState(null);
  const [paymentReference, setPaymentReference] = useState("");
  const calendarRef = useRef(null);
  const calendarTriggerRef = useRef(null);
  const paymentMethodTriggerRef = useRef(null);
  const paymentMethodMenuRef = useRef(null);
  const [calendarMonth, setCalendarMonth] = useState(() =>
    startOfMonth(parseLocalDate(order.estimated_ready_on ?? "") || new Date()),
  );
  const lastOrderValues = useRef({
    totalAmount: order.total_amount,
    estimatedReadyOn: order.estimated_ready_on,
  });
  const [error, setError] = useState("");
  const [successMessage, setSuccessMessage] = useState("");
  const [isSaving, setIsSaving] = useState(false);
  const successMessageTimeout = useRef(null);
  const normalizedStatus = order.status?.trim().toLowerCase() || "";
  const isOrderLocked = ["cancelled", "delivered"].includes(normalizedStatus);
  const hasBeenPickedUp =
    Boolean(order.picked_up_on) ||
    [
      "picked_up",
      "picked up",
      "scheduled",
      "in progress",
      "ready",
      "delivered",
    ].includes(normalizedStatus);
  const canSetPrice = hasBeenPickedUp && !isOrderLocked;
  const canMarkPaid =
    hasBeenPickedUp && !order.is_paid && normalizedStatus !== "cancelled";
  const isReadyDateLocked = ["cancelled", "ready", "delivered"].includes(
    normalizedStatus,
  );

  useEffect(() => {
    lockModalScroll();
    return unlockModalScroll;
  }, []);

  useEffect(() => {
    const previousValues = lastOrderValues.current;
    if (previousValues.totalAmount !== order.total_amount) {
      setPrice((currentPrice) =>
        currentPrice === formatPriceInput(previousValues.totalAmount)
          ? formatPriceInput(order.total_amount)
          : currentPrice,
      );
    }
    if (previousValues.estimatedReadyOn !== order.estimated_ready_on) {
      setReadyDate((currentReadyDate) =>
        currentReadyDate === (previousValues.estimatedReadyOn ?? "")
          ? order.estimated_ready_on ?? ""
          : currentReadyDate,
      );
    }
    lastOrderValues.current = {
      totalAmount: order.total_amount,
      estimatedReadyOn: order.estimated_ready_on,
    };
  }, [order.total_amount, order.estimated_ready_on]);

  useEffect(
    () => () => window.clearTimeout(successMessageTimeout.current),
    [],
  );

  useEffect(() => {
    if (!isCalendarOpen) return;

    const activeDate =
      calendarRef.current?.querySelector(
        'button[aria-pressed="true"]:not([disabled])',
      ) || calendarRef.current?.querySelector("button:not([disabled])");
    activeDate?.focus();
  }, [isCalendarOpen]);

  const calendarDays = getCalendarDays(calendarMonth);
  const monthLabel = new Intl.DateTimeFormat(undefined, {
    month: "long",
    year: "numeric",
  }).format(calendarMonth);
  const selectedReadyDate = parseLocalDate(readyDate);
  let readyDateAriaLabel = "Ready date";
  let readyDateText = "Select an estimated ready date";
  let readyDateTextClass = "text-primary/55";

  if (selectedReadyDate) {
    readyDateAriaLabel = `Ready date: ${new Intl.DateTimeFormat(
      undefined,
      { dateStyle: "long" },
    ).format(selectedReadyDate)}`;
    readyDateText = new Intl.DateTimeFormat(undefined, {
      dateStyle: "medium",
    }).format(selectedReadyDate);
    readyDateTextClass = "text-primary";
  }

  const today = getTodayDate();
  const paymentMethods = ["Cash", "Bank transfer", "POS/card"];

  useEffect(() => {
    if (!isPaymentMethodMenuOpen) return undefined;

    const updateMenuPosition = () => {
      const trigger = paymentMethodTriggerRef.current;
      if (!trigger) return;

      const rect = trigger.getBoundingClientRect();
      const menuHeight = Math.min(148, window.innerHeight - 24);
      const spaceAbove = rect.top - 12;
      const spaceBelow = window.innerHeight - rect.bottom - 12;
      const openAbove = spaceAbove >= menuHeight || spaceAbove >= spaceBelow;
      const availableHeight = Math.max(
        96,
        Math.min(menuHeight, openAbove ? spaceAbove : spaceBelow),
      );

      setPaymentMethodMenuPosition({
        pageTop:
          (openAbove
            ? Math.max(12, rect.top - availableHeight - 8)
            : rect.bottom + 8) + window.scrollY,
        pageLeft: rect.left + window.scrollX,
        width: rect.width,
        maxHeight: availableHeight,
      });
    };

    const handlePointerDown = (event) => {
      if (
        paymentMethodTriggerRef.current?.contains(event.target) ||
        paymentMethodMenuRef.current?.contains(event.target)
      ) {
        return;
      }
      setIsPaymentMethodMenuOpen(false);
    };

    updateMenuPosition();
    document.addEventListener("pointerdown", handlePointerDown);
    window.addEventListener("resize", updateMenuPosition);
    window.addEventListener("scroll", updateMenuPosition, true);

    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      window.removeEventListener("resize", updateMenuPosition);
      window.removeEventListener("scroll", updateMenuPosition, true);
    };
  }, [isPaymentMethodMenuOpen]);

  useEffect(() => {
    if (!isPaymentMethodMenuOpen) return;
    paymentMethodMenuRef.current
      ?.querySelector('[aria-selected="true"]')
      ?.focus();
  }, [isPaymentMethodMenuOpen]);

  function openCalendar() {
    setCalendarMonth(startOfMonth(selectedReadyDate || new Date()));
    setIsCalendarOpen(true);
  }

  function closeCalendar() {
    setIsCalendarOpen(false);
    calendarTriggerRef.current?.focus();
  }

  function closePaymentMethodMenu(restoreFocus = false) {
    setIsPaymentMethodMenuOpen(false);
    if (restoreFocus) paymentMethodTriggerRef.current?.focus();
  }

  function handlePaymentMethodMenuKeyDown(event) {
    if (event.key === "Escape") {
      event.preventDefault();
      event.stopPropagation();
      closePaymentMethodMenu(true);
      return;
    }

    if (!["ArrowDown", "ArrowUp", "Home", "End"].includes(event.key)) return;
    event.preventDefault();

    const options = [
      ...(paymentMethodMenuRef.current?.querySelectorAll('[role="option"]') ||
        []),
    ];
    if (options.length === 0) return;

    const currentIndex = options.indexOf(document.activeElement);
    let nextIndex;
    if (event.key === "Home") {
      nextIndex = 0;
    } else if (event.key === "End") {
      nextIndex = options.length - 1;
    } else if (event.key === "ArrowDown") {
      nextIndex = (currentIndex + 1 + options.length) % options.length;
    } else {
      nextIndex =
        (currentIndex - 1 + options.length) % options.length;
    }
    options[nextIndex].focus();
  }

  function selectReadyDate(date) {
    setReadyDate(formatLocalDate(date));
    setCalendarMonth(startOfMonth(date));
    closeCalendar();
    setError("");
  }

  function handleCalendarKeyDown(event) {
    if (event.key === "Escape") {
      event.preventDefault();
      event.stopPropagation();
      closeCalendar();
      return;
    }

    if (event.key !== "Tab") return;

    const focusableElements = [
      ...(calendarRef.current?.querySelectorAll(
        'button:not([disabled]), [tabindex="0"]',
      ) || []),
    ];
    if (focusableElements.length === 0) return;

    const firstElement = focusableElements[0];
    const lastElement = focusableElements.at(-1);
    if (event.shiftKey && document.activeElement === firstElement) {
      event.preventDefault();
      lastElement.focus();
    } else if (!event.shiftKey && document.activeElement === lastElement) {
      event.preventDefault();
      firstElement.focus();
    }
  }

  async function saveUpdate(
    update,
    message,
    clearPrice = false,
    allowDelivered = false,
  ) {
    if (
      isSaving ||
      normalizedStatus === "cancelled" ||
      (normalizedStatus === "delivered" && !allowDelivered)
    ) return false;

    setIsSaving(true);
    setError("");
    setSuccessMessage("");
    window.clearTimeout(successMessageTimeout.current);
    try {
      const updatedOrder = await update();
      onOrderUpdated(updatedOrder);
      if (clearPrice) {
        setPrice("");
      }
      setReadyDate(updatedOrder.estimated_ready_on ?? "");
      setSuccessMessage(message);
      successMessageTimeout.current = window.setTimeout(
        () => setSuccessMessage(""),
        4000,
      );
      return true;
    } catch (updateError) {
      setError(updateError.message);
      return false;
    } finally {
      setIsSaving(false);
    }
  }

  async function submitPayment(event) {
    event.preventDefault();
    const saved = await saveUpdate(
      () =>
        markOrderPaid(order.id, {
          method: paymentMethod,
          reference: paymentReference.trim(),
        }),
      "Payment recorded.",
      false,
      true,
    );
    if (saved) {
      setIsPaymentFormOpen(false);
      setPaymentReference("");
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
    "inline-flex min-h-11 items-center justify-center rounded-full border-2 border-primary/20 bg-white px-4 py-2.5 text-sm font-medium text-primary transition-colors hover:bg-[#ffcf4a]/30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/35 disabled:cursor-wait disabled:opacity-60";
  const primaryButtonClass =
    "inline-flex min-h-11 items-center justify-center rounded-full border-2 border-primary bg-[#ff7a68] px-5 py-2.5 text-sm font-semibold text-primary shadow-[3px_3px_0_#173f3b] transition-transform hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/35 focus-visible:ring-offset-2 focus-visible:ring-offset-cream disabled:cursor-wait disabled:opacity-60";

  return (
    <dialog
      open
      aria-modal="true"
      aria-labelledby="admin-order-modal-title"
      className="fixed inset-0 z-50 m-0 flex h-full w-full max-h-none max-w-none items-center justify-center border-0 bg-primary/70 p-3 sm:p-5"
      onKeyDown={(event) => {
        if (event.key === "Escape") {
          event.preventDefault();
          onClose();
        }
      }}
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
      <section className="relative z-10 flex max-h-[88dvh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl border-2 border-primary bg-cream text-primary shadow-[8px_8px_0_rgba(23,63,59,0.2)] sm:max-h-[92vh] sm:rounded-3xl">
        <header className="flex shrink-0 items-center justify-between gap-4 border-b-2 border-primary/10 bg-cream/95 px-4 py-4 sm:px-7 sm:py-5">
          <div className="flex min-w-0 items-center gap-3">
            <span className="flex size-11 shrink-0 items-center justify-center rounded-xl border-2 border-primary bg-[#ffcf4a] text-primary shadow-[2px_2px_0_#173f3b]">
              <LuWashingMachine size={19} aria-hidden="true" />
            </span>
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <h2
                  id="admin-order-modal-title"
                  className="font-display text-2xl leading-none sm:text-3xl"
                >
                  Update wash
                </h2>
                <span className="rounded-full border border-primary/15 bg-[#ffcf4a]/45 px-2.5 py-1 font-detail text-[11px]">
                  #{order.wash_id}
                </span>
                <StatusBadge status={formatStatus(order.status)} />
              </div>
            </div>
          </div>
          <ModalCloseButton onClick={onClose} autoFocus />
        </header>

        <div className="min-h-0 flex-1 space-y-5 overflow-y-auto px-5 py-5 sm:space-y-6 sm:px-7 sm:py-6">
          <section className="rounded-2xl border-2 border-primary/10 bg-white p-4 shadow-[3px_3px_0_rgba(23,63,59,0.08)] sm:p-5">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <p className="font-detail text-[10px] uppercase tracking-[0.16em] text-primary/50">
                Order summary
              </p>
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
              <ModalDetail
                label="Payment"
                value={order.is_paid ? "Paid" : "Unpaid"}
              />
              <div className="sm:col-span-2">
                <ModalDetail label="Pickup address" value={order.pickup_address} />
              </div>
            </dl>
          </section>

          {(order.payment_history?.length > 0 || order.is_paid) && (
            <section className="rounded-2xl border-2 border-primary/10 bg-white p-4 shadow-[3px_3px_0_rgba(23,63,59,0.08)] sm:p-5">
              <h3 className="font-display text-xl leading-none text-primary">
                Payment history
              </h3>
              {order.payment_history?.length ? (
                <ul className="mt-3 space-y-3">
                  {order.payment_history.map((payment) => (
                    <li
                      key={payment.id}
                      className="rounded-xl border border-primary/10 bg-cream/60 p-3"
                    >
                      <p className="text-sm font-semibold text-primary">
                        {payment.method} · {formatPaymentDate(payment.paid_at)}
                      </p>
                      {payment.reference && (
                        <p className="mt-1 break-all text-xs text-primary/65">
                          Reference: {payment.reference}
                        </p>
                      )}
                      {payment.marked_by && (
                        <p className="mt-1 text-xs text-primary/65">
                          Recorded by: {payment.marked_by}
                        </p>
                      )}
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="mt-2 text-sm text-primary/65">
                  This payment was recorded before payment history tracking.
                </p>
              )}
            </section>
          )}

          <section className="grid gap-4 sm:grid-cols-2">
            <form
              className="rounded-2xl border-2 border-primary/15 bg-white p-4 shadow-[3px_3px_0_rgba(23,63,59,0.08)]"
              onSubmit={(event) => {
                event.preventDefault();
                if (!hasBeenPickedUp) return;
                void saveUpdate(
                  () => setOrderPrice(order.id, price),
                  "Price saved successfully.",
                  true,
                );
              }}
            >
              <div className="flex items-end gap-2">
                <label className="block min-w-0 flex-1 text-xs font-medium text-primary/75">
                  <span className="block mb-2">Wash price (NGN)</span>
                  <input
                    type="text"
                    inputMode="decimal"
                    pattern="[0-9]+([.][0-9]{1,2})?"
                    required
                    value={price}
                    onChange={(event) => setPrice(event.target.value)}
                    disabled={!canSetPrice || isSaving}
                    className="mt-1 h-11 w-full rounded-xl border-2 border-primary/15 bg-[#fffdf7] px-3 text-sm text-primary focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/10 disabled:cursor-not-allowed disabled:bg-cream disabled:text-primary/45"
                  />
                </label>
                <button
                  type="submit"
                  disabled={!canSetPrice || isSaving}
                  className={`${primaryButtonClass} shrink-0 px-3 text-xs sm:text-sm`}
                >
                  {isSaving ? "Saving…" : "Save price"}
                </button>
              </div>
              {/* {!hasBeenPickedUp && (
                <p className="mt-3 text-xs leading-5 text-primary/55">
                  Price can be added after this wash is marked as picked up.
                </p>
              )} */}
            </form>

            <form
              className="rounded-2xl border-2 border-primary/15 bg-white p-4 shadow-[3px_3px_0_rgba(23,63,59,0.08)]"
              onSubmit={(event) => {
                event.preventDefault();
                if (!readyDate) {
                  setError("Choose an estimated ready date before saving.");
                  calendarTriggerRef.current?.focus();
                  return;
                }
                void saveUpdate(
                  () => setEstimatedReady(order.id, readyDate),
                  "Ready date saved.",
                );
              }}
            >
              <div className="flex items-end gap-2">
                <div className="min-w-0 flex-1 text-xs font-medium text-primary/75">
                  <span className="block mb-2">Ready date</span>
                  <button
                    type="button"
                    ref={calendarTriggerRef}
                    disabled={isReadyDateLocked || isSaving}
                    aria-label={readyDateAriaLabel}
                    aria-expanded={isCalendarOpen}
                    aria-controls="admin-ready-date-calendar"
                    aria-haspopup="dialog"
                    onClick={openCalendar}
                    className="mt-1 flex min-h-14 w-full items-center justify-between gap-3 rounded-2xl border-2 border-primary/15 bg-[#fffdf7] px-3 py-2 text-left text-primary transition-all hover:border-primary/40 hover:shadow-sm focus:outline-none focus:ring-2 focus:ring-primary/10 disabled:cursor-not-allowed disabled:bg-cream disabled:text-primary/45 sm:px-4"
                  >
                    <span className="flex min-w-0 items-center gap-2">
                      {/* <span className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-[#72cfc1]/40 text-primary">
                        <LuCalendarDays size={18} aria-hidden="true" />
                      </span> */}
                      <span className="min-w-0">
                        {/* <span className="block text-[10px] font-medium uppercase tracking-[0.12em] text-primary/50">
                          {selectedReadyDate ? "Selected date" : "Choose a date"}
                        </span> */}
                        <span
                          className={`mt-0.5 block truncate text-sm font-semibold ${readyDateTextClass}`}
                        >
                          {readyDateText}
                        </span>
                      </span>
                    </span>
                    <LuChevronRight
                      size={17}
                      aria-hidden="true"
                      className="shrink-0 text-primary/55"
                    />
                  </button>
                </div>
                <button
                  type="submit"
                  disabled={isSaving || isReadyDateLocked}
                  className={`${primaryButtonClass} shrink-0 px-3 text-xs sm:text-sm`}
                >
                  {isSaving ? "Saving…" : "Save date"}
                </button>
              </div>
              {/* {isReadyDateLocked && (
                <p className="text-xs leading- text-primary/55">
                  Ready dates can’t be changed for orders that are ready,
                  delivered, or cancelled.
                </p>
              )} */}
            </form>
          </section>

          {(getStatusActions().length > 0 || canMarkPaid) && (
            <section className="rounded-2xl border-2 border-primary/15 bg-white p-4 shadow-[3px_3px_0_rgba(23,63,59,0.08)]">
              <div className="space-y-2">
                <p className="text-xs font-medium text-primary/75">
                  Order status
                </p>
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
                  {canMarkPaid && !isPaymentFormOpen && (
                    <button
                      type="button"
                      disabled={isSaving}
                      onClick={() => setIsPaymentFormOpen(true)}
                      className={`${primaryButtonClass} gap-2`}
                    >
                      <LuCircleCheck size={16} aria-hidden="true" />
                      Mark as paid
                    </button>
                  )}
                </div>
              </div>
              {canMarkPaid && isPaymentFormOpen && (
                <form
                  onSubmit={submitPayment}
                  className="mt-4 grid gap-3 border-t border-primary/10 pt-4 sm:grid-cols-2"
                >
                  <div className="text-xs font-medium text-primary/75">
                    <span className="block">Payment method</span>
                    <button
                      type="button"
                      ref={paymentMethodTriggerRef}
                      aria-label="Payment method"
                      aria-haspopup="listbox"
                      aria-expanded={isPaymentMethodMenuOpen}
                      aria-controls="admin-payment-method-options"
                      onClick={() =>
                        setIsPaymentMethodMenuOpen((isOpen) => !isOpen)
                      }
                      onKeyDown={(event) => {
                        if (event.key === "ArrowDown") {
                          event.preventDefault();
                          setIsPaymentMethodMenuOpen(true);
                        }
                      }}
                      disabled={isSaving}
                      className="mt-1 flex h-11 w-full items-center justify-between rounded-xl border-2 border-primary/15 bg-[#fffdf7] px-3 text-left text-sm text-primary transition-colors hover:border-primary/35 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/10 disabled:cursor-not-allowed disabled:bg-cream disabled:text-primary/45"
                    >
                      <span>{paymentMethod}</span>
                      <LuChevronDown
                        size={16}
                        aria-hidden="true"
                        className={`text-primary/55 transition-transform ${
                          isPaymentMethodMenuOpen ? "rotate-180" : ""
                        }`}
                      />
                    </button>
                  </div>
                  <label className="text-xs font-medium text-primary/75">
                    <span className="block">Payment reference (optional)</span>
                    <input
                      type="text"
                      value={paymentReference}
                      onChange={(event) =>
                        setPaymentReference(event.target.value)
                      }
                      maxLength={128}
                      disabled={isSaving}
                      className="mt-1 block h-11 w-full rounded-xl border-2 border-primary/15 bg-[#fffdf7] px-3 text-sm text-primary focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/10"
                    />
                  </label>
                  <div className="flex flex-wrap gap-2 sm:col-span-2">
                    <button
                      type="submit"
                      disabled={isSaving}
                      className={primaryButtonClass}
                    >
                      {isSaving ? "Saving…" : "Confirm payment"}
                    </button>
                    <button
                      type="button"
                      disabled={isSaving}
                      onClick={() => setIsPaymentFormOpen(false)}
                      className={buttonClass}
                    >
                      Cancel
                    </button>
                  </div>
                </form>
              )}
            </section>
          )}

          {error && (
            <p
              role="alert"
              className="rounded-xl border-2 border-[#ff7a68]/35 bg-[#ff7a68]/10 px-4 py-3 text-sm leading-5"
            >
              {error}
            </p>
          )}
        </div>
      </section>
      {isPaymentMethodMenuOpen &&
        paymentMethodMenuPosition &&
        createPortal(
          <div
            id="admin-payment-method-options"
            ref={paymentMethodMenuRef}
            role="listbox"
            aria-label="Payment method"
            tabIndex={0}
            onKeyDown={handlePaymentMethodMenuKeyDown}
            style={{
              position: "absolute",
              left: paymentMethodMenuPosition.pageLeft,
              top: paymentMethodMenuPosition.pageTop,
              width: paymentMethodMenuPosition.width,
              maxHeight: paymentMethodMenuPosition.maxHeight,
              zIndex: 1000,
            }}
            className="overflow-y-auto rounded-xl border-2 border-primary/15 bg-white p-1.5 shadow-[0_12px_30px_rgba(23,63,59,0.22)]"
          >
            {paymentMethods.map((method) => {
              const isSelected = paymentMethod === method;
              return (
                <button
                  key={method}
                  type="button"
                  role="option"
                  aria-selected={isSelected}
                  onClick={() => {
                    setPaymentMethod(method);
                    closePaymentMethodMenu(true);
                  }}
                  className={`flex min-h-10 w-full items-center justify-between rounded-lg px-3 py-2 text-left text-sm transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-primary/30 ${
                    isSelected
                      ? "bg-[#72cfc1]/30 font-semibold text-primary"
                      : "text-primary/75 hover:bg-cream hover:text-primary"
                  }`}
                >
                  <span>{method}</span>
                  {isSelected && (
                    <LuCheck
                      size={16}
                      aria-hidden="true"
                      className="shrink-0 text-primary"
                    />
                  )}
                </button>
              );
            })}
          </div>,
          document.body,
        )}
      {isCalendarOpen && (
        <div className="fixed inset-0 z-60 flex items-center justify-center p-4">
          <button
            type="button"
            aria-label="Close calendar"
            className="absolute inset-0 size-full cursor-default bg-primary/45"
            onClick={closeCalendar}
          />
          <dialog
            open
            id="admin-ready-date-calendar"
            ref={calendarRef}
            aria-modal="true"
            aria-label="Choose estimated ready date"
            onKeyDown={handleCalendarKeyDown}
            className="relative z-10 w-full max-w-sm rounded-3xl border-2 border-primary bg-cream p-3 text-primary shadow-[6px_6px_0_rgba(23,63,59,0.18)] sm:p-4"
          >
            <div className="rounded-2xl bg-white p-3 sm:p-4">
              <div className="mb-3 flex items-center justify-between gap-3">
                <button
                  type="button"
                  aria-label="Previous month"
                  onClick={() =>
                    setCalendarMonth(
                      (month) =>
                        new Date(
                          month.getFullYear(),
                          month.getMonth() - 1,
                          1,
                        ),
                    )
                  }
                  className="flex size-10 items-center justify-center rounded-xl border border-primary/20 bg-white text-primary transition-colors hover:bg-[#ffcf4a]/40"
                >
                  <LuChevronLeft size={17} aria-hidden="true" />
                </button>
                <p
                  aria-live="polite"
                  className="font-display text-lg font-medium"
                >
                  {monthLabel}
                </p>
                <button
                  type="button"
                  aria-label="Next month"
                  onClick={() =>
                    setCalendarMonth(
                      (month) =>
                        new Date(
                          month.getFullYear(),
                          month.getMonth() + 1,
                          1,
                        ),
                    )
                  }
                  className="flex size-10 items-center justify-center rounded-xl border border-primary/20 bg-white text-primary transition-colors hover:bg-[#ffcf4a]/40"
                >
                  <LuChevronRight size={17} aria-hidden="true" />
                </button>
              </div>

              <div className="grid grid-cols-7 gap-y-1 text-center">
                {["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"].map(
                  (weekday) => (
                    <span
                      key={weekday}
                      aria-hidden="true"
                      className="py-2 text-[10px] font-semibold uppercase tracking-[0.12em] text-primary/45"
                    >
                      {weekday}
                    </span>
                  ),
                )}
                {calendarDays.map((date) => {
                  const dateValue = formatLocalDate(date);
                  const isCurrentMonth =
                    date.getMonth() === calendarMonth.getMonth();
                  const isSelected = dateValue === readyDate;
                  const isToday = dateValue === today;
                  let dateTextClass;

                  if (isSelected) {
                    dateTextClass = "bg-primary font-semibold text-cream shadow-sm";
                  } else if (isCurrentMonth) {
                    dateTextClass = "text-primary hover:bg-cream";
                  } else {
                    dateTextClass = "text-primary/35 hover:bg-cream";
                  }

                  return (
                    <button
                      key={dateValue}
                      type="button"
                      aria-label={new Intl.DateTimeFormat(undefined, {
                        dateStyle: "full",
                      }).format(date)}
                      aria-pressed={isSelected}
                      aria-current={isToday ? "date" : undefined}
                      onClick={() => selectReadyDate(date)}
                      className={`relative mx-auto flex size-10 items-center justify-center rounded-xl text-sm transition-colors ${dateTextClass} ${
                        isToday && !isSelected
                          ? "font-semibold ring-1 ring-inset ring-primary/30"
                          : ""
                      }`}
                    >
                      {date.getDate()}
                      {isToday && !isSelected && (
                        <span
                          aria-hidden="true"
                          className="absolute bottom-1 size-1 rounded-full bg-primary/60"
                        />
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          </dialog>
        </div>
      )}
      {successMessage && (
        <p
          role="status"
          aria-live="polite"
          className="fixed bottom-[calc(5.5rem+env(safe-area-inset-bottom))] right-3 z-70 max-w-[calc(100vw-1.5rem)] rounded-2xl border-2 border-primary bg-[#ffcf4a] px-4 py-3 text-sm font-medium text-primary shadow-[4px_4px_0_rgba(23,63,59,0.2)] sm:right-5 sm:max-w-md sm:px-5 lg:bottom-5"
        >
          {successMessage}
        </p>
      )}
    </dialog>
  );
};

function ModalDetail({ label, value }) {
  return (
    <div className="min-w-0 rounded-xl border-2 border-primary/10 bg-cream/60 p-3 sm:p-4">
      <dt className="font-detail text-[10px] uppercase tracking-[0.14em] text-primary/50">
        {label}
      </dt>
      <dd className="mt-1.5 wrap-break-words text-sm leading-6 text-primary">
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
    delivered: "bg-primary text-cream",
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

function formatStatus(status) {
  const normalizedStatus = status?.trim().toLowerCase() || "";
  if (!normalizedStatus) return "Unknown";
  if (normalizedStatus === "picked_up") return "Picked up";
  if (normalizedStatus === "awaiting pickup") return "Awaiting pickup";
  return normalizedStatus.replace(/\b\w/g, (letter) => letter.toUpperCase());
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

function formatPaymentDate(value) {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "Date unavailable";

  return new Intl.DateTimeFormat("en-NG", {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(date);
}

function getTodayDate() {
  return formatLocalDate(new Date());
}

function parseLocalDate(value) {
  if (!value) return null;
  const [year, month, day] = value.split("-").map(Number);
  if (!year || !month || !day) return null;
  return new Date(year, month - 1, day);
}

function formatLocalDate(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function startOfMonth(date) {
  return new Date(date.getFullYear(), date.getMonth(), 1);
}

function getCalendarDays(month) {
  const firstDay = new Date(month.getFullYear(), month.getMonth(), 1);
  const gridStart = new Date(
    firstDay.getFullYear(),
    firstDay.getMonth(),
    1 - firstDay.getDay(),
  );
  return Array.from(
    { length: 42 },
    (_, index) =>
      new Date(
        gridStart.getFullYear(),
        gridStart.getMonth(),
        gridStart.getDate() + index,
      ),
  );
}

export default AdminOrderModal;
