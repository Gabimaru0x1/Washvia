import { Link } from "react-router-dom";
import { LuHouse, LuLogOut } from "react-icons/lu";
import { CONTACT_EMAIL, getWhatsAppHref } from "../Home/constants";

const SideBarFooter = ({ text, ...buttonProps }) => {
  return (
    <div className="mt-auto">
      <section className="mb-4 rounded-2xl bg-[#f0f8f6] p-3" aria-label="Contact support">
        <p className="font-detail text-[9px] uppercase tracking-[0.16em] text-primary/55">
          Need help?
        </p>
        <div className="mt-2 grid grid-cols-2 gap-1">
          <a
            href={getWhatsAppHref()}
            target="_blank"
            rel="noreferrer"
            className="flex min-h-9 items-center justify-center rounded-lg bg-white px-2 text-[11px] font-medium text-primary transition-colors hover:bg-[#72cfc1]/30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/35"
          >
            WhatsApp
          </a>
          <a
            href={`mailto:${CONTACT_EMAIL}`}
            className="flex min-h-9 items-center justify-center rounded-lg bg-white px-2 text-[11px] font-medium text-primary transition-colors hover:bg-[#ffcf4a]/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/35"
          >
            Email
          </a>
        </div>
      </section>
      <div className="flex items-center gap-2 border-t-2 border-primary/10 pt-4 text-sm">
        <Link
          to="/"
          className="flex min-w-0 flex-1 items-center justify-center gap-2 rounded-xl px-2 py-2.5 font-medium text-primary/70 transition-colors hover:bg-[#ffcf4a]/40 hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/35 focus-visible:ring-offset-2 focus-visible:ring-offset-white"
        >
          <LuHouse size={18} strokeWidth={1.7} aria-hidden="true" />
          <span className="truncate">Home</span>
        </Link>
        <button
          type="button"
          {...buttonProps}
          className="flex min-w-0 flex-1 items-center justify-center gap-2 rounded-xl px-2 py-2.5 font-medium text-primary/70 transition-colors hover:bg-[#ff7a68]/20 hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/35 focus-visible:ring-offset-2 focus-visible:ring-offset-white disabled:cursor-wait disabled:opacity-60"
        >
          <LuLogOut size={18} strokeWidth={1.7} aria-hidden="true" />
          <span className="truncate">{text}</span>
        </button>
      </div>
    </div>
  );
};

export default SideBarFooter;
