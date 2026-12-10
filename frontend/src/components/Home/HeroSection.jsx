import StudioImg from "../../assets/wash-studio.jpg";
import WasherCutout from "../../assets/washer-cutout.png";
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
    <div className="bg-cream px-3 pb-4 pt-20 sm:px-6 sm:pb-5 sm:pt-24">
      <section
        id="home"
        className="relative isolate mx-auto h-[calc(100svh-7.5rem)] min-h-125 max-h-190 max-w-7xl scroll-mt-24 overflow-hidden rounded-[1.75rem] border-2 border-primary bg-[linear-gradient(145deg,#72cfc1_0%,#72cfc1_68%,#8bd9cd_100%)] text-primary shadow-[0_20px_55px_rgba(23,63,59,0.16)]"
      >
        <div className="absolute inset-x-5 top-5 z-40 flex items-start justify-between border-b-2 border-primary/20 pb-3 sm:inset-x-8 sm:top-7">
          <span className="ml-auto inline-flex rounded-full border-2 border-primary bg-[#ffcf4a] px-3 py-1.5 font-detail text-[9px] uppercase tracking-[0.14em] shadow-[2px_2px_0_#173f3b] sm:text-[10px]">
            Free pickup + delivery
          </span>
        </div>

        <p
          className="pointer-events-none absolute left-1/2 top-[56%] z-10 hidden -translate-x-1/2 -translate-y-1/2 scale-x-[1.15] select-none whitespace-nowrap bg-linear-to-b from-cream/60 via-cream/40 to-transparent bg-clip-text font-subtitle text-[clamp(5rem,22vw,8rem)] font-black leading-none tracking-[-0.09em] text-transparent sm:block sm:text-[clamp(8.5rem,22vw,24rem)]"
          aria-hidden="true"
        >
          LAUNDRY
        </p>

        <div className="grid h-full grid-rows-[auto_1fr] px-5 pb-5 pt-20 sm:px-8 sm:pb-6 sm:pt-24 lg:px-12 max-[400px]:pt-26 [@media(max-height:700px)]:max-[400px]:pt-22">
          <div className="relative z-30 flex max-w-sm flex-col items-center text-center sm:mx-auto lg:absolute lg:left-12 lg:top-20 lg:mx-0 lg:max-w-88 lg:items-start lg:text-left">
            <div className="relative w-fit">
              <span
                aria-hidden="true"
                className="mb-4 block h-[13.5px] sm:h-3.75 max-[400px]:mb-2 max-[400px]:h-2"
              />
              <h1 className="flex flex-col gap-1 font-subtitle text-[clamp(3.1rem,12vw,4.5rem)] font-bold leading-[0.86] tracking-[-0.075em] text-primary max-[400px]:text-[clamp(3rem,12.5vw,3.2rem)] max-[400px]:tracking-[-0.1em] max-[360px]:text-[2.4rem] lg:text-[clamp(3.75rem,4.8vw,5.25rem)]">
                <span>
                  Doorstep <span className="block lg:inline">pickup.</span>
                </span>
                <span className="block text-cream">Fresh delivery.</span>
              </h1>
            </div>
            <button
              type="button"
              onClick={schedulePickup}
              disabled={authStatus === "checking"}
              className="mt-5 hidden min-h-11 items-center gap-3 rounded-full border-2 border-primary bg-[#ff7a68] px-5 py-2.5 text-sm font-semibold text-primary shadow-[3px_3px_0_#173f3b] transition-transform hover:-translate-y-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40 disabled:cursor-wait disabled:opacity-70 lg:inline-flex"
            >
              {authStatus === "checking" ? "Checking…" : "Schedule a pickup"}
              <LuArrowRight size={16} />
            </button>
          </div>

          <div className="pointer-events-none absolute inset-0 z-20">
            <div className="absolute left-1/2 top-[48%] z-0 size-[min(78vw,40rem)] -translate-x-1/2 -translate-y-1/2 rounded-full border border-cream/25 bg-cream/10" />
            <div className="absolute bottom-[6%] left-1/2 h-[4%] w-[34%] -translate-x-1/2 rounded-[100%] bg-primary/45 blur-md" />
            <img
              src={WasherCutout}
              alt="Front-loading washing machine with colorful laundry"
              className="absolute left-1/2 top-[16%] z-20 h-[82%] w-auto -translate-x-1/2 object-contain drop-shadow-[0_30px_22px_rgba(23,63,59,0.38)] max-[400px]:top-40 max-[400px]:h-[calc(100%_-_10rem)] [@media(max-height:700px)]:max-[400px]:top-[13.75rem] [@media(max-height:700px)]:max-[400px]:h-[calc(100%_-_15.5rem)] [@media(max-height:700px)]:max-[360px]:top-[12.25rem] [@media(max-height:700px)]:max-[360px]:h-[calc(100%_-_14rem)]"
            />
            <button
              type="button"
              onClick={schedulePickup}
              disabled={authStatus === "checking"}
              className="pointer-events-auto absolute bottom-[6.5rem] left-5 z-40 inline-flex items-center gap-3 whitespace-nowrap rounded-full border-2 border-primary bg-[#ff7a68] px-5 py-2.5 text-sm font-semibold text-primary shadow-[3px_3px_0_#173f3b] transition-transform hover:-translate-y-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40 disabled:cursor-wait disabled:opacity-70 lg:hidden"
            >
              {authStatus === "checking" ? "Checking…" : "Schedule a pickup"}
              <LuArrowRight size={16} />
            </button>

            <a
              href="#services"
              className="pointer-events-auto absolute bottom-5 right-3 z-40 block w-24 rotate-2 rounded-xl border-2 border-primary bg-cream p-1.5 text-primary shadow-[4px_4px_0_#173f3b] transition-transform hover:-translate-y-1 sm:bottom-16 sm:right-8 sm:w-40 sm:p-2 sm:rounded-2xl lg:right-10"
            >
              <span className="relative block h-11 overflow-hidden rounded-lg sm:h-20">
                <img
                  src={StudioImg}
                  alt=""
                  className="size-full object-cover object-center"
                />
                <span className="absolute inset-0 grid place-items-center">
                  <span className="grid size-8 place-items-center rounded-full border-2 border-primary bg-[#ffcf4a] text-primary">
                    <LuArrowRight size={14} />
                  </span>
                </span>
              </span>
              <span className="flex items-center justify-between gap-1 pt-1.5 text-[8px] font-semibold sm:gap-2 sm:pt-2 sm:text-xs">
                See our services
                <LuArrowRight size={14} />
              </span>
            </a>
          </div>

          <div className="absolute bottom-5 left-5 z-40 flex -space-x-2 lg:bottom-8 lg:left-12">
            <span className="flex size-9 items-center justify-center rounded-full border-2 border-primary bg-[#ffcf4a] text-primary">
              <LuWashingMachine size={18} />
            </span>
            <span className="flex size-9 items-center justify-center rounded-full border-2 border-primary bg-[#ff7a68] text-primary">
              <LuShirt size={18} />
            </span>
            <span className="flex size-9 items-center justify-center rounded-full border-2 border-primary bg-cream text-primary">
              <LuSparkles size={18} />
            </span>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HeroSection;
