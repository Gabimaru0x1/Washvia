import { LuArrowRight } from "react-icons/lu";
import { useOpenSignup } from "./useOpenSignup";
import { BrandMark, DetailBlock, SectionLabel } from "./SectionParts";

const AboutSection = () => {
  const openSignup = useOpenSignup();

  return (
    <section
      id="about"
      className="flex min-h-screen scroll-mt-24 items-start bg-cream px-5 py-12 sm:px-9 sm:py-16 lg:px-14"
    >
      <div className="mx-auto w-full max-w-7xl">
        <SectionLabel>About</SectionLabel>
        <div className="mt-8 flex flex-col items-center gap-8 sm:flex-row sm:justify-between">
          <BrandMark />
          <div className="w-full max-w-4xl text-right">
            <h2 className="max-w-4xl font-subtitle text-4xl font-medium leading-[1.05] tracking-tight sm:text-6xl">
              More than a laundry service — a considered care partner for your
              everyday.
            </h2>
            <p className="ml-auto mt-5 max-w-3xl text-[15px] leading-5 text-primary/75">
              Washvia makes garment care easier to fit into the rest of your
              life. Schedule a pickup, choose from our available services, and
              check your order as it moves through care.
            </p>
            {/* <button
              type="button"
              onClick={openSignup}
              className="mt-5 inline-flex items-center gap-2 rounded-full bg-primary px-5 py-3 text-xs font-medium text-cream transition-colors hover:bg-pine"
            >
              About our care
              <LuArrowRight size={14} />
            </button> */}
          </div>
        </div>
        <div className="mt-9 grid gap-5 border-t border-ash pt-5 sm:grid-cols-2">
          <DetailBlock
            title="Care that grows"
            description="A range of garment care options, with more to come."
          />
          <DetailBlock
            title="One clear view"
            description="Keep your account details and wash updates together."
          />
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
