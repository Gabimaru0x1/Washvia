import {
  LuArrowRight,
  LuExternalLink,
  LuMessageCircle,
  LuPhone,
} from "react-icons/lu";
import { useModal } from "../modalContext";
import { CONTACT_DETAILS, getWhatsAppHref } from "./constants";
import ModalCloseButton from "../ModalCloseButton";

const FooterSection = () => {
  const { openModal } = useModal();

  return (
    <footer id="contact" className="flex min-h-[70vh] w-full flex-col justify-center bg-[#182b29] px-5 py-10 text-cream sm:px-9 sm:py-12 lg:px-14">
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
            onClick={() => openModal("contact")}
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

export function ContactModal({ onClose }) {
  const phoneHref = getPhoneHref(CONTACT_DETAILS.phone);
  const whatsappHref = getWhatsAppHref();

  return (
    <section
      aria-labelledby="contact-modal-title"
      className="relative z-10 w-full max-w-lg rounded-2xl bg-cream p-6 text-primary shadow-2xl sm:p-8"
    >
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="font-detail text-[10px] uppercase tracking-[0.18em] text-primary/55">
            We’re here to help
          </p>
          <h2
            id="contact-modal-title"
            className="mt-1 font-display text-3xl leading-tight"
          >
            Get in touch
          </h2>
        </div>
        <ModalCloseButton
          onClick={onClose}
          autoFocus
        />
      </div>

      <div className="mt-6 grid gap-3 sm:grid-cols-2">
        <ContactOption
          Icon={LuPhone}
          label="Call us"
          value={CONTACT_DETAILS.phone || "Add call number"}
          href={phoneHref}
          placeholder="Use an international number with country code."
        />
        <ContactOption
          Icon={LuMessageCircle}
          label="WhatsApp"
          value={CONTACT_DETAILS.whatsapp || "Add WhatsApp number"}
          href={whatsappHref}
          placeholder="Use an international number with country code."
        />
      </div>

      <div className="mt-6 border-t border-ash pt-5">
        <h3 className="font-detail text-[10px] uppercase tracking-[0.16em] text-primary/55">
          Follow us
        </h3>
        <div className="mt-3 flex flex-wrap gap-2">
          {CONTACT_DETAILS.socials.map(({ label, href, Icon }) =>
            href ? (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-ash px-4 py-2 text-sm text-primary transition-colors hover:bg-primary/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40"
              >
                <Icon size={16} aria-hidden="true" />
                {label}
                <LuExternalLink size={14} aria-hidden="true" />
              </a>
            ) : (
              <span
                key={label}
                className="max-w-full break-all rounded-full border border-ash/70 px-4 py-2 text-sm text-primary/45"
              >
                {label}: {href || "Add profile link"}
              </span>
            ),
          )}
        </div>
      </div>
    </section>
  );
}

function ContactOption({ Icon, label, value, href, placeholder }) {
  const className =
    "flex min-h-20 items-start gap-2.5 rounded-xl border border-ash p-3 transition-colors";

  const content = (
    <>
      <Icon className="mt-0.5 shrink-0" size={16} aria-hidden="true" />
      <span className="min-w-0">
        <span className="block text-xs text-primary/55">{label}</span>
        <span className="mt-1 block wrap-break-word text-sm font-medium">
          {value}
        </span>
        {!href && (
          <span className="mt-1 block text-xs leading-5 text-primary/50">
            {placeholder}
          </span>
        )}
      </span>
    </>
  );

  return href ? (
    <a
      href={href}
      className={`${className} hover:border-primary/30 hover:bg-primary/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40`}
    >
      {content}
    </a>
  ) : (
    <div aria-disabled="true" className={`${className} text-primary/60`}>
      {content}
    </div>
  );
}

function getPhoneHref(phone) {
  const digits = phone.replace(/\D/g, "");
  return digits.length >= 7 && digits.length <= 15 ? `tel:+${digits}` : "";
}

export default FooterSection;
