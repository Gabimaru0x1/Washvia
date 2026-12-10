import { LuSparkles, LuShirt, LuWind, LuWashingMachine } from "react-icons/lu";
import ServiceShirt from "../../assets/service-shirt.png";
import { SectionLabel } from "./SectionParts";

const services = [
  {
    title: "Wash & Fold",
    description: "For everyday pieces you reach for on repeat.",
    Icon: LuWashingMachine,
  },
  {
    title: "Dry Cleaning",
    description: "For garments that need a little extra attention.",
    Icon: LuShirt,
  },
  {
    title: "Ironing",
    description: "A crisp finish to help you step into the day.",
    Icon: LuWind,
  },
  {
    title: "Stain Removal",
    description: "Extra attention for stubborn spots and spills.",
    Icon: LuSparkles,
  },
];

const ServiceSection = () => {
  return (
    <section
      id="services"
      className="scroll-mt-24 border-y-2 border-primary bg-[#173f3b] px-5 py-14 text-cream sm:px-9 sm:py-18 lg:px-14 lg:py-22"
    >
      <div className="mx-auto w-full max-w-7xl">
        <SectionLabel dark>What we offer</SectionLabel>
        <div className="grid gap-4 py-7 md:grid-cols-[1.25fr_0.75fr] md:items-end md:py-8">
          <h2 className="max-w-3xl font-subtitle text-[clamp(2.7rem,6.5vw,5.25rem)] font-semibold leading-[0.88] tracking-[-0.06em]">
            Care for every{" "}
            <span className="block text-cream">kind of wear.</span>
          </h2>
          <p className="max-w-sm text-sm leading-6 text-cream/75 sm:text-base md:justify-self-end">
            From everyday laundry to garments that need extra attention, choose
            the care that suits each item.
          </p>
        </div>

        <div className="grid gap-4 lg:grid-cols-[1.2fr_0.8fr]">
          <ul className="divide-y divide-cream/15">
            {services.map(({ title, description, Icon }) => (
              <li
                key={title}
                className="grid grid-cols-[2rem_1fr] gap-x-4 py-5 first:border-t first:border-cream/15 sm:grid-cols-[2.5rem_1fr] sm:py-6"
              >
                <Icon
                  size={20}
                  strokeWidth={1.6}
                  className="mt-1 text-[#ffcf4a]"
                  aria-hidden="true"
                />
                <div>
                  <h3 className="font-display text-2xl leading-tight sm:text-3xl">
                    {title}
                  </h3>
                  <p className="mt-1 max-w-xs text-sm leading-5 text-cream/70">
                    {description}
                  </p>
                </div>
              </li>
            ))}
          </ul>

          <figure className="group relative min-h-96 overflow-hidden rounded-3xl border-2 border-primary bg-[#72cfc1] sm:min-h-120 lg:min-h-full">
            <img
              src={ServiceShirt}
              alt="Freshly pressed white dress shirt"
              loading="lazy"
              className="absolute left-1/2 top-1/2 h-[82%] w-[92%] -translate-x-1/2 -translate-y-1/2 object-contain drop-shadow-[0_24px_18px_rgba(23,63,59,0.28)] transition-transform duration-700 group-hover:scale-[1.025]"
            />
            <span className="absolute left-3 top-3 -rotate-2 border-2 border-primary bg-[#ffcf4a] px-2 py-1 font-detail text-[8px] uppercase tracking-[0.14em] text-primary shadow-[3px_3px_0_#173f3b] sm:left-4 sm:top-4 sm:text-[9px]">
              Freshly finished
            </span>
            <figcaption className="absolute inset-x-3 bottom-3 max-w-60 rounded-xl border-2 border-primary bg-cream p-3 text-primary shadow-[4px_4px_0_#173f3b] sm:inset-x-4 sm:bottom-4">
              <p className="font-detail text-[8px] uppercase tracking-[0.14em] text-primary/60">
                Always on schedule
              </p>
              <p className="mt-1 font-display text-2xl leading-[0.95] sm:text-3xl">
                Ready to wear.
              </p>
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
};

export default ServiceSection;
