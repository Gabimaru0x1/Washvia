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
  }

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
      <nav className="fixed inset-x-0 top-0 z-30 border-b border-primary/10 bg-cream/95 px-4 py-3 text-primary backdrop-blur-md sm:px-8">
        <div className="mx-auto flex h-12 max-w-7xl items-center justify-between">
          <a
            href="#home"
            onClick={closeMenu}
            className="relative z-10 flex items-center gap-2"
          >
            <span className="flex size-9 items-center justify-center rounded-full border border-current font-display text-xl leading-none">
              W
            </span>
            <span className="font-display text-2xl tracking-wide">washvia</span>
          </a>

          <div className="hidden items-center gap-8 md:flex">
            <ul className="flex h-9 items-center gap-7">
              {navLinks.map((item) => (
                <li key={item.label} className="flex h-full items-center">
                  {item.label === "Contact" ? (
                    <button
                      type="button"
                      onClick={handleContact}
                      className="inline-flex h-full items-center font-detail text-[10.5px] font-medium uppercase leading-none tracking-[0.14em] transition-colors hover:text-primary/60"
                    >
                      {item.label}
                    </button>
                  ) : (
                    <a
                      href={item.href}
                      className="inline-flex h-full items-center font-detail text-[10.5px] font-medium uppercase leading-none tracking-[0.14em] transition-colors hover:text-primary/60"
                    >
                      {item.label}
                    </a>
                  )}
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
                className="inline-flex h-9 items-center gap-2 rounded-full bg-primary px-4 font-detail text-[10.5px] font-medium uppercase leading-none tracking-[0.14em] text-cream transition-colors hover:bg-pine"
              >
                Go to dashboard
                <LuArrowRight size={13} aria-hidden="true" />
              </Link>
            ) : (
              <button
                type="button"
                onClick={handleLogin}
                disabled={authStatus === "checking"}
                className="inline-flex h-9 items-center gap-2 rounded-full bg-primary px-4 font-detail text-[10.5px] font-medium uppercase leading-none tracking-[0.14em] text-cream transition-colors hover:bg-pine disabled:cursor-wait disabled:opacity-70"
              >
                {authStatus === "checking" ? (
                  "Checking…"
                ) : (
                  <>
                    login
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
                className="inline-flex h-9 items-center gap-2 rounded-full bg-primary px-4 font-detail text-[10.5px] uppercase leading-none tracking-[0.12em] text-cream transition-colors hover:bg-pine"
              >
                Dashboard
                <LuArrowRight size={13} aria-hidden="true" />
              </Link>
            ) : (
              <button
                type="button"
                onClick={handleLogin}
                disabled={authStatus === "checking"}
                className="inline-flex h-9 items-center gap-2 rounded-full bg-primary px-4 font-detail text-[10.5px] uppercase leading-none tracking-[0.12em] text-cream transition-colors hover:bg-pine disabled:cursor-wait disabled:opacity-70"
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
          <MobileNav onClose={closeMenu} onOpenContact={handleContact} />
        )}
      </AnimatePresence>
    </>
  );
};

export default Nav;
