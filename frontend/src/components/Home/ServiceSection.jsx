import { LuSparkles, LuShirt, LuWind, LuWashingMachine } from "react-icons/lu";
import FacilityImg from "../../assets/washer-towels-pexels.jpg";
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
      className="scroll-mt-24 bg-[#182b29] px-5 py-14 text-cream sm:px-9 sm:py-18 lg:px-14 lg:py-22"
    >
      <div className="mx-auto w-full max-w-7xl">
        <SectionLabel dark>What we offer</SectionLabel>
        <div className="grid gap-4 py-8 md:grid-cols-[1.2fr_0.8fr] md:items-end md:py-10">
          <h2 className="max-w-3xl font-subtitle text-4xl font-medium leading-[1.02] tracking-tight sm:text-6xl">
            Care for every kind of day.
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
                  className="mt-1 text-[#b8c5ac]"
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

          <figure className="group relative min-h-96 overflow-hidden rounded-3xl bg-primary sm:min-h-120 lg:min-h-full">
            <img
              src={FacilityImg}
              alt="Blue towels inside commercial washing machines"
              loading="lazy"
              className="absolute inset-0 size-full object-cover object-center transition-transform duration-700 group-hover:scale-[1.025]"
            />
            <div className="absolute inset-0 bg-linear-to-t from-primary/90 via-primary/15 to-transparent" />
            <figcaption className="absolute inset-x-5 bottom-5 text-cream sm:inset-x-8 sm:bottom-8">
              <p className="font-detail text-[10px] uppercase tracking-[0.16em] text-cream/75">
                Thoughtful garment care
              </p>
              <p className="mt-2 max-w-sm font-display text-4xl leading-[0.95] sm:text-5xl">
                Good care, from the first wash.
              </p>
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
};

export default ServiceSection;
