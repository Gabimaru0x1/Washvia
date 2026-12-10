import { BrandMark, DetailBlock, SectionLabel } from "./SectionParts";

const AboutSection = () => {
  return (
    <section
      id="about"
      className="scroll-mt-24 border-t-2 border-primary bg-[#72cfc1] px-4 py-12 sm:px-8 sm:py-16 lg:px-12 lg:py-20"
    >
      <div className="mx-auto w-full max-w-7xl">
        <SectionLabel>About</SectionLabel>
        <div className="mt-8 grid gap-8 lg:grid-cols-[0.55fr_1.45fr] lg:items-center">
          <div className="flex flex-col items-center justify-center gap-4 text-center lg:flex-col lg:items-start lg:text-left">
            <BrandMark />
            <div>
              {/* <p className="font-detail text-[9px] uppercase tracking-[0.18em] text-primary/60 sm:text-[10px]">
                A new level of care
              </p> */}
              {/* <p className="mt-1 font-display text-2xl leading-none sm:text-3xl">
                Washvia
              </p> */}
            </div>
          </div>

          <div className="text-center sm:text-left sm:border-l-2 sm:border-primary/20 sm:pl-8">
            <h2 className="max-w-4xl font-subtitle text-[clamp(2.8rem,7vw,6rem)] font-semibold leading-[0.88] tracking-[-0.065em]">
              A new level of care
              {" "}
              <span className="block text-cream">for your wardrobe.</span>
            </h2>
            <p className="mt-5 max-w-2xl text-sm leading- text-primary/75 sm:text-base">
              Schedule a pickup, choose the care you need, and follow every
              step without giving laundry more room in your day.
            </p>
          </div>
        </div>

        <div className="mt-10 grid gap-4 sm:grid-cols-2">
          <article className="rounded-[1.25rem] border-2 border-primary bg-cream p-5 shadow-[5px_5px_0_#173f3b] sm:p-6">
            <DetailBlock
              title="Care that grows"
              description="A complete care range, ready to support every part of your wardrobe."
            />
          </article>
          <article className="rounded-[1.25rem] border-2 border-primary bg-[#ffcf4a] p-5 shadow-[5px_5px_0_#173f3b] sm:p-6">
            <DetailBlock
              title="One clear view"
              description="Track every pickup, wash, and delivery from one simple dashboard."
            />
          </article>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;

