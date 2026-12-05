import { useEffect, useRef, useState } from "react";
import {
  LuCalendarDays,
  LuCalendarPlus,
  LuChevronLeft,
  LuChevronRight,
} from "react-icons/lu";
import { createOrder, updateOrder } from "../../services/orders";
import ModalCloseButton from "../ModalCloseButton";
import {
  lockModalScroll,
  unlockModalScroll,
} from "../../utils/modalScrollLock";

const SERVICE_OPTIONS = [
  "Wash & Fold",
  "Dry Cleaning",
  "Ironing",
  "Stain Removal",
  "Sneaker Wash",
  "Rust Removal",
  "Duvet Wash",
  "Towel Wash",
  "Bedsheet Wash",
];

const PICKUP_TITLES = {
  edit: "Update your request",
  new: "Request a pickup",
};

const SchedulePickupModal = ({
  profile,
  initialOrder,
  mode = "new",
  onClose,
  onOrderCreated,
  onOrderUpdated,
}) => {
  const isEditing = mode === "edit";
  const [services, setServices] = useState(() => getOrderServices(initialOrder));
  const [phoneNumber, setPhoneNumber] = useState(
    initialOrder?.phone_number || profile?.phone_number || "",
  );
  const [pickupAddress, setPickupAddress] = useState(
    initialOrder?.pickup_address || profile?.address || "",
  );
  const [requestedReadyOn, setRequestedReadyOn] = useState(
    isEditing ? initialOrder?.requested_ready_on || "" : "",
  );
  const [isCalendarOpen, setIsCalendarOpen] = useState(false);
  const calendarRef = useRef(null);
  const calendarTriggerRef = useRef(null);
  const [calendarMonth, setCalendarMonth] = useState(() =>
    startOfMonth(parseLocalDate(requestedReadyOn) || new Date()),
  );
  const [extraMessage, setExtraMessage] = useState(
    isEditing ? initialOrder?.extra_message || "" : "",
  );
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [requestError, setRequestError] = useState("");

  useEffect(() => {
    lockModalScroll();
    return unlockModalScroll;
  }, []);

  useEffect(() => {
    if (!isCalendarOpen) return;

    const activeDate =
      calendarRef.current?.querySelector(
        'button[aria-pressed="true"]:not([disabled])',
      ) ||
      calendarRef.current?.querySelector(
        'button[aria-current="date"]:not([disabled])',
      ) ||
      calendarRef.current?.querySelector("button:not([disabled])");
    activeDate?.focus();
  }, [isCalendarOpen]);

  function toggleService(service) {
    setServices((currentServices) =>
      currentServices.includes(service)
        ? currentServices.filter((item) => item !== service)
        : [...currentServices, service],
    );
    setRequestError("");
  }

  const today = getTodayDate();
  const calendarDays = getCalendarDays(calendarMonth);
  const monthLabel = new Intl.DateTimeFormat(undefined, {
    month: "long",
    year: "numeric",
  }).format(calendarMonth);
  const selectedReadyDate = parseLocalDate(requestedReadyOn);
  const previousMonthEnd = new Date(
    calendarMonth.getFullYear(),
    calendarMonth.getMonth(),
    0,
  );
  const isPreviousMonthDisabled = formatLocalDate(previousMonthEnd) < today;

  function selectReadyDate(date) {
    setRequestedReadyOn(formatLocalDate(date));
    setCalendarMonth(startOfMonth(date));
    closeCalendar();
  }

  function closeCalendar() {
    setIsCalendarOpen(false);
    calendarTriggerRef.current?.focus();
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

  const pickupTitle = PICKUP_TITLES[isEditing ? "edit" : mode] || PICKUP_TITLES.new;

  async function handleSubmit(event) {
    event.preventDefault();
    if (isSubmitting) return;

    setIsSubmitting(true);
    setRequestError("");

    try {
      const orderData = {
        services,
        phone_number: phoneNumber.trim(),
        pickup_address: pickupAddress.trim(),
        extra_message: extraMessage.trim(),
        requested_ready_on: requestedReadyOn || null,
      };
      const order = isEditing
        ? await updateOrder(initialOrder.id, orderData)
        : await createOrder(orderData);
      if (isEditing) {
        onOrderUpdated(order);
      } else {
        onOrderCreated(order);
      }
    } catch (error) {
      console.error("Pickup request failed:", error);
      setRequestError(error.message);
    } finally {
      setIsSubmitting(false);
    }
  }

  let submitButtonText;
  if (isSubmitting) {
    submitButtonText = isEditing ? "Saving…" : "Requesting…";
  } else {
    submitButtonText = isEditing ? "Save changes" : "Request pickup";
  }

  return (
    <dialog
      open
      aria-modal="true"
      aria-labelledby="schedule-pickup-title"
      className="fixed inset-0 z-50 m-0 flex h-full w-full max-h-none max-w-none items-center justify-center border-0 bg-primary/55 p-3 backdrop-blur-sm sm:p-4"
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onKeyDown={(event) => {
        if (event.key === "Escape") onClose();
      }}
    >
      <button
        type="button"
        aria-label="Close schedule pickup dialog"
        className="absolute inset-0 size-full cursor-default"
        onClick={onClose}
      />
      <section className="relative z-10 max-h-[92vh] w-full max-w-3xl overflow-y-auto rounded-3xl border border-white/50 bg-cream text-primary shadow-2xl">
        <div className="sticky top-0 z-30 flex items-start justify-between gap-4 border-b border-ash bg-cream/95 px-5 py-4 backdrop-blur-sm sm:px-7 sm:py-5">
          <div className="flex min-w-0 items-start gap-3">
            <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-primary text-cream shadow-sm">
              <LuCalendarPlus size={19} aria-hidden="true" />
            </span>
            <div className="min-w-0">
              <p className="font-detail text-[10px] uppercase tracking-[0.16em] text-primary/55">
                {isEditing ? "Edit pickup request" : "Pickup details"}
              </p>
              <h2
                id="schedule-pickup-title"
                className="mt-1 font-display text-2xl leading-none sm:text-3xl"
              >
                {pickupTitle}
              </h2>
              <p className="mt-1.5 text-xs leading-5 text-primary/60">
                {isEditing
                  ? "Update your services, contact details, or timing."
                  : "Choose your services and pickup details."}
              </p>
              <span className="mt-2 inline-flex items-center gap-1.5 rounded-full bg-[#dce4d8] px-3 py-1 text-[10px] font-medium text-primary">
                <span
                  aria-hidden="true"
                  className="size-1.5 rounded-full bg-primary"
                />
                Free pickup &amp; delivery
              </span>
            </div>
          </div>
          <ModalCloseButton
            onClick={onClose}
            autoFocus
          />
        </div>

        <form onSubmit={handleSubmit}>
          <div className="space-y-5 px-5 py-5 sm:px-7 sm:py-6">
            <fieldset className="rounded-2xl border border-ash bg-white/60 p-4 sm:p-5">
              <legend className="w-full">
                <span className="flex items-center justify-between gap-3">
                  <span className="text-sm font-semibold text-primary">
                    What needs care? <span className="text-red-700">*</span>
                  </span>
                  <span className="shrink-0 rounded-full bg-primary/5 px-2.5 py-1 text-[10px] font-medium text-primary/65">
                    {services.length} selected
                  </span>
                </span>
              </legend>
              <p className="mt-1 text-xs text-primary/55">
                Select all services you need.
              </p>
              <div className="mt-3 grid gap-2 sm:grid-cols-2">
                {SERVICE_OPTIONS.map((service) => {
                  const checked = services.includes(service);

                  return (
                    <label
                      key={service}
                      className={`flex min-h-12 cursor-pointer items-center gap-3 rounded-xl border px-3 py-3 text-sm transition-colors focus-within:ring-2 focus-within:ring-primary/15 ${
                        checked
                          ? "border-primary/35 bg-primary/5 text-primary"
                          : "border-ash bg-white/70 text-primary/75 hover:border-primary/35 hover:bg-white"
                      }`}
                    >
                      <input
                        type="checkbox"
                        checked={checked}
                        onChange={() => toggleService(service)}
                        className="size-4 accent-primary"
                      />
                      {service}
                    </label>
                  );
                })}
              </div>
            </fieldset>

            <section className="rounded-2xl border border-ash bg-white/60 p-4 sm:p-5">
              <div className="mb-4">
                <h3 className="font-display text-xl leading-none text-primary">
                  Pickup details
                </h3>
                <p className="mt-1.5 text-xs leading-5 text-primary/55">
                  We’ll use these details to arrange your collection.
                </p>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <label className="block text-sm font-medium">
                  Phone number <span className="text-red-700">*</span>
                  <span className="mt-1 block text-xs font-normal leading-5 text-primary/55">
                    {profile?.phone_number?.trim()
                      ? "Defaults to your saved number. Changes apply to this pickup only."
                      : "This number will be saved to your profile for next time."}
                  </span>
                  <input
                    type="tel"
                    name="phone_number"
                    value={phoneNumber}
                    onChange={(event) => setPhoneNumber(event.target.value)}
                    required
                    maxLength={20}
                    autoComplete="tel"
                    placeholder="Your contact number"
                    className="mt-2 block h-11 w-full rounded-xl border border-ash bg-white px-3 text-sm font-normal text-primary placeholder:text-primary/45 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
                  />
                </label>
                <label className="block text-sm font-medium">
                  Pickup address <span className="text-red-700">*</span>
                  <span className="mt-1 block text-xs font-normal leading-5 text-primary/55">
                    {profile?.address?.trim()
                      ? "Defaults to your saved address. Changes apply to this pickup only."
                      : "This address will be saved to your profile for next time."}
                  </span>
                  <input
                    type="text"
                    name="pickup_address"
                    value={pickupAddress}
                    onChange={(event) => setPickupAddress(event.target.value)}
                    required
                    maxLength={128}
                    autoComplete="street-address"
                    placeholder="Where should we collect your laundry?"
                    className="mt-2 block h-11 w-full rounded-xl border border-ash bg-white px-3 text-sm font-normal text-primary placeholder:text-primary/45 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
                  />
                </label>
              </div>
            </section>

            <div className="rounded-2xl border border-ash bg-white/60 p-4 text-sm font-medium sm:p-5">
              <p id="requested-ready-label">
                Expected ready date{" "}
                <span className="font-normal text-primary/50">(optional)</span>
              </p>
              <p
                id="requested-ready-help"
                className="mt-1 text-xs font-normal leading-5 text-primary/55"
              >
                Tell us when you hope to have your laundry back. We’ll confirm
                the estimated date.
              </p>
              <button
                type="button"
                aria-label={
                  selectedReadyDate
                    ? `Expected ready date: ${new Intl.DateTimeFormat(undefined, {
                        dateStyle: "long",
                      }).format(selectedReadyDate)}`
                    : "Choose an expected ready date"
                }
                aria-describedby="requested-ready-help"
                aria-expanded={isCalendarOpen}
                aria-controls="requested-ready-calendar"
                aria-haspopup="dialog"
                ref={calendarTriggerRef}
                onClick={() => setIsCalendarOpen(true)}
                className="mt-3 flex h-12 w-full items-center justify-between gap-3 rounded-xl border border-ash bg-white px-3 text-left text-sm font-normal text-primary transition-colors hover:border-primary/40 focus:outline-none focus:ring-2 focus:ring-primary/30"
              >
                <span className={selectedReadyDate ? "" : "text-primary/45"}>
                  {selectedReadyDate
                    ? new Intl.DateTimeFormat(undefined, {
                        dateStyle: "short",
                      }).format(selectedReadyDate)
                    : "Select a date"}
                </span>
                <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-cream text-primary">
                  <LuCalendarDays size={17} aria-hidden="true" />
                </span>
              </button>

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
                    id="requested-ready-calendar"
                    ref={calendarRef}
                    aria-modal="true"
                    aria-labelledby="ready-calendar-title"
                    aria-describedby="ready-calendar-help"
                    onKeyDown={handleCalendarKeyDown}
                    className="relative z-10 max-h-[88vh] w-full max-w-sm overflow-y-auto rounded-3xl border border-white/60 bg-cream p-4 text-primary shadow-2xl sm:p-5"
                  >
                    <header className="flex items-start justify-between gap-3">
                      <div>
                        <p className="font-detail text-[10px] uppercase tracking-[0.16em] text-primary/50">
                          Choose a date
                        </p>
                        <h3
                          id="ready-calendar-title"
                          className="mt-1 font-display text-2xl leading-none"
                        >
                          Expected ready date
                        </h3>
                        <p
                          id="ready-calendar-help"
                          className="mt-1 text-xs text-primary/55"
                        >
                          Select today or a future date.
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={closeCalendar}
                        className="min-h-10 shrink-0 rounded-xl border border-ash bg-white px-3 text-xs font-medium text-primary transition-colors hover:bg-primary/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/35"
                      >
                        Close
                      </button>
                    </header>

                    <div className="mt-5 rounded-2xl border border-ash bg-white p-3 sm:p-4">
                      <div className="mb-3 flex items-center justify-between gap-3">
                        <button
                          type="button"
                          aria-label="Previous month"
                          disabled={isPreviousMonthDisabled}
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
                          className="flex size-10 items-center justify-center rounded-xl border border-ash bg-white text-primary transition-colors hover:bg-cream focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/35 disabled:cursor-not-allowed disabled:opacity-35"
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
                          className="flex size-10 items-center justify-center rounded-xl border border-ash bg-white text-primary transition-colors hover:bg-cream focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/35"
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

                          return (
                            <CalendarDayButton
                              key={dateValue}
                              date={date}
                              dateValue={dateValue}
                              isCurrentMonth={isCurrentMonth}
                              today={today}
                              requestedReadyOn={requestedReadyOn}
                              onClick={() => selectReadyDate(date)}
                            />
                          );
                        })}
                      </div>
                    </div>

                    <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-ash pt-4">
                      <p className="min-w-0 text-xs text-primary/60">
                        {selectedReadyDate
                          ? `Selected: ${new Intl.DateTimeFormat(undefined, {
                              dateStyle: "medium",
                            }).format(selectedReadyDate)}`
                          : "No date selected"}
                      </p>
                      <div className="flex items-center gap-2">
                        {requestedReadyOn && (
                          <button
                            type="button"
                            onClick={() => {
                              setRequestedReadyOn("");
                              closeCalendar();
                            }}
                            className="min-h-10 rounded-xl px-3 text-xs font-medium text-primary/70 transition-colors hover:bg-primary/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/35"
                          >
                            Clear date
                          </button>
                        )}
                        <button
                          type="button"
                          onClick={closeCalendar}
                          className="min-h-10 rounded-xl bg-primary px-4 text-xs font-medium text-cream transition-colors hover:bg-pine focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/35"
                        >
                          Done
                        </button>
                      </div>
                    </div>
                  </dialog>
                </div>
              )}
            </div>

            <label className="block rounded-2xl border border-ash bg-white/60 p-4 text-sm font-medium sm:p-5">
              Extra message{" "}
              <span className="font-normal text-primary/50">(optional)</span>
              <textarea
                name="extra_message"
                value={extraMessage}
                onChange={(event) => setExtraMessage(event.target.value)}
                maxLength={2000}
                rows={3}
                placeholder="Any instructions or details we should know?"
                className="mt-3 block w-full resize-y rounded-xl border border-ash bg-white px-3 py-2.5 text-sm font-normal text-primary placeholder:text-primary/45 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
              />
            </label>

            {requestError && (
              <p
                role="alert"
                className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800"
              >
                {requestError}
              </p>
            )}
          </div>
          <div className="sticky bottom-0 z-20 flex flex-col-reverse gap-2 border-t border-ash bg-cream/95 px-5 py-4 backdrop-blur-sm sm:flex-row sm:justify-end sm:px-7">
            <button
              type="button"
              onClick={onClose}
              className="inline-flex min-h-11 items-center justify-center rounded-full border border-ash px-5 py-2.5 text-sm font-medium text-primary transition-colors hover:bg-primary/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/35"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={
                isSubmitting ||
                services.length === 0 ||
                !phoneNumber.trim() ||
                !pickupAddress.trim()
              }
              className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-medium text-cream shadow-sm transition-colors hover:bg-pine hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/35 focus-visible:ring-offset-2 focus-visible:ring-offset-cream disabled:cursor-not-allowed disabled:opacity-50"
            >
              <LuCalendarPlus size={16} />
              {submitButtonText}
            </button>
          </div>
        </form>
      </section>
    </dialog>
  );
};

export default SchedulePickupModal;

function CalendarDayButton({
  date,
  dateValue,
  isCurrentMonth,
  today,
  requestedReadyOn,
  onClick,
}) {
  const isDisabled = !isCurrentMonth || dateValue < today;
  const isSelected = dateValue === requestedReadyOn;
  const isToday = dateValue === today;
  let dateColorClass = "cursor-default text-primary/20";

  if (isSelected) {
    dateColorClass = "bg-primary font-semibold text-cream shadow-sm";
  } else if (isCurrentMonth && !isDisabled) {
    dateColorClass = "text-primary hover:bg-cream focus-visible:bg-cream";
  } else if (isCurrentMonth) {
    dateColorClass = "cursor-default text-primary/30";
  }

  const todayClass =
    isToday && !isSelected
      ? "font-semibold ring-1 ring-inset ring-primary/30"
      : "";

  return (
    <button
      type="button"
      disabled={isDisabled}
      aria-label={new Intl.DateTimeFormat(undefined, {
        dateStyle: "full",
      }).format(date)}
      aria-pressed={isSelected}
      aria-current={isToday ? "date" : undefined}
      onClick={onClick}
      className={`relative mx-auto flex size-10 items-center justify-center rounded-xl text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/35 disabled:cursor-default ${dateColorClass} ${todayClass}`}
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
}

function getOrderServices(order) {
  if (Array.isArray(order?.services)) return order.services;
  return order?.service ? [order.service] : [];
}

function getTodayDate() {
  const today = new Date();
  const localDate = new Date(
    today.getTime() - today.getTimezoneOffset() * 60_000,
  );
  return localDate.toISOString().slice(0, 10);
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
