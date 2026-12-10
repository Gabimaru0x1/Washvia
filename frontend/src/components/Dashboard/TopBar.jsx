import { LuCalendarPlus } from "react-icons/lu";

const TopBar = ({
  userName,
  title,
  eyebrow,
  description,
  showScheduleButton = true,
  onSchedulePickup,
}) => {
  const now = new Date();
  const today = new Intl.DateTimeFormat("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric",
  }).format(now);
  const hour = now.getHours();
  let greeting;
  if (hour < 12) {
    greeting = "Good morning";
  } else if (hour < 17) {
    greeting = "Good afternoon";
  } else {
    greeting = "Good evening";
  }

  let titleText = title;
  if (!titleText) {
    titleText = greeting;
    if (userName) {
      titleText += `, ${userName}`;
    }
    titleText += ".";
  }

  return (
    <header className="flex flex-col gap-5 border-b border-ash/80 pb-6 sm:flex-row sm:items-end sm:justify-between sm:gap-8">
      <div className="min-w-0">
        <p className="mb-1 flex items-center gap-1.5 font-detail text-[10px] uppercase tracking-[0.18em] text-primary/55">
          <span
            aria-hidden="true"
            className="size-1.5 shrink-0 rounded-full bg-[#72cfc1] ring-2 ring-cream"
          />
          {eyebrow || today}
        </p>
        <h1 className="font-display text-4xl leading-[0.98] tracking-tight text-primary sm:text-5xl lg:text-[3.5rem]">
          {titleText}
        </h1>
        {/* <p className="max-w-xl text-sm leading-6 text-primary/65">
          {description || "Your laundry is in good hands."}
        </p> */}
      </div>

      {showScheduleButton && (
        <button
          type="button"
          onClick={onSchedulePickup}
          className="group inline-flex min-h-12 w-full shrink-0 items-center justify-center gap-3 rounded-xl border-2 border-primary bg-[#ff7a68] px-4 py-2.5 text-sm font-semibold text-primary shadow-[3px_3px_0_#173f3b] transition-transform hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40 focus-visible:ring-offset-2 sm:w-auto"
        >
          <span className="flex size-8 items-center justify-center rounded-lg bg-cream/50 transition-colors group-hover:bg-cream/70">
            <LuCalendarPlus size={17} aria-hidden="true" />
          </span>
          <span>Request A Pickup</span>
        </button>
      )}
    </header>
  );
};

export default TopBar;
