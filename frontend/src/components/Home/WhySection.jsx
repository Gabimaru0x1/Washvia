import {
  LuArrowRight,
  LuCalendarDays,
  LuCircleCheck,
  LuMapPin,
  LuShirt,
  LuSparkles,
} from "react-icons/lu";
import BagImg from "../../assets/washvia-bag.png";
import { SectionLabel } from "./SectionParts";
import { useHomeAction } from "./useOpenSignup";

const steps = [
  {
    title: "Request a pickup",
    description: "Share your address and timing preferences.",
    Icon: LuCalendarDays,
  },
  {
    title: "Choose your care",
    description: "Select the care your clothes need.",
    Icon: LuShirt,
  },
  {
    title: "Follow your wash",
    description: "Check updates from your dashboard.",
    Icon: LuCircleCheck,
  },
  {
    title: "Fresh back to you",
    description: "Your clothes return ready for your routine.",
    Icon: LuSparkles,
  },
];

const WhySection = ({ authStatus }) => {
  const goToDashboard = useHomeAction(authStatus, "dashboard");

  return (
    <section
      id="why-washvia"
      className="scroll-mt-24 border-t-2 border-primary bg-cream px-4 py-14 sm:px-8 sm:py-18 lg:px-12 lg:py-22"
    >
      <div className="mx-auto w-full max-w-7xl">
        <SectionLabel>Why Washvia</SectionLabel>
        <div className="grid gap-5 py-8 sm:py-10 md:grid-cols-[1.35fr_0.65fr] md:items-end">
          <h2 className="max-w-4xl font-subtitle text-[clamp(2.8rem,7vw,5.75rem)] font-semibold leading-[0.92] tracking-[-0.055em]">
            Your week,{" "}
            <span className="block text-pine/65">a little lighter.</span>
          </h2>
          <p className="max-w-sm border-l-2 border-primary/20 pl-4 text-sm leading- text-primary/70 sm:text-base md:justify-self-end">
            We collect, clean, and return every wash with care, while you keep
            your routine moving.
          </p>
        </div>

        <div className="grid gap-5 lg:grid-cols-[1.08fr_0.92fr] lg:gap-7">
          <figure className="group relative min-h-107.5 overflow-hidden rounded-[1.75rem] border-2 border-primary bg-[#ffcf4a] sm:min-h-140 lg:h-125 lg:min-h-0">
            <img
              src={BagImg}
              alt="Washvia laundry tote with folded towels"
              loading="lazy"
              className="absolute left-1/2 top-[47%] h-[96%] w-auto -translate-x-1/2 -translate-y-1/2 object-contain drop-shadow-[0_26px_20px_rgba(23,63,59,0.32)] transition-transform duration-700 group-hover:scale-[1.025]"
            />
            <span className="absolute left-4 top-4 z-20 -rotate-2 border-2 border-primary bg-cream px-3 py-2 font-detail text-[9px] uppercase tracking-[0.14em] text-primary shadow-[3px_3px_0_#173f3b] sm:left-6 sm:top-6 sm:text-[10px]">
              Pickup to delivery
            </span>
            <figcaption className="absolute inset-x-4 bottom-4 max-w-60 rounded-xl border-2 border-primary bg-cream p-3 text-primary shadow-[4px_4px_0_#173f3b] sm:inset-x-6 sm:bottom-6 sm:max-w-[18rem] sm:p-4">
              <p className="font-detail text-[9px] uppercase tracking-[0.16em] text-primary/60">
                Right on schedule
              </p>
              <h3 className="mt-1 font-display text-xl leading-[0.95] sm:text-2xl">
                Hand it off. Move on.
              </h3>
              <button
                type="button"
                onClick={goToDashboard}
                disabled={authStatus === "checking"}
                className="mt-2 inline-flex min-h-9 items-center gap-2 rounded-full border-2 border-primary bg-[#ff7a68] px-3.5 py-2 text-[13px] font-semibold text-primary shadow-[2px_2px_0_#173f3b] transition-transform hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40 disabled:cursor-wait disabled:opacity-70"
              >
                {authStatus === "checking" ? "Checking…" : "Get started"}
                <LuArrowRight size={16} aria-hidden="true" />
              </button>
            </figcaption>
          </figure>

          <div className="flex flex-col justify-center">
            <h3 className="mt-2 font-subtitle text-3xl font-semibold leading-tight sm:text-4xl">
              One simple routine.
            </h3>
            <ol className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
              {steps.map(({ title, description, Icon }, index) => (
                <li
                  key={title}
                  className="group relative min-h-36.25 rounded-2xl border-2 border-primary/15 bg-white/55 p-4 transition-transform duration-300 hover:-translate-y-1 hover:border-primary/35"
                >
                  <div className="flex items-start justify-between">
                    <span className="font-detail text-[10px] tracking-[0.12em] text-primary/45">
                      0{index + 1}
                    </span>
                    <span className="grid size-9 place-items-center rounded-full border border-primary/15 bg-[#72cfc1]/45 text-primary">
                      <Icon size={17} strokeWidth={1.7} aria-hidden="true" />
                    </span>
                  </div>
                  <div className="mt-5">
                    <h4 className="text-sm font-semibold text-primary/90">
                      {title}
                    </h4>
                    <p className="mt-1 text-xs leading-5 text-primary/65">
                      {description}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
            <p className="mt-4 inline-flex items-center gap-2 text-xs text-primary/60">
              <LuMapPin size={14} aria-hidden="true" />
              Pickup availability varies by request.
            </p>
            <a
              href="#services"
              className="mt-6 inline-flex min-h-11 w-fit items-center gap-2 text-sm font-medium text-primary transition-colors hover:text-pine focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40"
            >
              Explore our services
              <LuArrowRight size={16} aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhySection;
