import { SectionLabel, ProcessCard } from "./SectionParts";
import {
  LuCalendarDays,
  LuCircleCheck,
  LuClock3,
  LuMapPin,
  LuShirt,
  LuSparkles,
} from "react-icons/lu";
import StudioImg from "../../assets/wash-studio.jpg";

const ProcessSection = () => {
  return (
    <section
      id="process"
      className="flex min-h-screen scroll-mt-24 items-center bg-[#dce4d8] px-5 py-12 sm:px-9 sm:py-16 lg:px-14"
    >
      <div className="mx-auto w-full max-w-7xl">
        <SectionLabel>Our process</SectionLabel>
        <div className="grid gap-5 py-8 sm:grid-cols-[1fr_auto] sm:items-end sm:py-10">
          <h2 className="max-w-3xl font-subtitle text-4xl font-medium leading-[1.05] tracking-tight sm:text-6xl">
            From pickup to delivery, made clear.
          </h2>
          <p className="max-w-sm text-[15px] leading-5 text-primary/75">
            A straightforward way to request clothing care and stay informed
            about your wash.
          </p>
        </div>
        <div className="grid gap-3 md:grid-cols-4">
          <ProcessCard
            number="01"
            title="Request a pickup"
            description="Start with a pickup request from your account."
            Icon={LuCalendarDays}
          />
          <ProcessCard
            number="02"
            title="Tell us what needs care"
            description="Choose from the available care services."
            Icon={LuShirt}
          />
          <article className="relative min-h-65 overflow-hidden rounded-2xl bg-primary text-cream md:row-span-1">
            <img
              src={StudioImg}
              alt="Laundry equipment at a clothing care studio"
              loading="lazy"
              className="absolute inset-0 size-full object-cover"
            />
            <div className="absolute inset-0 bg-linear-to-t from-primary/95 via-primary/40 to-transparent" />
            <div className="absolute inset-x-4 bottom-4">
              <span className="font-detail text-[9px] tracking-[0.16em] text-cream/90">
                IN THOUGHTFUL CARE
              </span>
              <p className="mt-2 font-display text-3xl leading-none">
                Each wash, in view.
              </p>
            </div>
          </article>
          <ProcessCard
            number="03"
            title="Follow your order"
            description="Check the latest status from your dashboard."
            Icon={LuCircleCheck}
          />
          <ProcessCard
            number="04"
            title="Fresh back to you"
            description="Your clothes return, ready for your routine."
            Icon={LuSparkles}
          />
          <aside className="grid min-h-65 gap-5 rounded-2xl bg-white/70 p-5 sm:p-6 md:col-span-3 md:grid-cols-[1fr_auto] md:items-center">
            <div>
              <p className="font-detail text-[10px] uppercase tracking-[0.18em] text-primary/55">
                Pickup details
              </p>
              <h3 className="mt-1 font-display text-2xl leading-tight text-primary sm:text-3xl">
                Pickup availability varies by request.
              </h3>
              <p className="mt-2 max-w-2xl text-sm leading-5 text-primary/75">
                Share your pickup address when you request service, and add any
                timing preferences in the optional notes. Follow your request
                status from your dashboard.
              </p>
            </div>
            <div className="flex flex-wrap gap-2 md:justify-end">
              <span className="inline-flex items-center gap-2 rounded-full border border-primary/15 px-3 py-2 text-xs text-primary/75">
                <LuMapPin size={14} />
                Pickup address
              </span>
              <span className="inline-flex items-center gap-2 rounded-full border border-primary/15 px-3 py-2 text-xs text-primary/75">
                <LuClock3 size={14} />
                Timing preferences
              </span>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
};

export default ProcessSection;
