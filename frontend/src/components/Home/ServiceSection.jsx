import { LuSparkles, LuShirt, LuWind, LuWashingMachine } from "react-icons/lu"
import FacilityImg from "../../assets/washer-towels-pexels.jpg"
import { SectionLabel, ServiceCard } from "./SectionParts"


const ServiceSection = () => {
  return (
    <section
          id="services"
          className="flex min-h-screen scroll-mt-24 items-center bg-[#182b29] px-5 py-12 text-cream sm:px-9 sm:py-16 lg:px-14"
        >
          <div className="mx-auto w-full max-w-7xl">
            <SectionLabel dark>What we offer</SectionLabel>
            <div className="grid gap-5 py-8 sm:grid-cols-[1fr_auto] sm:items-end sm:py-10">
              <h2 className="font-subtitle text-5xl font-medium leading-none tracking-tight sm:text-7xl">
                Services{" "}
                <span className="align-top font-detail text-xs text-[#b8c5ac]">
                  (04)
                </span>
              </h2>
              <p className="max-w-sm text-[15px] leading-5 text-cream/80">
                From everyday laundry to garments that need a little extra
                attention, choose the care that suits your day.
              </p>
            </div>
            <div className="relative min-h-65 overflow-hidden rounded-2xl sm:min-h-100">
              <img
                src={FacilityImg}
                alt="Blue towels inside commercial washing machines"
                loading="lazy"
                className="absolute inset-0 size-full object-cover object-center"
              />
              <div className="absolute inset-0 bg-linear-to-r from-primary/85 via-primary/45 to-transparent" />
              <p className="absolute bottom-5 left-5 max-w-xl font-display text-4xl leading-[0.92] text-cream sm:bottom-8 sm:left-8 sm:text-6xl">
                Good care, from the first wash.
              </p>
            </div>
            <div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              <ServiceCard
                Icon={LuWashingMachine}
                number="01"
                title="Wash & Fold"
                description="For everyday pieces you reach for on repeat."
              />
              <ServiceCard
                Icon={LuShirt}
                number="02"
                title="Dry Cleaning"
                description="For garments that need a little extra attention."
              />
              <ServiceCard
                Icon={LuWind}
                number="03"
                title="Ironing"
                description="A crisp finish to help you step into the day."
              />
              <ServiceCard
                Icon={LuSparkles}
                number="04"
                title="Stain Removal"
                description="Extra attention for stubborn spots and spills."
              />
            </div>
          </div>
        </section>
  )
}

export default ServiceSection