import { Link } from "react-router-dom";
import { useState } from "react";
import { LuChevronDown, LuHouse, LuLogOut } from "react-icons/lu";
import AccountToggle from "./AccountToggle";
import RouteSelect from "./RouteSelect";

const Sidebar = ({ text, userName, role="user", ...buttonProps }) => {
  const [isProfileMenuOpen, setIsProfileMenuOpen] = useState(false);
  const workspacePath = role === "admin" ? "/admin/orders" : "/dashboard";

  function closeProfileMenu() {
    setIsProfileMenuOpen(false);
  }

  return (
    <aside className="relative z-30 mb-4 flex items-center justify-between gap-3 rounded-2xl border-2 border-primary/15 bg-white px-4 py-3 text-primary shadow-[5px_5px_0_rgba(23,63,59,0.12)] md:px-5 lg:sticky lg:top-5 lg:mb-0 lg:h-[calc(100vh-40px)] lg:flex-col lg:items-stretch lg:rounded-3xl lg:px-5 lg:py-5">
      <Link
        to={workspacePath}
        className="flex shrink-0 items-center gap-2 lg:mb-8 lg:gap-3"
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
      </Link>

      <div className="hidden min-w-0 flex-1 md:block lg:hidden">
        <RouteSelect role={role} tabletOnly />
      </div>

      <div className="relative lg:hidden">
        <button
          type="button"
          aria-label={`${userName || "Your account"} options`}
          aria-expanded={isProfileMenuOpen}
          aria-controls="mobile-profile-menu"
          onClick={() => setIsProfileMenuOpen((isOpen) => !isOpen)}
          className="flex size-10 items-center justify-center gap-1 rounded-full border-2 border-primary/20 bg-cream text-sm font-medium text-primary transition-colors hover:bg-[#ffcf4a] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/35"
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
            className="absolute right-0 top-full z-50 mt-2 w-52 rounded-xl border-2 border-primary/20 bg-white p-2 text-sm text-primary shadow-xl"
          >
            <p className="truncate px-3 py-2 font-medium">
              {userName || "Your account"}
            </p>
            <div className="my-1 border-t border-ash/70" />
            <Link
              to="/"
              onClick={closeProfileMenu}
              className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-primary/70 transition-colors hover:bg-[#ffcf4a]/35 hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/35"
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
              className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-primary/70 transition-colors hover:bg-[#ff7a68]/20 hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/35 disabled:cursor-wait disabled:opacity-60"
            >
              <LuLogOut size={17} aria-hidden="true" />
              {text}
            </button>
          </div>
        )}
      </div>

      <div className="hidden flex-1 flex-col lg:flex">
        <AccountToggle userName={userName} role={role} />
        <RouteSelect role={role} text={text} {...buttonProps} />
      </div>
      <RouteSelect role={role} mobileOnly />
    </aside>
  );
};

export default Sidebar;
