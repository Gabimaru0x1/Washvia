import {
  LuArrowRight,
  LuCalendarDays,
  LuCircleCheck,
  LuMapPin,
  LuShirt,
  LuSparkles,
} from "react-icons/lu";
import FoldingImg from "../../assets/folded-laundry-pexels.jpg";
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
      className="scroll-mt-24 bg-white px-5 py-14 sm:px-9 sm:py-18 lg:px-14 lg:py-22"
    >
      <div className="mx-auto w-full max-w-7xl">
        <SectionLabel>Why Washvia</SectionLabel>
        <div className="grid gap-4 py-8 md:grid-cols-[1.2fr_0.8fr] md:items-end md:py-10">
          <h2 className="max-w-3xl font-subtitle text-4xl font-medium leading-[1.02] tracking-tight sm:text-6xl">
            More time for what matters.
          </h2>
          <p className="max-w-sm text-sm leading-6 text-primary/70 sm:text-base md:justify-self-end">
            Convenient pickup, considered garment care, and a clear way to keep
            up with every wash.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
          <figure className="group relative min-h-100 overflow-hidden rounded-3xl bg-primary sm:min-h-128">
            <img
              src={FoldingImg}
              alt="A woman folding clean clothes at a table"
              loading="lazy"
              className="absolute inset-0 size-full object-cover transition-transform duration-700 group-hover:scale-[1.025]"
            />
            <div className="absolute inset-0 bg-linear-to-t from-primary/90 via-primary/15 to-transparent" />
            <figcaption className="absolute inset-x-5 bottom-5 text-cream sm:inset-x-8 sm:bottom-8">
              <p className="font-detail text-[10px] uppercase tracking-[0.16em] text-cream/80">
                Thoughtful garment care
              </p>
              <h3 className="mt-2 max-w-sm font-display text-4xl leading-[0.92] sm:text-5xl">
                A little more room in your day.
              </h3>
              <button
                type="button"
                onClick={goToDashboard}
                disabled={authStatus === "checking"}
                className="mt-5 inline-flex min-h-11 items-center gap-2 rounded-full bg-[#b8c5ac] px-5 py-3 text-sm font-medium text-primary transition-colors hover:bg-cream focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cream focus-visible:ring-offset-2 focus-visible:ring-offset-primary disabled:cursor-wait disabled:opacity-70"
              >
                {authStatus === "checking" ? "Checking…" : "Get started"}
                <LuArrowRight size={16} aria-hidden="true" />
              </button>
            </figcaption>
          </figure>

          <div className="flex flex-col justify-center lg:pl-6">
            {/* <p className="font-detail text-[10px] uppercase tracking-[0.16em] text-primary/60">
              The Washvia way
            </p> */}
            <h3 className="mt-3 font-subtitle text-3xl font-medium leading-tight sm:text-4xl">
              Care, step by step.
            </h3>
            <p className="mt-3 max-w-md text-sm leading-6 text-primary/70">
              A simple routine, with updates at every stage.
            </p>
            <ol className="mt-5 divide-y divide-primary/15 border-y border-primary/15">
              {steps.map(({ title, description, Icon }, index) => (
                <li
                  key={title}
                  className="grid grid-cols-[1.5rem_1fr_auto] items-start gap-3 py-3"
                >
                  <span className="pt-0.5 font-detail text-[10px] tracking-[0.12em] text-primary/50">
                    0{index + 1}
                  </span>
                  <div>
                    <h4 className="text-sm font-medium text-primary/90">
                      {title}
                    </h4>
                    <p className="mt-0.5 text-xs leading-5 text-primary/65">
                      {description}
                    </p>
                  </div>
                  <Icon
                    size={16}
                    strokeWidth={1.6}
                    className="mt-0.5 text-primary/55"
                    aria-hidden="true"
                  />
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
