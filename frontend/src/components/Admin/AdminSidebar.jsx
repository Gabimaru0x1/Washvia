import { Link, NavLink } from "react-router-dom";
import {
  LuHouse,
  LuLogOut,
  LuWashingMachine,
} from "react-icons/lu";

const AdminSidebar = ({ userName, onLogout, isLoggingOut }) => {
  return (
    <aside className="relative z-30 mb-4 flex items-center justify-between gap-3 rounded-2xl border-2 border-primary/15 bg-cream px-4 py-3 text-primary shadow-[5px_5px_0_rgba(23,63,59,0.12)] md:px-5 lg:sticky lg:top-5 lg:mb-0 lg:h-[calc(100vh-40px)] lg:flex-col lg:items-stretch lg:rounded-3xl lg:px-5 lg:py-5">
      <Link
        to="/admin/orders"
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

      <nav
        aria-label="Admin navigation"
        className="flex items-center gap-1 rounded-full border border-primary/10 bg-[#72cfc1]/20 p-1 lg:w-full lg:flex-col lg:items-stretch lg:rounded-2xl lg:border-0 lg:bg-transparent lg:p-0"
      >
        <NavLink
          to="/admin/orders"
          className={({ isActive }) =>
            `flex min-h-10 items-center gap-2 rounded-xl px-3 text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/35 ${
              isActive
                ? "bg-[#72cfc1]/55 font-medium text-primary shadow-sm"
                : "text-primary/70 hover:bg-[#ffcf4a]/35 hover:text-primary"
            }`
          }
        >
          <LuWashingMachine size={18} aria-hidden="true" />
          <span>Orders</span>
        </NavLink>
      </nav>

      <div className="flex items-center gap-2 lg:mt-auto lg:w-full lg:border-t lg:border-ash/70 lg:pt-4">
        <div className="hidden min-w-0 flex-1 items-center gap-3 lg:flex">
          <span className="flex size-10 shrink-0 items-center justify-center rounded-full border-2 border-primary/15 bg-[#ffcf4a] font-display text-lg">
            {userName?.charAt(0)?.toUpperCase() || "W"}
          </span>
          <span className="truncate text-sm font-medium">{userName}</span>
        </div>

        <Link
          to="/"
          aria-label="Go to home"
          className="flex size-10 items-center justify-center rounded-xl text-primary/70 hover:bg-[#ffcf4a]/35 hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/35"
        >
          <LuHouse size={18} aria-hidden="true" />
        </Link>

        <button
          type="button"
          aria-label={isLoggingOut ? "Logging out" : "Log out"}
          onClick={onLogout}
          disabled={isLoggingOut}
          className="flex min-h-10 items-center gap-2 rounded-xl px-3 text-sm font-medium text-primary/70 hover:bg-[#ff7a68]/20 hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/35 disabled:cursor-wait disabled:opacity-60"
        >
          <LuLogOut size={18} aria-hidden="true" />
          <span className="hidden sm:inline">
            {isLoggingOut ? "Logging out…" : "Log out"}
          </span>
        </button>
      </div>
    </aside>
  );
};

export default AdminSidebar;