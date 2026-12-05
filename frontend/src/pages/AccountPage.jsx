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
        eyebrow="PROFILE"
        description="The details connected to your Washvia account."
        showScheduleButton={false}
      />

      <section className="mt-7 overflow-hidden rounded-2xl border border-ash bg-white/45">
        <div className="flex items-center gap-4 border-b border-ash px-5 py-6 sm:px-7">
          <span className="flex size-14 items-center justify-center rounded-full bg-primary font-display text-3xl text-cream">
            {userName?.charAt(0)?.toUpperCase() || "W"}
          </span>
          <div>
            <p className="font-display text-3xl leading-none text-primary">
              {fullName || userName || "Your profile"}
            </p>
            <p className="mt-2 text-sm text-primary/60">
              {profile?.email || "Email not provided"}
            </p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="p-5 sm:p-7">
          <h2 className="font-display text-2xl text-primary">
            Contact details
          </h2>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            <label className="block text-sm font-medium text-primary">
              <span className="flex items-center gap-2">
                <LuPhone size={15} strokeWidth={1.7} />
                Phone number
              </span>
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
                className="mt-2 block h-11 w-full rounded-xl border border-ash bg-white px-3 text-sm font-normal text-primary focus:outline-none focus:ring-2 focus:ring-primary/30"
              />
            </label>
            <label className="block text-sm font-medium text-primary">
              <span className="flex items-center gap-2">
                <LuMapPin size={15} strokeWidth={1.7} />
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
                className="mt-2 block h-11 w-full rounded-xl border border-ash bg-white px-3 text-sm font-normal text-primary focus:outline-none focus:ring-2 focus:ring-primary/30"
              />
            </label>
          </div>

          <fieldset className="mt-7 border-t border-ash pt-5">
            <legend className="font-display text-2xl text-primary">
              Order updates
            </legend>
            <p className="mt-1 text-sm leading-5 text-primary/60">
              Save your preferences for status updates. Email, SMS and WhatsApp
              delivery aren’t enabled yet.
            </p>
            <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              <label className="flex items-start gap-3 rounded-xl border border-ash bg-white/40 p-4 text-sm">
                <input
                  type="checkbox"
                  checked={emailOrderUpdates}
                  onChange={(event) => {
                    setEmailOrderUpdates(event.target.checked);
                    setSaveError("");
                  }}
                  disabled={!profile?.email}
                  className="mt-0.5 size-4 shrink-0 accent-primary"
                />
                <span>
                  <span className="block font-medium text-primary">
                    Email updates
                  </span>
                  <span className="mt-1 block text-xs leading-5 text-primary/60">
                    {profile?.email || "Add an email address to your account."}
                  </span>
                </span>
              </label>
              <label className="flex items-start gap-3 rounded-xl border border-ash bg-white/40 p-4 text-sm">
                <input
                  type="checkbox"
                  checked={smsOrderUpdates}
                  onChange={(event) => {
                    setSmsOrderUpdates(event.target.checked);
                    setSaveError("");
                  }}
                  disabled={!phoneNumber.trim()}
                  className="mt-0.5 size-4 shrink-0 accent-primary"
                />
                <span>
                  <span className="block font-medium text-primary">
                    SMS updates
                  </span>
                  <span className="mt-1 block text-xs leading-5 text-primary/60">
                    {phoneNumber.trim() || "Add a phone number to your account."}
                  </span>
                </span>
              </label>
              <label className="flex items-start gap-3 rounded-xl border border-ash bg-white/40 p-4 text-sm">
                <input
                  type="checkbox"
                  checked={whatsappOrderUpdates}
                  onChange={(event) => {
                    setWhatsappOrderUpdates(event.target.checked);
                    setSaveError("");
                  }}
                  disabled={!phoneNumber.trim()}
                  className="mt-0.5 size-4 shrink-0 accent-primary"
                />
                <span>
                  <span className="flex items-center gap-2 font-medium text-primary">
                    <LuMessageCircle size={15} strokeWidth={1.7} />
                    WhatsApp updates
                  </span>
                  <span className="mt-1 block text-xs leading-5 text-primary/60">
                    {phoneNumber.trim() || "Add a phone number to your account."}
                  </span>
                </span>
              </label>
            </div>
          </fieldset>

          {saveError && (
            <p role="alert" className="mt-4 text-sm text-red-800">
              {saveError}
            </p>
          )}
          <div className="mt-5 flex justify-end border-t border-ash pt-4">
            <button
              type="submit"
              disabled={isSaving}
              className="inline-flex min-h-11 items-center justify-center rounded-full bg-primary px-5 py-2.5 text-sm font-medium text-cream transition-colors hover:bg-pine disabled:cursor-not-allowed disabled:opacity-50"
            >
              {isSaving ? "Saving…" : "Save changes"}
            </button>
          </div>
        </form>
      </section>
    </div>
  );
};

export default AccountPage;
