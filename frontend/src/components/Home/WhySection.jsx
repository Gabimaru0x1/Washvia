import { LuArrowRight } from "react-icons/lu";
import FoldingImg from "../../assets/folded-laundry-pexels.jpg";
import { FeatureLine, SectionLabel } from "./SectionParts";
import { useHomeAction } from "./useOpenSignup";

const WhySection = ({ authStatus }) => {
  const goToDashboard = useHomeAction(authStatus, "dashboard");

  return (
    <section
      id="why-washvia"
      className="flex min-h-screen scroll-mt-24 items-center bg-white px-5 py-12 sm:px-9 sm:py-16 lg:px-14"
    >
      <div className="mx-auto w-full max-w-7xl">
        <SectionLabel>Why Washvia</SectionLabel>
        <div className="grid gap-5 py-8 md:grid-cols-[1.2fr_0.8fr] md:items-end md:py-10">
          <h2 className="max-w-3xl font-subtitle text-4xl font-medium leading-[1.05] tracking-tight sm:text-6xl">
            Your clothes, our care — the perfect match.
          </h2>
          <p className="max-w-md text-[15px] leading-5 text-primary/75 md:justify-self-end">
            Convenient pickup, considered garment care, and a clear way to keep
            up with every wash.
          </p>
        </div>
        <div className="grid gap-4 md:grid-cols-3">
          <article className="group relative min-h-90 overflow-hidden rounded-2xl bg-primary sm:min-h-110">
            <img
              src={FoldingImg}
              alt="A woman folding clean clothes at a table"
              loading="lazy"
              className="absolute inset-0 size-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
            />
            <div className="absolute inset-0 bg-linear-to-t from-primary/95 via-primary/30 to-transparent" />
            <div className="absolute inset-x-5 bottom-5 text-cream sm:inset-x-6 sm:bottom-6">
              <p className="font-detail text-[9px] uppercase tracking-[0.16em] text-cream/90">
                Care that fits real life
              </p>
              <h3 className="mt-2 max-w-xs font-display text-4xl leading-[0.92] sm:text-5xl">
                Make room for your day.
              </h3>
              <button
                type="button"
                onClick={goToDashboard}
                disabled={authStatus === "checking"}
                className="mt-4 inline-flex items-center gap-2 rounded-full bg-[#b8c5ac] px-4 py-2.5 text-xs font-medium text-primary transition-colors hover:bg-cream disabled:cursor-wait disabled:opacity-70"
              >
                {authStatus === "checking" ? "Checking…" : "Get started"}
                <LuArrowRight size={14} />
              </button>
            </div>
          </article>

          <article className="flex min-h-90 flex-col justify-between rounded-2xl bg-[#f2f1ed] p-5 sm:min-h-110 sm:p-7">
            <div>
              <p className="font-detail text-[10.5px] uppercase tracking-[0.16em] text-primary/65">
                Our approach
              </p>
              <h3 className="mt-4 font-subtitle text-2xl font-medium leading-tight sm:text-3xl">
                Care, from pickup to delivery.
              </h3>
              <p className="mt-3 text-[15px] leading-5 text-primary/75">
                We bring the essential parts of laundry day together in one
                simple routine.
              </p>
            </div>
            <ul className="mt-8 space-y-3 border-t border-primary/15 pt-5 text-[13px] text-primary/80">
              <FeatureLine>Request a pickup</FeatureLine>
              <FeatureLine>Choose the care your clothes need</FeatureLine>
              <FeatureLine>Follow your order from your account</FeatureLine>
            </ul>
          </article>

          <article className="flex min-h-90 flex-col justify-between rounded-2xl bg-[#dce4d8] p-5 sm:min-h-110 sm:p-7">
            <div>
              <p className="font-detail text-[10.5px] uppercase tracking-[0.16em] text-primary/65">
                One considered routine
              </p>
              <p className="mt-4 font-display text-6xl leading-none text-primary sm:text-7xl">
                04
              </p>
              <p className="mt-2 text-[15px] font-medium">
                care services to choose from
              </p>
            </div>
            <div>
              <p className="font-detail text-[10.5px] uppercase tracking-[0.16em] text-primary/65">
                Our services
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                {[
                  "Wash & Fold",
                  "Dry Cleaning",
                  "Ironing",
                  "Stain Removal",
                ].map((item) => (
                  <span
                    key={item}
                    className="rounded-full border border-primary/20 px-3 py-2 text-[11px] text-primary/80"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
};

export default WhySection;
