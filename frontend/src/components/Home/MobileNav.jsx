import { motion } from "motion/react";
import { LuArrowUpRight, LuMessageCircle } from "react-icons/lu";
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

const MobileNav = ({ onClose, onContact }) => {
  const getLinkBackground = (label) => {
    if (label === "Contact") return "bg-[#ff7a68] shadow-[3px_3px_0_#173f3b]";
    if (label === "Services") return "bg-[#ffcf4a]";
    return "bg-white";
  };

  return (
    <motion.div
      variants={panelVariants}
      initial="hidden"
      animate="show"
      exit="exit"
      className="fixed inset-x-0 bottom-0 top-18 z-20 overflow-y-auto rounded-b-[1.75rem] border-x-2 border-b-2 border-primary bg-cream text-primary shadow-[0_12px_35px_rgba(23,63,59,0.18)] md:hidden"
    >
      <div className="mx-auto flex min-h-full w-full max-w-7xl flex-col px-5 pb-[calc(1.5rem+env(safe-area-inset-bottom))] pt-6 sm:px-8">
        <nav aria-label="Mobile navigation">
          <div className="mb-4">
            <div>
              <p className="font-detail text-[9px] uppercase tracking-[0.18em] text-primary/55">
                Explore Washvia
              </p>
              <h2 className="mt-1 font-subtitle text-3xl font-semibold leading-none tracking-[-0.06em]">
                Where to?
              </h2>
            </div>
          </div>
          <ul className="grid grid-cols-2 gap-2.5">
            {navLinks.map((item, index) => {
              const isContact = item.label === "Contact";
              const linkBackground = getLinkBackground(item.label);

              return (
                <motion.li
                  key={item.label}
                  variants={linkVariants}
                  className={isContact ? "col-span-2" : ""}
                >
                  <a
                    href={item.href}
                    onClick={(event) => {
                      if (isContact) {
                        event.preventDefault();
                        onContact();
                        return;
                      }

                      onClose();
                    }}
                    className={`group flex min-h-24 flex-col justify-between rounded-2xl border-2 border-primary p-3.5 text-primary transition-transform hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40 ${linkBackground}`}
                  >
                    <span className="flex items-center justify-between">
                      <span className="font-detail text-[9px] tracking-[0.14em] text-primary/50">
                        0{index + 1}
                      </span>
                      <span className="grid size-7 place-items-center rounded-full border border-primary/20 bg-cream/75 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5">
                        <LuArrowUpRight size={16} aria-hidden="true" />
                      </span>
                    </span>
                    <span className="font-display text-2xl leading-none">
                      {item.label}
                    </span>
                  </a>
                </motion.li>
              );
            })}
          </ul>
        </nav>

        <motion.section
          variants={linkVariants}
          aria-labelledby="mobile-contact-title"
          className="mt-auto pt-6"
        >
          <div className="overflow-hidden rounded-[1.75rem] border-2 border-primary bg-[#72cfc1] p-4 text-primary shadow-[4px_4px_0_#ffcf4a]">
            <div className="flex items-center justify-between gap-3">
              <div>
                <h2
                  id="mobile-contact-title"
                  className="font-subtitle text-xl font-semibold leading-none tracking-[-0.04em]"
                >
                  Connect with us
                </h2>
                <p className="mt-1 text-xs text-primary/65">
                  We’re one message away.
                </p>
              </div>
              <span className="grid size-10 shrink-0 place-items-center rounded-full border-2 border-primary bg-[#ff7a68] shadow-[2px_2px_0_#173f3b]">
                <LuMessageCircle size={18} aria-hidden="true" />
              </span>
            </div>
            <div className="mt-4 flex overflow-hidden rounded-xl border-2 border-primary bg-cream">
              <a
                href={getWhatsAppHref()}
                target="_blank"
                rel="noreferrer"
                onClick={onClose}
                className="flex min-h-11 flex-1 items-center justify-center border-r border-primary/15 px-1 py-2 text-center text-xs font-semibold transition-colors hover:bg-[#ffcf4a] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40 sm:text-sm"
              >
                WhatsApp
              </a>
              {CONTACT_DETAILS.socials.map(({ label, href }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  onClick={onClose}
                  className="flex min-h-11 flex-1 items-center justify-center border-r border-primary/15 px-1 py-2 text-center text-xs font-semibold transition-colors last:border-r-0 hover:bg-[#ffcf4a] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40 sm:text-sm"
                >
                  {label}
                </a>
              ))}
            </div>
          </div>
        </motion.section>
      </div>
    </motion.div>
  );
};

export default MobileNav;