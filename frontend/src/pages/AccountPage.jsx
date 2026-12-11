import { useState } from "react";
import { LuMapPin, LuMessageCircle, LuPhone } from "react-icons/lu";
import { useOutletContext } from "react-router-dom";
import TopBar from "../components/Dashboard/TopBar";
import { updateCurrentUserProfile } from "../services/users";
import { capitalizeName } from "../utils/capitalizeName.js";

const AccountPage = () => {
  const {
    profile,
    userName,
    onProfileUpdated,
    onShowSuccessMessage,
  } = useOutletContext();
  const [phoneNumber, setPhoneNumber] = useState(profile?.phone_number || "");
  const [address, setAddress] = useState(profile?.address || "");
  const [emailOrderUpdates, setEmailOrderUpdates] = useState(
    profile?.email_order_updates ?? false,
  );
  const [smsOrderUpdates, setSmsOrderUpdates] = useState(
    profile?.sms_order_updates ?? false,
  );
  const [whatsappOrderUpdates, setWhatsappOrderUpdates] = useState(
    profile?.whatsapp_order_updates ?? false,
  );
  const [isSaving, setIsSaving] = useState(false);
  const [saveError, setSaveError] = useState("");

  const fullName = capitalizeName(
    [profile?.first_name, profile?.last_name].filter(Boolean).join(" "),
  );
  const hasEmail = Boolean(profile?.email);
  const hasPhoneNumber = Boolean(phoneNumber.trim());
  const isPhoneNumberError =
    saveError.toLowerCase().includes("phone_number") ||
    saveError.toLowerCase().includes("phone number");

  async function handleSubmit(event) {
    event.preventDefault();
    if (isSaving) return;

    setIsSaving(true);
    setSaveError("");

    try {
      const updatedProfile = await updateCurrentUserProfile({
        phone_number: phoneNumber.trim(),
        address: address.trim(),
        email_order_updates: emailOrderUpdates,
        sms_order_updates: smsOrderUpdates,
        whatsapp_order_updates: whatsappOrderUpdates,
      });
      setPhoneNumber(updatedProfile.phone_number || "");
      setAddress(updatedProfile.address || "");
      setEmailOrderUpdates(updatedProfile.email_order_updates);
      setSmsOrderUpdates(updatedProfile.sms_order_updates);
      setWhatsappOrderUpdates(updatedProfile.whatsapp_order_updates);
      onProfileUpdated(updatedProfile);
      onShowSuccessMessage("Your profile has been updated.");
    } catch (error) {
      console.error("Profile update failed:", error);
      setSaveError(error.message);
    } finally {
      setIsSaving(false);
    }
  }

  return (
    <div className="min-w-0 py-2 lg:py-1">
      <TopBar
        title="Your account"
        description="The details connected to your Washvia account."
        showScheduleButton={false}
      />

      <section className="mt-6 flex items-center gap-4 rounded-[1.75rem] border-2 border-primary bg-[#173f3b] p-5 text-cream shadow-[5px_5px_0_rgba(23,63,59,0.16)] sm:gap-5 sm:p-6">
        <span className="flex size-14 shrink-0 items-center justify-center rounded-full border-2 border-primary bg-[#ffcf4a] font-display text-3xl text-primary shadow-[2px_2px_0_rgba(23,63,59,0.5)] sm:size-16">
          {userName?.charAt(0)?.toUpperCase() || "W"}
        </span>
        <div className="min-w-0">
          {/* <p className="font-detail text-[10px] uppercase tracking-[0.18em] text-cream/65">
            Profile
          </p> */}
          <h2 className="mt-1 wrap-break-words font-subtitle text-3xl font-black leading-tight tracking-[-0.04em] sm:text-4xl">
            {fullName || userName || "Your profile"}
          </h2>
          <p className="mt-1 truncate text-sm text-cream/75">
            {profile?.email || "Email not provided"}
          </p>
        </div>
      </section>

      <form onSubmit={handleSubmit} className="mt-5">
        <div className="grid gap-5 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
          <section className="rounded-[1.75rem] border-2 border-primary bg-white p-5 shadow-[5px_5px_0_rgba(23,63,59,0.12)] sm:p-6">
            <div>
              {/* <p className="font-detail text-[10px] uppercase tracking-[0.16em] text-primary/55">
                Keep your details current
              </p> */}
              <h2 className="font-subtitle text-2xl font-black leading-none text-primary">
                Contact details
              </h2>
              <p className="mt-1 text-sm text-primary/65">
                We use these details for pickup and delivery.
              </p>
            </div>

            <div className="mt-5 grid gap-4">
              <label className="block text-sm font-medium text-primary">
                <span className="flex items-center gap-2">
                  <LuPhone size={15} strokeWidth={1.7} aria-hidden="true" />
                  Phone number
                </span>
                <div
                  className={`relative ${
                    isPhoneNumberError ? "mt-12" : "mt-2"
                  }`}
                >
                  <input
                    type="tel"
                    name="phone_number"
                    value={phoneNumber}
                    onChange={(event) => {
                      setPhoneNumber(event.target.value);
                      setSaveError("");
                    }}
                    maxLength={20}
                    autoComplete="tel"
                    aria-invalid={isPhoneNumberError}
                    aria-describedby={
                      isPhoneNumberError ? "profile-phone-error" : undefined
                    }
                    className={`block h-11 w-full rounded-xl border-2 bg-[#fffdf7] px-3 text-sm font-normal text-primary transition-colors focus:outline-none focus:ring-2 ${
                      isPhoneNumberError
                        ? "border-red-600 focus:border-red-700 focus:ring-red-200"
                        : "border-primary/15 focus:border-primary focus:ring-primary/15"
                    }`}
                  />
                  {isPhoneNumberError && (
                    <span
                      id="profile-phone-error"
                      role="alert"
                      className="absolute bottom-full left-0 z-20 mb-1 w-full rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-xs font-medium leading-5 text-red-800 shadow-md"
                    >
                      {saveError}
                    </span>
                  )}
                </div>
              </label>
              <label className="block text-sm font-medium text-primary">
                <span className="flex items-center gap-2">
                  <LuMapPin size={15} strokeWidth={1.7} aria-hidden="true" />
                  Pickup address
                </span>
                <input
                  type="text"
                  name="address"
                  value={address}
                  onChange={(event) => {
                    setAddress(event.target.value);
                    setSaveError("");
                  }}
                  maxLength={256}
                  autoComplete="street-address"
                  className="mt-2 block h-11 w-full rounded-xl border-2 border-primary/15 bg-[#fffdf7] px-3 text-sm font-normal text-primary transition-colors focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/15"
                />
              </label>
            </div>
          </section>

          <fieldset className="min-w-0 rounded-[1.75rem] border-2 border-primary bg-white p-5 shadow-[5px_5px_0_rgba(23,63,59,0.12)] sm:p-6">
            <legend className="sr-only">Order updates</legend>
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                {/* <p className="font-detail text-[10px] uppercase tracking-[0.16em] text-primary/55">
                  Stay informed
                </p> */}
                <h2 className="font-subtitle text-2xl font-black leading-none text-primary">
                  Wash updates
                </h2>
              </div>
              <span className="rounded-full border border-primary/15 bg-[#ffcf4a]/65 px-3 py-1.5 text-[11px] font-medium text-primary">
                Preferences
              </span>
            </div>
            <p className="mt- text-sm leading- text-primary/65">
              Choose your preferred channels.
            </p>

            <div className="mt-5 grid gap-3 sm:grid-cols-2 xl:grid-cols-1 2xl:grid-cols-3">
              <label
                className={`flex min-h-20 items-start gap-3 rounded-xl border border-primary/15 bg-[#fffdf7] p-4 ${
                  hasEmail
                    ? "cursor-pointer transition-colors hover:border-primary/35 hover:bg-white focus-within:ring-2 focus-within:ring-primary/15"
                    : "cursor-not-allowed opacity-60"
                }`}
              >
                <input
                  type="checkbox"
                  aria-label="Email updates"
                  checked={emailOrderUpdates}
                  onChange={(event) => {
                    setEmailOrderUpdates(event.target.checked);
                    setSaveError("");
                  }}
                  disabled={!hasEmail}
                  className="mt-0.5 size-4 shrink-0 accent-primary"
                />
                <span className="min-w-0">
                  <span className="block font-medium text-primary">
                    Email updates
                  </span>
                  <span className="mt-1 block wrap-break-words text-xs leading-5 text-primary/65">
                    {profile?.email || "Add an email address to your account."}
                  </span>
                </span>
              </label>
              <label
                className={`flex min-h-20 items-start gap-3 rounded-xl border border-primary/15 bg-[#fffdf7] p-4 ${
                  hasPhoneNumber
                    ? "cursor-pointer transition-colors hover:border-primary/35 hover:bg-white focus-within:ring-2 focus-within:ring-primary/15"
                    : "cursor-not-allowed opacity-60"
                }`}
              >
                <input
                  type="checkbox"
                  aria-label="SMS updates"
                  checked={smsOrderUpdates}
                  onChange={(event) => {
                    setSmsOrderUpdates(event.target.checked);
                    setSaveError("");
                  }}
                  disabled={!hasPhoneNumber}
                  className="mt-0.5 size-4 shrink-0 accent-primary"
                />
                <span className="min-w-0">
                  <span className="block font-medium text-primary">
                    SMS updates
                  </span>
                  <span className="mt-1 block wrap-break-words text-xs leading-5 text-primary/65">
                    {phoneNumber.trim() || "Add a phone number to your account."}
                  </span>
                </span>
              </label>
              <label
                className={`flex min-h-20 items-start gap-3 rounded-xl border border-primary/15 bg-[#fffdf7] p-4 ${
                  hasPhoneNumber
                    ? "cursor-pointer transition-colors hover:border-primary/35 hover:bg-white focus-within:ring-2 focus-within:ring-primary/15"
                    : "cursor-not-allowed opacity-60"
                }`}
              >
                <input
                  type="checkbox"
                  aria-label="WhatsApp updates"
                  checked={whatsappOrderUpdates}
                  onChange={(event) => {
                    setWhatsappOrderUpdates(event.target.checked);
                    setSaveError("");
                  }}
                  disabled={!hasPhoneNumber}
                  className="mt-0.5 size-4 shrink-0 accent-primary"
                />
                <span className="min-w-0">
                  <span className="flex items-center gap-2 font-medium text-primary">
                    <LuMessageCircle
                      size={15}
                      strokeWidth={1.7}
                      aria-hidden="true"
                    />
                    WhatsApp updates
                  </span>
                  <span className="mt-1 block wrap-break-words text-xs leading-5 text-primary/65">
                    {phoneNumber.trim() || "Add a phone number to your account."}
                  </span>
                </span>
              </label>
            </div>
          </fieldset>
        </div>

        <div className="mt-5 flex flex-col gap-3 border-t border-ash pt-4 sm:flex-row sm:items-center sm:justify-between">
          {saveError && !isPhoneNumberError ? (
            <p role="alert" className="text-sm text-red-800">
              {saveError}
            </p>
          ) : (
            <p className="text-xs text-primary/55">
              Your preferences are saved with your contact details.
            </p>
          )}
          <button
            type="submit"
            disabled={isSaving}
            className="inline-flex min-h-11 w-full items-center justify-center rounded-full border-2 border-primary bg-[#ff7a68] px-6 py-2.5 text-sm font-semibold text-primary shadow-[3px_3px_0_#173f3b] transition-transform hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-50 sm:w-auto"
          >
            {isSaving ? "Saving…" : "Save changes"}
          </button>
        </div>
      </form>
    </div>
  );
};

export default AccountPage;
