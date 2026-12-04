import { motion } from "motion/react";
import { LuArrowUpRight } from "react-icons/lu";
import { SiWhatsapp } from "react-icons/si";
import { CONTACT_DETAILS, getWhatsAppHref, navLinks } from "./constants";

const panelVariants = {
  hidden: { opacity: 0, y: -16 },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.25,
      ease: "easeOut",
      delayChildren: 0.08,
      staggerChildren: 0.06,
    },
  },
  exit: {
    opacity: 0,
    y: -16,
    transition: {
      duration: 0.2,
      ease: "easeIn",
    },
  },
};

const linkVariants = {
  hidden: { opacity: 0, y: 12 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.2, ease: "easeOut" },
  },
  exit: {
    opacity: 0,
    y: 12,
    transition: { duration: 0.15, ease: "easeOut" },
  },
};

const MobileNav = ({ onClose, onOpenContact }) => {
  return (
    <motion.div
      variants={panelVariants}
      initial="hidden"
      animate="show"
      exit="exit"
      className="fixed inset-x-0 bottom-0 top-[72px] z-20 overflow-y-auto bg-cream text-primary md:hidden"
    >
      <div className="mx-auto flex min-h-full w-full max-w-7xl flex-col px-5 pb-[calc(1.5rem+env(safe-area-inset-bottom))] pt-5 sm:px-8">
        <nav aria-label="Mobile navigation">
          <ul className="divide-y divide-primary/10 border-y border-primary/10">
            {navLinks.map((item) => (
              <motion.li key={item.label} variants={linkVariants}>
                {item.label === "Contact" ? (
                  <button
                    type="button"
                    onClick={onOpenContact}
                    className="group flex w-full items-center justify-between py-3.5 text-left transition-colors hover:text-primary/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40"
                  >
                    <span className="font-display text-3xl leading-none sm:text-4xl">
                      {item.label}
                    </span>
                    <LuArrowUpRight
                      size={20}
                      className="text-primary/35 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary"
                      aria-hidden="true"
                    />
                  </button>
                ) : (
                  <a
                    href={item.href}
                    onClick={onClose}
                    className="group flex items-center justify-between py-3.5 transition-colors hover:text-primary/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40"
                  >
                    <span className="font-display text-3xl leading-none sm:text-4xl">
                      {item.label}
                    </span>
                    <LuArrowUpRight
                      size={20}
                      className="text-primary/35 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary"
                      aria-hidden="true"
                    />
                  </a>
                )}
              </motion.li>
            ))}
          </ul>
        </nav>

        <motion.section
          variants={linkVariants}
          aria-labelledby="mobile-contact-title"
          className="mt-auto pt-7"
        >
          <h2
            id="mobile-contact-title"
            className="mb-3 font-detail text-[10px] uppercase tracking-[0.18em] text-primary/55"
          >
            Connect with us
          </h2>
          <div className="grid grid-cols-3 gap-2">
            <a
              href={getWhatsAppHref()}
              target="_blank"
              rel="noreferrer"
              onClick={onClose}
              className="flex min-h-20 flex-col items-center justify-center gap-2 rounded-xl border border-primary/10 bg-white/60 px-2 py-3 text-center text-xs font-medium transition-colors hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40"
            >
              <SiWhatsapp
                size={19}
                className="text-[#25D366]"
                aria-hidden="true"
              />
              WhatsApp
            </a>
            {CONTACT_DETAILS.socials.map(({ label, href, Icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noreferrer"
                onClick={onClose}
                className="flex min-h-20 flex-col items-center justify-center gap-2 rounded-xl border border-primary/10 bg-white/60 px-2 py-3 text-center text-xs font-medium transition-colors hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40"
              >
                <Icon size={19} aria-hidden="true" />
                {label}
              </a>
            ))}
          </div>
        </motion.section>
      </div>
    </motion.div>
  );
};

export default MobileNav;