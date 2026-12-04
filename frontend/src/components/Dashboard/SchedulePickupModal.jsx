import { useEffect, useRef, useState } from "react";
import {
  LuCalendarDays,
  LuCalendarPlus,
  LuChevronLeft,
  LuChevronRight,
} from "react-icons/lu";
import { createOrder, updateOrder } from "../../services/orders";
import ModalCloseButton from "../ModalCloseButton";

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
  const [calendarMonth, setCalendarMonth] = useState(() =>
    startOfMonth(parseLocalDate(requestedReadyOn) || new Date()),
  );
  const [extraMessage, setExtraMessage] = useState(
    isEditing ? initialOrder?.extra_message || "" : "",
  );
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [requestError, setRequestError] = useState("");

  useEffect(() => {
    const previousBodyOverflow = document.body.style.overflow;
    const previousDocumentOverflow = document.documentElement.style.overflow;
    document.body.style.overflow = "hidden";
    document.documentElement.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previousBodyOverflow;
      document.documentElement.style.overflow = previousDocumentOverflow;
    };
  }, []);

  useEffect(() => {
    if (!isCalendarOpen) return;

    function handleOutsidePointerDown(event) {
      if (!calendarRef.current?.contains(event.target)) {
        setIsCalendarOpen(false);
      }
    }

    document.addEventListener("pointerdown", handleOutsidePointerDown);
    return () =>
      document.removeEventListener("pointerdown", handleOutsidePointerDown);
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
    setIsCalendarOpen(false);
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
      className="fixed inset-0 z-50 m-0 flex h-full w-full max-h-none max-w-none items-center justify-center border-0 bg-primary/55 p-4 backdrop-blur-sm"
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
      <section className="relative z-10 max-h-[92vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-cream p-5 text-primary shadow-2xl sm:p-7">
        <div className="flex items-start justify-between gap-4 border-b border-ash pb-5">
          <div>
            <p className="font-detail text-[10px] uppercase tracking-[0.18em] text-primary/55">
              {isEditing ? "Edit pickup request............." : "Request a pickup"}
            </p>
            <h2
              id="schedule-pickup-title"
              className="mt-1 font-display text-3xl leading-none sm:text-4xl"
            >
              {pickupTitle}
            </h2>
          </div>
          <ModalCloseButton
            onClick={onClose}
            autoFocus
          />
        </div>

        <form onSubmit={handleSubmit} className="mt-5 space-y-5">
          <fieldset>
            <legend className="text-sm font-medium">
              What needs care? <span className="text-red-700">*</span>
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
                    className={`flex cursor-pointer items-center gap-3 rounded-xl border px-3 py-3 text-sm transition-colors ${
                      checked
                        ? "border-primary bg-primary/5 text-primary"
                        : "border-ash bg-white/40 text-primary/75 hover:border-primary/40"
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

          <div className="grid gap-4 sm:grid-cols-2">
            <label className="block text-sm font-medium">
              Phone number <span className="text-red-700">*</span>
              <span className="mt-1 block text-xs font-normal text-primary/55">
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
                className="mt-2 block h-11 w-full rounded-xl border border-ash bg-white px-3 text-sm font-normal text-primary placeholder:text-primary/45 focus:outline-none focus:ring-2 focus:ring-primary/30"
              />
            </label>
            <label className="block text-sm font-medium">
              Pickup address <span className="text-red-700">*</span>
              <span className="mt-1 block text-xs font-normal text-primary/55">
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
                className="mt-2 block h-11 w-full rounded-xl border border-ash bg-white px-3 text-sm font-normal text-primary placeholder:text-primary/45 focus:outline-none focus:ring-2 focus:ring-primary/30"
              />
            </label>
          </div>

          <div
            ref={calendarRef}
            className="relative block text-sm font-medium"
          >
            <p id="requested-ready-label">
              Expected ready date{" "}
              <span className="font-normal text-primary/50">(optional)</span>
            </p>
            <p
              id="requested-ready-help"
              className="mt-1 text-xs font-normal text-primary/55"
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
              onClick={() => setIsCalendarOpen((isOpen) => !isOpen)}
              className="mt-2 flex h-11 w-full items-center justify-between gap-3 rounded-xl border border-ash bg-white px-3 text-left text-sm font-normal text-primary transition-colors hover:border-primary/40 focus:outline-none focus:ring-2 focus:ring-primary/30"
            >
              <span className={selectedReadyDate ? "" : "text-primary/45"}>
                {selectedReadyDate
                  ? new Intl.DateTimeFormat(undefined, {
                      dateStyle: "short",
                    }).format(selectedReadyDate)
                  : "Select a date"}
              </span>
              <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-primary/8 text-primary">
                <LuCalendarDays size={17} aria-hidden="true" />
              </span>
            </button>

            {isCalendarOpen && (
              <fieldset
                id="requested-ready-calendar"
                aria-label={`Choose a date in ${monthLabel}`}
                className="absolute bottom-full left-0 z-20 mb-2 min-w-0 w-full max-w-xs rounded-2xl border border-ash bg-white p-3 shadow-xl shadow-primary/10 sm:p-4"
              >
                <div className="mb-3 flex items-center justify-between">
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
                    className="flex size-9 items-center justify-center rounded-full border border-ash text-primary transition-colors hover:bg-cream disabled:cursor-not-allowed disabled:opacity-30"
                  >
                    <LuChevronLeft size={17} aria-hidden="true" />
                  </button>
                  <p aria-live="polite" className="font-display text-lg">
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
                    className="flex size-9 items-center justify-center rounded-full border border-ash text-primary transition-colors hover:bg-cream"
                  >
                    <LuChevronRight size={17} aria-hidden="true" />
                  </button>
                </div>
                <div className="grid grid-cols-7 gap-1 text-center">
                  {["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"].map(
                    (weekday) => (
                      <span
                        key={weekday}
                        aria-hidden="true"
                        className="py-2 text-[10px] font-medium uppercase tracking-wide text-primary/45"
                      >
                        {weekday}
                      </span>
                    ),
                  )}
                  {calendarDays.map((date) => {
                    const dateValue = formatLocalDate(date);
                    const isCurrentMonth =
                      date.getMonth() === calendarMonth.getMonth();
                    const isDisabled = !isCurrentMonth || dateValue < today;
                    const isSelected = dateValue === requestedReadyOn;
                    const isToday = dateValue === today;
                    let dateColorClass = "text-primary/20";
                    if (isSelected) {
                      dateColorClass = "bg-primary font-semibold text-cream";
                    } else if (isCurrentMonth) {
                      dateColorClass = "text-primary hover:bg-cream";
                    }

                    return (
                      <button
                        key={dateValue}
                        type="button"
                        disabled={isDisabled}
                        aria-label={new Intl.DateTimeFormat(undefined, {
                          dateStyle: "full",
                        }).format(date)}
                        aria-pressed={isSelected}
                        onClick={() => selectReadyDate(date)}
                        className={`relative mx-auto flex size-9 items-center justify-center rounded-full text-sm transition-colors focus:outline-none focus:ring-2 focus:ring-primary/30 disabled:cursor-default ${
                          dateColorClass
                        } ${isToday && !isSelected ? "font-semibold ring-1 ring-primary/30" : ""}`}
                      >
                        {date.getDate()}
                      </button>
                    );
                  })}
                </div>
                <div className="mt-3 flex items-center justify-between border-t border-ash pt-3">
                  <span className="text-xs text-primary/50">
                    Pick a date from today onward
                  </span>
                  {requestedReadyOn && (
                    <button
                      type="button"
                      onClick={() => {
                        setRequestedReadyOn("");
                        setIsCalendarOpen(false);
                      }}
                      className="text-xs font-medium text-primary underline decoration-primary/30 underline-offset-2 hover:decoration-primary"
                    >
                      Clear date
                    </button>
                  )}
                </div>
              </fieldset>
            )}
          </div>

          <label className="block text-sm font-medium">
            Extra message{" "}
            <span className="font-normal text-primary/50">(optional)</span>
            <textarea
              name="extra_message"
              value={extraMessage}
              onChange={(event) => setExtraMessage(event.target.value)}
              maxLength={2000}
              rows={3}
              placeholder="Any instructions or details we should know?"
              className="mt-2 block w-full resize-y rounded-xl border border-ash bg-white px-3 py-2.5 text-sm font-normal text-primary placeholder:text-primary/45 focus:outline-none focus:ring-2 focus:ring-primary/30"
            />
          </label>

          {requestError && (
            <p role="alert" className="text-sm text-red-800">
              {requestError}
            </p>
          )}
          <div className="flex justify-end border-t border-ash pt-4">
            <button
              type="submit"
              disabled={
                isSubmitting ||
                services.length === 0 ||
                !phoneNumber.trim() ||
                !pickupAddress.trim()
              }
              className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-medium text-cream transition-colors hover:bg-pine disabled:cursor-not-allowed disabled:opacity-50"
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
