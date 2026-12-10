import { LuMail, LuPhone } from "react-icons/lu";
import { SiWhatsapp } from "react-icons/si";
import { CONTACT_DETAILS, getWhatsAppHref } from "./constants";
import ModalCloseButton from "../ModalCloseButton";

const CONTACT_EMAIL = "hello@washvia.com";
const socialLinks = [
  { label: "WhatsApp", href: getWhatsAppHref() },
  ...CONTACT_DETAILS.socials.filter(({ label }) => label === "TikTok"),
];

const FooterSection = () => {
  const phoneHref = getPhoneHref(CONTACT_DETAILS.phone);

  return (
    <footer
      id="contact"
      className="scroll-mt-20 overflow-hidden border-t-2 border-primary bg-[#ff7a68] px-5 pt-9 pb-0 text-primary sm:px-8 sm:pt-12 lg:px-12 lg:pt-14"
    >
      <div className="mx-auto w-full max-w-7xl">
        <div className="grid grid-cols-2 gap-x-6 gap-y-10 border-b border-primary/25 pb-9 sm:gap-x-10 sm:pb-12 lg:grid-cols-[0.8fr_0.8fr_1.4fr]">
          <nav aria-label="Footer menu" className="relative z-10">
            <p className="font-detail text-[10px] uppercase tracking-[0.18em] text-primary/65">
              01 / Menu
            </p>
            <div className="mt-4 flex flex-col items-start gap-2">
              <a
                href="#home"
                className="font-display text-xl transition-colors hover:text-cream focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary sm:text-2xl"
              >
                Home
              </a>
              <a
                href="#services"
                className="font-display text-xl transition-colors hover:text-cream focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary sm:text-2xl"
              >
                Services
              </a>
              <a
                href="#why-washvia"
                className="font-display text-xl transition-colors hover:text-cream focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary sm:text-2xl"
              >
                Why Washvia
              </a>
            </div>
          </nav>

          <nav aria-label="Social media" className="relative z-10">
            <p className="font-detail text-[10px] uppercase tracking-[0.18em] text-primary/65">
              02 / Socials
            </p>
            <div className="mt-4 flex flex-col items-start gap-2">
              {socialLinks.map(({ label, href }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  className="relative z-10 font-display text-xl transition-colors hover:text-cream focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary sm:text-2xl"
                >
                  {label}
                </a>
              ))}
            </div>
          </nav>

          <address className="relative z-10 col-span-2 not-italic lg:col-span-1 lg:text-right">
            <p className="font-detail text-[10px] uppercase tracking-[0.18em] text-primary/65">
              03 / Contact
            </p>
            <div className="mt-4 flex flex-col items-start gap-2 lg:items-end">
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="break-all text-lg transition-colors hover:text-cream focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary sm:text-xl"
              >
                {CONTACT_EMAIL}
              </a>
              {phoneHref ? (
                <a
                  href={phoneHref}
                  className="text-lg transition-colors hover:text-cream focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary sm:text-xl"
                >
                  {CONTACT_DETAILS.phone}
                </a>
              ) : (
                <span className="text-lg sm:text-xl">
                  {CONTACT_DETAILS.phone}
                </span>
              )}
            </div>
          </address>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3 py-4 text-xs text-primary/70">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <span>© {new Date().getFullYear()} Washvia</span>
            <span>
              Designed &amp; developed by{" "}
              <a
                href="https://ng.linkedin.com/in/x33zp"
                target="_blank"
                rel="noreferrer"
                className="font-medium text-primary underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              >
                Zubby Peculiar
              </a>
            </span>
          </div>
          <a
            href="#home"
            className="relative z-10 ml-auto shrink-0 transition-colors hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            Back to top ↑
          </a>
        </div>

        <p
          aria-hidden="true"
          className="pointer-events-none relative left-1/2 w-max max-w-none -translate-x-1/2 translate-y-[0.12em] select-none whitespace-nowrap font-subtitle text-[clamp(6rem,27vw,24rem)] font-semibold uppercase leading-[0.72] tracking-[-0.09em] text-cream"
        >
          Washvia
        </p>
      </div>
    </footer>
  );
};

function getPhoneHref(phone) {
  const digits = phone.replace(/\D/g, "");
  return digits.length >= 7 && digits.length <= 15 ? `tel:+${digits}` : "";
}

export function ContactModal({ onClose }) {
  const phoneHref = getPhoneHref(CONTACT_DETAILS.phone);

  return (
    <section
      aria-labelledby="contact-modal-title"
      className="relative z-10 w-full max-w-xl rounded-[1.75rem] border-2 border-primary bg-cream p-5 text-primary shadow-[8px_8px_0_rgba(23,63,59,0.2)] sm:p-8"
    >
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="font-detail text-[10px] uppercase tracking-[0.18em] text-primary/55">
            Get in touch
          </p>
          <h2
            id="contact-modal-title"
            className="mt-2 font-subtitle text-4xl font-semibold leading-none tracking-[-0.06em] sm:text-5xl"
          >
            Contact Washvia
          </h2>
        </div>
        <ModalCloseButton onClick={onClose} autoFocus />
      </div>

      <p className="mt-4 max-w-md text-sm leading-6 text-primary/70 sm:text-base">
        Questions about pickup, delivery, or garment care? Reach us directly.
      </p>

      <address className="mt-6 grid gap-3 not-italic sm:grid-cols-2">
        <a
          href={`mailto:${CONTACT_EMAIL}`}
          className="rounded-xl border-2 border-primary/15 bg-white p-4 transition-colors hover:border-primary/35 hover:bg-[#ffcf4a]/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40"
        >
          <span className="flex items-center gap-2 font-detail text-[9px] uppercase tracking-[0.15em] text-primary/55">
            <LuMail size={14} aria-hidden="true" />
            Email
          </span>
          <span className="mt-1 block break-all font-medium">
            {CONTACT_EMAIL}
          </span>
        </a>
        {phoneHref && (
          <a
            href={phoneHref}
            className="rounded-xl border-2 border-primary/15 bg-white p-4 transition-colors hover:border-primary/35 hover:bg-[#ffcf4a]/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40"
          >
            <span className="flex items-center gap-2 font-detail text-[9px] uppercase tracking-[0.15em] text-primary/55">
              <LuPhone size={14} aria-hidden="true" />
              Call
            </span>
            <span className="mt-1 block font-medium">
              {CONTACT_DETAILS.phone}
            </span>
          </a>
        )}
        <a
          href={getWhatsAppHref()}
          target="_blank"
          rel="noreferrer"
          className="rounded-xl border-2 border-primary/15 bg-white p-4 transition-colors hover:border-primary/35 hover:bg-[#ffcf4a]/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40 sm:col-span-2"
        >
          <span className="flex items-center gap-2 font-detail text-[9px] uppercase tracking-[0.15em] text-primary/55">
            <SiWhatsapp size={14} className="text-[#25D366]" aria-hidden="true" />
            WhatsApp
          </span>
          <span className="mt-1 block font-medium">
            Message Washvia
          </span>
        </a>
      </address>
    </section>
  );
}

export default FooterSection;
