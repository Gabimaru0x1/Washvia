import { LuMapPin, LuMail, LuPhone, LuUserRound } from "react-icons/lu";
import { useOutletContext } from "react-router-dom";
import TopBar from "../components/Dashboard/TopBar";

const AccountPage = () => {
  const { profile, userName } = useOutletContext();
  const fullName = [profile?.first_name, profile?.last_name]
    .filter(Boolean)
    .join(" ");

  const details = [
    { Icon: LuUserRound, label: "Name", value: fullName || userName },
    { Icon: LuMail, label: "Email address", value: profile?.email },
    { Icon: LuPhone, label: "Phone number", value: profile?.phone_number },
    { Icon: LuMapPin, label: "Pickup address", value: profile?.address },
  ];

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
      </section>

    </div>
  );
};

export default AccountPage;
