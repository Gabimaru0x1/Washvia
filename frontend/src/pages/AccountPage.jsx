import { useState } from "react";
import { LuMapPin, LuMail, LuPhone, LuUserRound } from "react-icons/lu";
import { useOutletContext } from "react-router-dom";
import TopBar from "../components/Dashboard/TopBar";
import { updateCurrentUserProfile } from "../services/users";

const AccountPage = () => {
  const {
    profile,
    userName,
    onProfileUpdated,
    onShowSuccessMessage,
  } = useOutletContext();
  const [phoneNumber, setPhoneNumber] = useState(profile?.phone_number || "");
  const [address, setAddress] = useState(profile?.address || "");
  const [isSaving, setIsSaving] = useState(false);
  const [saveError, setSaveError] = useState("");

  const fullName = [profile?.first_name, profile?.last_name]
    .filter(Boolean)
    .join(" ");

  const details = [
    { Icon: LuUserRound, label: "Name", value: fullName || userName },
    { Icon: LuMail, label: "Email address", value: profile?.email },
  ];

  async function handleSubmit(event) {
    event.preventDefault();
    if (isSaving) return;

    setIsSaving(true);
    setSaveError("");

    try {
      const updatedProfile = await updateCurrentUserProfile({
        phone_number: phoneNumber.trim(),
        address: address.trim(),
      });
      setPhoneNumber(updatedProfile.phone_number || "");
      setAddress(updatedProfile.address || "");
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
            <p className="mt-2 text-sm text-primary/60">Personal account</p>
          </div>
        </div>

        <dl className="grid gap-px bg-ash sm:grid-cols-2">
          {details.map(({ Icon, label, value }) => (
            <div key={label} className="bg-cream/70 px-5 py-5 sm:px-7">
              <dt className="flex items-center gap-2 text-xs font-medium text-primary/55">
                <Icon size={15} strokeWidth={1.7} />
                {label}
              </dt>
              <dd className="mt-2 wrap-break-word text-sm text-primary">
                {value || "Not provided"}
              </dd>
            </div>
          ))}
        </dl>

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
