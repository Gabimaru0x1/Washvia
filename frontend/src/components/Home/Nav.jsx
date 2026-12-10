import { LuArrowRight } from "react-icons/lu";
import { navLinks } from "./constants";
import { useModal } from "../modalContext";
import MobileNav from "./MobileNav";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import MenuButton from "../MenuButton";
import { AnimatePresence } from "motion/react";

const Nav = ({ authStatus }) => {
  const { openModal } = useModal();
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => {
    if (!menuOpen) return;

    setMenuOpen(false);
  };

  const handleLogin = () => {
    closeMenu();
    openModal("login");
  };

  const handleContact = () => {
    closeMenu();
    openModal("contact");
  };

  // const handleSignup = () => {
  //   closeMenu();
  //   openModal("signup");
  // };

  const handleToggle = () => {
    if (menuOpen) {
      closeMenu();
    } else {
      setMenuOpen(true);
    }
  };

  useEffect(() => {
    if (!menuOpen) return undefined;

    const bodyOverflow = document.body.style.overflow;
    const documentOverflow = document.documentElement.style.overflow;
    document.body.style.overflow = "hidden";
    document.documentElement.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = bodyOverflow;
      document.documentElement.style.overflow = documentOverflow;
    };
  }, [menuOpen]);

  return (
    <>
      <nav
        aria-label="Primary"
        className="fixed inset-x-0 top-0 z-50 border-b-2 border-primary bg-cream/95 px-4 py-3 text-primary backdrop-blur-md sm:px-8"
      >
        <div className="mx-auto flex h-12 max-w-7xl items-center justify-between">
          <a
            href="#home"
            onClick={closeMenu}
            className="relative z-10 flex min-w-0 items-center gap-2.5 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40"
          >
            <span className="flex size-10 items-center justify-center rounded-xl border-2 border-primary bg-[#ffcf4a] font-display text-2xl leading-none text-primary shadow-[2px_2px_0_#173f3b] lg:size-11">
              W
            </span>
            <span>
              <span className="block font-display text-xl leading-none tracking-tight text-primary lg:text-2xl">
                washvia
              </span>
              <span className="mt-1 hidden font-detail text-[9px] uppercase tracking-[0.2em] text-primary/60 lg:block">
                garment care
              </span>
            </span>
          </a>

          <div className="hidden items-center gap-6 md:flex lg:gap-9">
            <ul className="flex h-10 items-center gap-1">
              {navLinks.map((item) => (
                <li key={item.label} className="flex h-full items-center">
                  <a
                    href={item.href}
                    onClick={(event) => {
                      if (item.label === "Contact") {
                        event.preventDefault();
                        handleContact();
                        return;
                      }

                      closeMenu();
                    }}
                    className="inline-flex h-full items-center rounded-lg px-2.5 text-sm font-medium text-primary/70 transition-colors hover:bg-white/70 hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/35"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>

            {/* <button
              type="button"
              onClick={handleLogin}
              className="inline-flex h-9 font-medium items-center font-detail text-[10.5px] uppercase leading-none tracking-[0.14em] transition-colors hover:text-primary/60"
            >
              Log in
            </button> */}
            {authStatus === "signed-in" ? (
              <Link
                to="/dashboard"
                className="inline-flex h-10 items-center gap-2 rounded-full border-2 border-primary bg-[#ff7a68] px-4 text-sm font-semibold text-primary shadow-[2px_2px_0_#173f3b] transition-transform hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/35 focus-visible:ring-offset-2"
              >
                Go to dashboard
                <LuArrowRight size={13} aria-hidden="true" />
              </Link>
            ) : (
              <button
                type="button"
                onClick={handleLogin}
                disabled={authStatus === "checking"}
                className="inline-flex h-10 items-center gap-2 rounded-full border-2 border-primary bg-[#ff7a68] px-4 text-sm font-semibold text-primary shadow-[2px_2px_0_#173f3b] transition-transform hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/35 focus-visible:ring-offset-2 disabled:cursor-wait disabled:opacity-70"
              >
                {authStatus === "checking" ? (
                  "Checking…"
                ) : (
                  <>
                    Login
                    <LuArrowRight size={13} aria-hidden="true" />
                  </>
                )}
              </button>
            )}
          </div>

          <div className="relative z-10 flex items-center gap-2 md:hidden">
            {/* <button
              type="button"
              onClick={handleLogin}
              className="px-2 py-2 font-detail font-medium text-[10.5px] uppercase leading-none tracking-[0.12em]"
            >
              Log in
            </button> */}
            {authStatus === "signed-in" ? (
              <Link
                to="/dashboard"
                className="inline-flex h-9 items-center gap-2 rounded-full border-2 border-primary bg-[#ff7a68] px-3 text-[13px] font-semibold text-primary shadow-[2px_2px_0_#173f3b] transition-transform hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/35 focus-visible:ring-offset-2"
              >
                Dashboard
                <LuArrowRight size={13} aria-hidden="true" />
              </Link>
            ) : (
              <button
                type="button"
                onClick={handleLogin}
                disabled={authStatus === "checking"}
                className="inline-flex h-9 items-center gap-2 rounded-full border-2 border-primary bg-[#ff7a68] px-3 text-[13px] font-semibold text-primary shadow-[2px_2px_0_#173f3b] transition-transform hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/35 focus-visible:ring-offset-2 disabled:cursor-wait disabled:opacity-70"
              >
                {authStatus === "checking" ? "Checking…" : "Login"}
                {authStatus !== "checking" && (
                  <LuArrowRight size={13} aria-hidden="true" />
                )}
              </button>
            )}
            <MenuButton
              active={menuOpen}
              onToggle={handleToggle}
              className="bg-primary"
            />
          </div>
        </div>
      </nav>
      <AnimatePresence mode="wait">
        {menuOpen && (
          <MobileNav onClose={closeMenu} onContact={handleContact} />
        )}
      </AnimatePresence>
    </>
  );
};

export default Nav;
