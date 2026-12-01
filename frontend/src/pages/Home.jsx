import { useEffect } from "react";
import {
  LuArrowRight,
  LuCalendarDays,
  LuCircleCheck,
  LuShirt,
  LuSparkles,
  LuWashingMachine,
  LuWind,
} from "react-icons/lu";
import { Nav } from "../components";
import HeroImg from "../assets/laundry-room-unsplash.webp";
import FoldingImg from "../assets/folded-laundry-pexels.jpg";
import FacilityImg from "../assets/washer-towels-pexels.jpg";
import StudioImg from "../assets/wash-studio.jpg";
import { ModalProvider } from "../components/Modal";
import { useModal } from "../components/modalContext";
import Login from "./Login";
import Signup from "./Signup";

function LoginModal({ closeModal, openModal }) {
  return (
    <Login
      onClose={closeModal}
      onSwitchMode={() => openModal("signup")}
    />
  );
}

function SignupModal({ closeModal, openModal }) {
  return (
    <Signup
      onClose={closeModal}
      onSwitchMode={() => openModal("login")}
    />
  );
}

const renderLoginModal = (closeModal, openModal) => (
  <LoginModal closeModal={closeModal} openModal={openModal} />
);

const renderSignupModal = (closeModal, openModal) => (
  <SignupModal closeModal={closeModal} openModal={openModal} />
);

const Home = () => {
  useEffect(() => {
    document.documentElement.classList.add("home-scrollbar");

    return () => {
      document.documentElement.classList.remove("home-scrollbar");
    };
  }, []);

  return (
    <ModalProvider
      modals={{
        login: renderLoginModal,
        signup: renderSignupModal,
      }}
    >
      <HomePage />
    </ModalProvider>
  );
};

function HomePage() {
  const { openModal } = useModal();
  const openSignup = () => openModal("signup");

  return (
    <div className="min-h-screen bg-cream text-primary">
      <Nav />
      <main className="overflow-hidden">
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
            <div className="absolute inset-x-5 top-5 flex items-start justify-between border-b border-cream/50 pb-3 font-detail text-[9px] uppercase tracking-[0.16em] text-cream sm:inset-x-8 sm:top-7 sm:text-[10px]">
              <span className="font-display text-xl normal-case tracking-normal sm:text-2xl">
                washvia
              </span>
              <span className="flex flex-col items-end pt-1 text-right">
                <span>Pickup · care · delivery</span>
                <span className="text-cream/85">
                  Clothing care, made simple
                </span>
              </span>
            </div>

            <div className="absolute left-5 top-[30%] max-w-[52%] sm:left-8 sm:top-[34%] sm:max-w-sm">
              <div className="mb-4 flex -space-x-2">
                <span className="flex size-8 items-center justify-center rounded-full border-2 border-cream bg-primary text-cream">
                  <LuWashingMachine size={14} />
                </span>
                <span className="flex size-8 items-center justify-center rounded-full border-2 border-cream bg-[#b8c5ac] text-primary">
                  <LuShirt size={14} />
                </span>
                <span className="flex size-8 items-center justify-center rounded-full border-2 border-cream bg-cream text-primary">
                  <LuSparkles size={14} />
                </span>
              </div>
              <p className="max-w-sm text-[15px] leading-5 text-cream">
                Thoughtful garment care, made to fit your everyday. From pickup
                to fresh-folded delivery, your laundry is in good hands.
              </p>
            </div>

            <a
              href="#services"
              className="absolute right-4 top-[27%] w-36 rounded-xl bg-cream p-2 text-primary shadow-xl transition-transform hover:-translate-y-1 sm:right-8 sm:top-[29%] sm:w-48 sm:rounded-2xl sm:p-3"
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
                onClick={openSignup}
                className="absolute bottom-24 left-5 z-10 inline-flex items-center gap-2 rounded-full bg-[#b8c5ac] px-4 py-2.5 text-xs font-medium text-primary transition-colors hover:bg-cream sm:bottom-32 sm:left-8 sm:px-5 sm:py-3 sm:text-sm"
              >
                Schedule a pickup
                <LuArrowRight size={15} />
              </button>
              <h1 className="pointer-events-none select-none whitespace-nowrap font-subtitle text-[clamp(6.5rem,21vw,18rem)] font-medium leading-[0.72] tracking-[-0.09em] text-cream">
                Laundry
              </h1>
            </div>
          </section>
        </div>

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
                Convenient pickup, considered garment care, and a clear way to
                keep up with every wash.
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
                    onClick={openSignup}
                    className="mt-4 inline-flex items-center gap-2 rounded-full bg-[#b8c5ac] px-4 py-2.5 text-xs font-medium text-primary transition-colors hover:bg-cream"
                  >
                    Get started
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

        <section
          id="about"
          className="flex min-h-screen scroll-mt-24 items-center bg-cream px-5 py-12 sm:px-9 sm:py-16 lg:px-14"
        >
          <div className="mx-auto w-full max-w-7xl">
            <SectionLabel>About</SectionLabel>
            <div className="mt-8 flex flex-col items-center gap-8 sm:flex-row sm:justify-between">
              <BrandMark />
              <div className="w-full max-w-4xl text-right">
                <h2 className="max-w-4xl font-subtitle text-[26px] font-medium leading-[1.05] tracking-tight sm:text-[40px]">
                  More than a laundry service — a considered care partner for
                  your everyday.
                </h2>
                <p className="ml-auto mt-5 max-w-3xl text-[15px] leading-5 text-primary/75">
                  Washvia makes garment care easier to fit into the rest of your
                  life. Schedule a pickup, choose from our available services,
                  and check your order as it moves through care.
                </p>
                <button
                  type="button"
                  onClick={openSignup}
                  className="mt-5 inline-flex items-center gap-2 rounded-full bg-primary px-5 py-3 text-xs font-medium text-cream transition-colors hover:bg-pine"
                >
                  About our care
                  <LuArrowRight size={14} />
                </button>
              </div>
            </div>
            <div className="mt-9 grid gap-5 border-t border-ash pt-5 sm:grid-cols-2">
              <DetailBlock
                title="Four services"
                description="Wash & Fold, Dry Cleaning, Ironing, and Stain Removal."
              />
              <DetailBlock
                title="One clear view"
                description="Keep your account details and wash updates together."
              />
            </div>
          </div>
        </section>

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
                A straightforward way to request clothing care and stay
                informed about your wash.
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
            </div>
          </div>
        </section>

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

        <section className="flex min-h-[70vh] items-center bg-[#b8c5ac] px-5 py-12 sm:px-9 sm:py-16 lg:px-14">
          <div className="mx-auto grid w-full max-w-7xl gap-8 md:grid-cols-[1fr_auto] md:items-center">
            <div>
              <p className="font-detail text-[10.5px] uppercase tracking-[0.18em] text-primary/65">
                A little more space in your day
              </p>
              <h2 className="mt-4 max-w-3xl font-display text-5xl leading-[0.9] sm:text-7xl">
                Let us take laundry from here.
              </h2>
            </div>
            <button
              type="button"
              onClick={openSignup}
              className="inline-flex w-fit items-center gap-3 rounded-full bg-primary px-5 py-3 text-sm font-medium text-cream transition-colors hover:bg-pine"
            >
              Schedule a pickup
              <LuArrowRight size={16} />
            </button>
          </div>
        </section>
      </main>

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
              Schedule a pickup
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
    </div>
  );
}

function SectionLabel({ children, dark = false }) {
  return (
    <div
      className={`flex items-center gap-3 border-b pb-3 font-detail text-[11px] uppercase tracking-[0.17em] ${
        dark ? "border-cream/25 text-cream/85" : "border-ash text-primary/65"
      }`}
    >
      <span className="size-1.5 rounded-xs bg-[#b8c5ac]" />
      {children}
    </div>
  );
}

function BrandMark() {
  return (
    <div className="relative size-26 shrink-0">
      <span className="absolute left-0 top-0 size-16 rounded-full bg-[#b8c5ac]" />
      <span className="absolute left-5 top-5 size-16 rounded-full border-2 border-cream bg-primary" />
      <span className="absolute left-10 top-10 flex size-16 items-center justify-center rounded-full border-2 border-cream bg-[#dce4d8] font-display text-3xl text-primary">
        W
      </span>
    </div>
  );
}

function FeatureLine({ children }) {
  return (
    <li className="flex items-center gap-2">
      <LuCircleCheck size={15} className="shrink-0 text-primary/60" />
      <span>{children}</span>
    </li>
  );
}

function DetailBlock({ title, description }) {
  return (
    <div>
      <p className="font-display text-3xl leading-none sm:text-4xl">{title}</p>
      <p className="mt-2 max-w-xs text-[15px] leading-5 text-primary/75">
        {description}
      </p>
    </div>
  );
}

function ProcessCard({ number, title, description, Icon }) {
  return (
    <article className="flex min-h-65 flex-col justify-between rounded-2xl bg-white/70 p-5 sm:p-6">
      <div className="flex items-center justify-between">
        <span className="font-detail text-[10.5px] tracking-[0.15em] text-primary/65">
          {number}
        </span>
        <Icon size={20} strokeWidth={1.5} className="text-primary/65" />
      </div>
      <div>
        <h3 className="font-display text-3xl leading-none sm:text-4xl">
          {title}
        </h3>
        <p className="mt-2 text-[15px] leading-5 text-primary/75">{description}</p>
      </div>
    </article>
  );
}

function ServiceCard({ Icon, number, title, description }) {
  return (
    <article className="rounded-xl border border-cream/15 bg-white/4.5 p-4 transition-colors hover:bg-white/9 sm:p-5">
      <div className="flex items-center justify-between">
        <span className="flex size-10 items-center justify-center rounded-full bg-cream/10 text-cream">
          <Icon size={18} strokeWidth={1.6} />
        </span>
        <span className="font-detail text-[10.5px] tracking-[0.15em] text-cream/70">
          {number}
        </span>
      </div>
      <h3 className="mt-6 font-display text-2xl leading-none sm:text-3xl">
        {title}
      </h3>
      <p className="mt-2 text-[15px] leading-5 text-cream/80">{description}</p>
    </article>
  );
}

export default Home;
