import HeroImg from "../../assets/hero.jpg";
import StudioImg from "../../assets/wash-studio.jpg";
import {
  LuArrowRight,
  LuSparkles,
  LuShirt,
  LuWashingMachine,
} from "react-icons/lu";
import { useHomeAction } from "./useOpenSignup";

const HeroSection = ({ authStatus }) => {
  const schedulePickup = useHomeAction(authStatus, "pickup");

  return (
    <div className="px-3 pb-5 pt-24 sm:px-6 sm:pb-7 sm:pt-28">
      <section
        id="home"
        className="relative isolate mx-auto flex min-h-155 max-w-7xl scroll-mt-24 items-end overflow-hidden rounded-3xl border-[5px] border-white bg-primary text-cream shadow-[0_24px_70px_rgba(34,61,59,0.12)] sm:min-h-185 lg:min-h-[min(82vh,900px)]"
      >
        <img
          src={HeroImg}
          alt="A bright laundry room with a washing machine and folded towels"
          className="absolute inset-0 -z-20 size-full object-cover object-[56%_center]"
        />
        <div className="absolute inset-0 -z-10 bg-linear-to-t from-primary/95 via-primary/45 to-primary/55" />
        <div className="absolute inset-x-5 top-5 flex items-start justify-end border-b border-cream/50 pb-3 font-detail text-[9px] uppercase tracking-[0.16em] text-cream sm:inset-x-8 sm:top-7 sm:text-[10px]">
          {/* <span className="font-display text-xl normal-case tracking-normal sm:text-2xl">
            washvia
          </span> */}
          <span className="flex flex-col items-end pt-1 text-right">
            <span>Pickup · care · delivery</span>
            <span className="text-cream/85">Clothing care, made simple</span>
          </span>
        </div>

        <div className="absolute left-5 top-[50%] max-w-[52%] sm:left-8 sm:top-[34%] sm:max-w-sm">
          <div className="mb-4 flex -space-x-2">
            <span className="flex size-9 items-center justify-center rounded-full border-2 border-cream bg-primary text-cream">
              <LuWashingMachine size={20} />
            </span>
            <span className="flex size-9 items-center justify-center rounded-full border-2 border-cream bg-[#b8c5ac] text-primary">
              <LuShirt size={20} />
            </span>
            <span className="flex size-9 items-center justify-center rounded-full border-2 border-cream bg-cream text-primary">
              <LuSparkles size={20} />
            </span>
          </div>
          <p className="max-w-sm text-[15px] leading-5 text-cream sm:text-[16px]">
            Thoughtful garment care, made to fit your everyday. From pickup to
            fresh-folded delivery, your laundry is in good hands.
          </p>
        </div>

        <a
          href="#services"
          className="absolute right-4 top-[30%] w-36 rounded-xl bg-cream p-2 text-primary shadow-xl transition-transform hover:-translate-y-1 sm:right-8 sm:top-[29%] sm:w-48 sm:rounded-2xl sm:p-3"
        >
          <span className="relative block h-20 overflow-hidden rounded-lg sm:h-28">
            <img
              src={StudioImg}
              alt=""
              className="size-full object-cover object-center"
            />
            <span className="absolute inset-0 grid place-items-center">
              <span className="grid size-8 place-items-center rounded-full bg-cream/90 text-primary">
                <LuArrowRight size={14} />
              </span>
            </span>
          </span>
          <span className="flex items-center justify-between gap-2 pt-2 text-[10px] font-medium sm:text-xs">
            See our services
            <LuArrowRight size={14} />
          </span>
        </a>

        <div className="w-full px-3 pb-0 sm:px-6">
          <button
            type="button"
            onClick={schedulePickup}
            disabled={authStatus === "checking"}
            className="absolute bottom-24 left-5 z-10 inline-flex items-center gap-2 rounded-full bg-[#b8c5ac] px-4 py-2.5 text-xs font-medium text-primary transition-colors hover:bg-cream disabled:cursor-wait disabled:opacity-70 sm:bottom-32 sm:left-8 sm:px-5 sm:py-3 sm:text-sm"
          >
            {authStatus === "checking" ? "Checking…" : "Schedule a pickup"}
            <LuArrowRight size={15} />
          </button>
          <h1 className="pointer-events-none select-none whitespace-nowrap font-subtitle text-[clamp(6.5rem,21vw,18rem)] font-medium leading-[0.72] tracking-[-0.09em] text-cream">
            Laundry
          </h1>
        </div>
      </section>
    </div>
  );
};

export default HeroSection;
