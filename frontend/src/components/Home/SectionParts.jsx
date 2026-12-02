import { LuCircleCheck } from "react-icons/lu";

export function SectionLabel({ children, dark = false }) {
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

export function FeatureLine({ children }) {
  return (
    <li className="flex items-center gap-2">
      <LuCircleCheck size={15} className="shrink-0 text-primary/60" />
      <span>{children}</span>
    </li>
  );
}

export function BrandMark() {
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

export function DetailBlock({ title, description }) {
  return (
    <div>
      <p className="font-display text-3xl leading-none sm:text-4xl">{title}</p>
      <p className="mt-2 max-w-xs text-[15px] leading-5 text-primary/75">
        {description}
      </p>
    </div>
  );
}

export function ProcessCard({ number, title, description, Icon }) {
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
        <p className="mt-2 text-[15px] leading-5 text-primary/75">
          {description}
        </p>
      </div>
    </article>
  );
}

export function ServiceCard({ Icon, number, title, description }) {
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

export function LoginModal({ closeModal, openModal }) {
  return (
    <Login onClose={closeModal} onSwitchMode={() => openModal("signup")} />
  );
}

export function SignupModal({ closeModal, openModal }) {
  return (
    <Signup onClose={closeModal} onSwitchMode={() => openModal("login")} />
  );
}