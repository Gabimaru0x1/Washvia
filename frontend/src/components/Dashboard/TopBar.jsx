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
        <p className="mb-3 inline-flex items-center gap-2 rounded-full border border-primary/15 bg-cream/75 px-3 py-1.5 font-detail text-[10px] uppercase tracking-[0.16em] text-primary/70">
          <span
            aria-hidden="true"
            className="size-1.5 shrink-0 rounded-full bg-[#ff7a68] ring-2 ring-cream"
          />
          {eyebrow || today}
        </p>
        <h1 className="font-subtitle text-[clamp(2.5rem,5vw,4rem)] font-black leading-[0.92] tracking-[-0.06em] text-primary">
          {titleText}
        </h1>
        {/* {(description || !title) && (
          <p className="mt-2 max-w-xl text-sm leading-6 text-primary/75 sm:text-base">
            {description || "Your laundry is in good hands."}
          </p>
        )} */}
      </div>

      {showScheduleButton && (
        <button
          type="button"
          onClick={onSchedulePickup}
          className="group relative z-10 inline-flex min-h-12 w-full shrink-0 items-center justify-center gap-3 rounded-full border-2 border-primary bg-[#ff7a68] px-5 py-2.5 text-sm font-semibold text-primary shadow-[3px_3px_0_#173f3b] transition-transform hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40 focus-visible:ring-offset-2 sm:w-auto"
        >
          <span className="flex size-8 items-center justify-center rounded-full bg-cream/50 transition-colors group-hover:bg-cream/70">
            <LuCalendarPlus size={17} aria-hidden="true" />
          </span>
          <span>Request a pickup</span>
        </button>
      )}
    </header>
  );
};

export default TopBar;
