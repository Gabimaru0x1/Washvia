import { useHomeAction } from "./useOpenSignup";
import { LuArrowRight } from "react-icons/lu";

const StartSection = ({ authStatus }) => {
  const schedulePickup = useHomeAction(authStatus, "pickup");

  return (
    <section className="flex min-h-[70vh] items-center bg-[#b8c5ac] px-5 py-12 sm:px-9 sm:py-16 lg:px-14">
      <div className="mx-auto grid w-full max-w-7xl gap-8 md:grid-cols-[1fr_auto] md:items-center">
        <div>
          <p className="font-detail text-[10.5px] uppercase tracking-[0.18em] text-primary/65">
            A little more space in your day
          </p>
          <h2 className="mt-4 max-w-3xl font-display text-5xl leading-[0.9] sm:text-7xl">
            Let us take laundry from here.
          </h2>
        </div>
        <button
          type="button"
          onClick={schedulePickup}
          disabled={authStatus === "checking"}
          className="inline-flex w-fit items-center gap-3 rounded-full bg-primary px-5 py-3 text-sm font-medium text-cream transition-colors hover:bg-pine disabled:cursor-wait disabled:opacity-70"
        >
          {authStatus === "checking" ? "Checking…" : "Schedule a pickup"}
          <LuArrowRight size={16} />
        </button>
      </div>
    </section>
  );
};

export default StartSection;
