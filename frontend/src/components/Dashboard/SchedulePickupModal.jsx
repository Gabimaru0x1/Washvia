import { useEffect, useState } from "react";
import { LuCalendarPlus } from "react-icons/lu";
import { createOrder } from "../../services/orders";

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

const SchedulePickupModal = ({ profile, onClose, onOrderCreated }) => {
  const [services, setServices] = useState([]);
  const [phoneNumber, setPhoneNumber] = useState(profile?.phone_number || "");
  const [pickupAddress, setPickupAddress] = useState(profile?.address || "");
  const [extraMessage, setExtraMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [requestError, setRequestError] = useState("");

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, []);

  function toggleService(service) {
    setServices((currentServices) =>
      currentServices.includes(service)
        ? currentServices.filter((item) => item !== service)
        : [...currentServices, service],
    );
    setRequestError("");
  }

  async function handleSubmit(event) {
    event.preventDefault();
    if (isSubmitting) return;

    setIsSubmitting(true);
    setRequestError("");

    try {
      const order = await createOrder({
        services,
        phone_number: phoneNumber.trim(),
        pickup_address: pickupAddress.trim(),
        extra_message: extraMessage.trim(),
      });
      onOrderCreated(order);
    } catch (error) {
      console.error("Pickup request failed:", error);
      setRequestError(error.message);
    } finally {
      setIsSubmitting(false);
    }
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
              Pickup request
            </p>
            <h2
              id="schedule-pickup-title"
              className="mt-1 font-display text-3xl leading-none sm:text-4xl"
            >
              Schedule a pickup
            </h2>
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
              {isSubmitting ? "Requesting…" : "Request pickup"}
            </button>
          </div>
        </form>
      </section>
    </dialog>
  );
};

export default SchedulePickupModal;
