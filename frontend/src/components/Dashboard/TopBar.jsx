import { LuCalendarPlus } from "react-icons/lu";

const TopBar = ({
  userName,
  title,
  eyebrow,
  description,
  showScheduleButton = true,
  onSchedulePickup,
}) => {
  const today = new Intl.DateTimeFormat("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric",
  }).format(new Date());

  return (
    <header className="flex flex-col gap-5 border-b border-ash pb-5 sm:flex-row sm:items-end sm:justify-between">
      <div>
        <p className="mb-2 font-detail text-[10px] uppercase tracking-[0.18em] text-primary/55">
          {eyebrow || today}
        </p>
        <h1 className="font-display text-4xl leading-none tracking-tight text-primary sm:text-5xl">
          {title || (userName ? `Good morning, ${userName}.` : "Good morning.")}
        </h1>
        <p className="mt-2 text-sm text-primary/65">
          {description || "Your laundry is in good hands."}
        </p>
      </div>

      {showScheduleButton && (
        <div className="flex items-center">
          <button
            type="button"
            onClick={onSchedulePickup}
            className="flex shrink-0 items-center gap-2 rounded-full bg-primary px-4 py-3 text-sm font-medium text-cream transition-colors hover:bg-pine"
          >
            <LuCalendarPlus size={16} />
            <span>Schedule a pickup</span>
          </button>
        </div>
      )}
    </header>
  );
};

export default TopBar;
