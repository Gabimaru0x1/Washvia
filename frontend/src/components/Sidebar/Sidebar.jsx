import { Link } from "react-router-dom";
import { useState } from "react";
import { LuChevronDown, LuHouse, LuLogOut } from "react-icons/lu";
import AccountToggle from "./AccountToggle";
import RouteSelect from "./RouteSelect";

const Sidebar = ({ text, userName, ...buttonProps }) => {
  const [isProfileMenuOpen, setIsProfileMenuOpen] = useState(false);

  function closeProfileMenu() {
    setIsProfileMenuOpen(false);
  }

  return (
    <aside className="relative z-30 mb-4 flex items-center justify-between rounded-2xl bg-primary px-4 py-3 text-cream shadow-sm lg:sticky lg:top-5 lg:mb-0 lg:h-[calc(100vh-40px)] lg:flex-col lg:items-stretch lg:px-5 lg:py-5">
      <Link
        to="/dashboard"
        className="flex items-center gap-2 lg:mb-8 lg:gap-3"
      >
        <span className="flex size-9 items-center justify-center rounded-full border border-cream/35 font-display text-xl leading-none lg:size-10 lg:text-2xl">
          W
        </span>
        <span>
          <span className="block font-display text-xl leading-none tracking-wide lg:text-2xl">
            washvia
          </span>
          <span className="mt-1 hidden font-detail text-[9px] uppercase tracking-[0.2em] text-cream/65 lg:block">
            garment care
          </span>
        </span>
      </Link>

      <div className="relative lg:hidden">
        <button
          type="button"
          aria-label={`${userName || "Your account"} options`}
          aria-expanded={isProfileMenuOpen}
          aria-controls="mobile-profile-menu"
          onClick={() => setIsProfileMenuOpen((isOpen) => !isOpen)}
          className="flex size-10 items-center justify-center gap-1 rounded-full border border-cream/25 text-sm font-medium transition-colors hover:bg-cream/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cream/60"
        >
          <span>{userName?.charAt(0)?.toUpperCase() || "W"}</span>
          <LuChevronDown
            size={14}
            className={`transition-transform ${isProfileMenuOpen ? "rotate-180" : ""}`}
            aria-hidden="true"
          />
        </button>
        {isProfileMenuOpen && (
          <div
            id="mobile-profile-menu"
            className="absolute right-0 top-full z-50 mt-2 w-52 rounded-xl border border-cream/15 bg-primary p-2 text-sm shadow-xl"
          >
            <p className="truncate px-3 py-2 font-medium">
              {userName || "Your account"}
            </p>
            <div className="my-1 border-t border-cream/15" />
            <Link
              to="/"
              onClick={closeProfileMenu}
              className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-cream/80 transition-colors hover:bg-cream/10 hover:text-cream focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cream/60"
            >
              <LuHouse size={17} aria-hidden="true" />
              Home
            </Link>
            <button
              type="button"
              {...buttonProps}
              onClick={() => {
                closeProfileMenu();
                buttonProps.onClick?.();
              }}
              className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-cream/80 transition-colors hover:bg-cream/10 hover:text-cream focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cream/60 disabled:cursor-wait disabled:opacity-60"
            >
              <LuLogOut size={17} aria-hidden="true" />
              {text}
            </button>
          </div>
        )}
      </div>

      <div className="hidden flex-1 flex-col text-cream lg:flex">
        <AccountToggle userName={userName} />
        <RouteSelect text={text} {...buttonProps} />
      </div>
      <RouteSelect mobileOnly />
    </aside>
  );
};

export default Sidebar;
