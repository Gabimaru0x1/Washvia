import { useOpenSignup } from "./useOpenSignup";
import { LuArrowRight } from "react-icons/lu";

const FooterSection = () => {
  const openSignup = useOpenSignup();

  return (
    <footer className="flex min-h-[70vh] w-full flex-col justify-center bg-[#182b29] px-5 py-10 text-cream sm:px-9 sm:py-12 lg:px-14">
      <div className="w-full">
        <div className="grid gap-8 border-b border-cream/20 pb-8 sm:grid-cols-[1fr_auto] sm:items-end">
          <div>
            <p className="font-detail text-[10.5px] uppercase tracking-[0.18em] text-cream/80">
              Thoughtful care for the clothes you love
            </p>
            <p className="mt-3 max-w-xl font-subtitle text-2xl leading-tight sm:text-3xl">
              Make room for the rest of your day.
            </p>
          </div>
          <button
            type="button"
            onClick={openSignup}
            className="inline-flex w-fit items-center gap-3 rounded-full bg-[#b8c5ac] px-5 py-3 text-sm font-medium text-primary transition-colors hover:bg-cream"
          >
            Contact Us
            <LuArrowRight size={16} />
          </button>
        </div>
        <div className="flex flex-col gap-4 py-5 text-[13px] text-cream/80 sm:flex-row sm:items-center sm:justify-between">
          <span>Pickup · care · delivery</span>
          <div className="flex flex-wrap gap-x-5 gap-y-2">
            <a href="#home" className="transition-colors hover:text-cream">
              Home
            </a>
            <a href="#services" className="transition-colors hover:text-cream">
              Services
            </a>
            <a href="#process" className="transition-colors hover:text-cream">
              How it works
            </a>
          </div>
          <a href="#home" className="transition-colors hover:text-cream">
            Back to top ↑
          </a>
        </div>
        <p className="overflow-hidden pt-2 font-subtitle text-[17vw] font-medium uppercase leading-[0.72] tracking-[-0.08em] text-cream sm:text-[15vw] lg:text-[13.5rem]">
          Washvia
        </p>
      </div>
    </footer>
  );
};

export default FooterSection;
