import { useHomeAction } from "./useOpenSignup";
import { LuArrowRight } from "react-icons/lu";

const StartSection = ({ authStatus }) => {
  const schedulePickup = useHomeAction(authStatus, "pickup");

  return (
    <section className="border-b-2 border-primary bg-cream px-4 py-14 sm:px-8 sm:py-16 lg:px-12 lg:py-20">
      <div className="mx-auto w-full max-w-7xl">
        <div className="relative isolate overflow-hidden rounded-[1.75rem] border-2 border-primary bg-[#ffcf4a] px-5 py-8 shadow-[8px_8px_0_#173f3b] sm:px-8 sm:py-10 lg:min-h-90 lg:px-12 lg:py-12">
          <span className="absolute -right-12 -top-16 size-52 rounded-full border-2 border-primary/15 bg-[#ff7a68]/45 sm:size-72" />
          <div className="relative z-10 grid gap-8 lg:grid-cols-[1fr_auto] lg:items-end">
            <div>
              <p className="font-detail text-[9px] uppercase tracking-[0.2em] text-primary/65 sm:text-[10px]">
                Thoughtful garment care, from pickup to delivery
              </p>
              <h2 className="mt-4 max-w-[10ch] font-subtitle text-[clamp(3.2rem,8vw,7rem)] font-semibold leading-[0.86] tracking-[-0.075em]">
                Let us take{" "}
                <span className="block text-cream">laundry from here.</span>
              </h2>
            </div>
            <button
              type="button"
              onClick={schedulePickup}
              disabled={authStatus === "checking"}
              className="inline-flex w-fit min-h-12 items-center gap-3 rounded-full border-2 border-primary bg-cream px-5 py-3 text-sm font-semibold text-primary shadow-[4px_4px_0_#173f3b] transition-transform hover:-translate-y-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40 disabled:cursor-wait disabled:opacity-70 lg:mb-2"
            >
              {authStatus === "checking" ? "Checking…" : "Schedule a pickup"}
              <LuArrowRight size={16} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default StartSection;
