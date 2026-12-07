import { NavLink } from "react-router-dom";
import {
  LuLayoutDashboard,
  LuWashingMachine,
  LuUserRoundCog,
} from "react-icons/lu";
import SideBarFooter from "./SideBarFooter";

const RouteSelect = ({
  text,
  mobileOnly = false,
  tabletOnly = false,
  ...buttonProps
}) => {
  const routes = [
    { Icon: LuLayoutDashboard, path: "/dashboard", title: "Overview", end: true },
    { Icon: LuWashingMachine, path: "/dashboard/washes", title: "Washes" },
    { Icon: LuUserRoundCog, path: "/dashboard/account", title: "Account" },
  ];

  if (mobileOnly) {
    return (
      <nav
        aria-label="Dashboard"
        className="fixed inset-x-3 bottom-[calc(0.75rem+env(safe-area-inset-bottom))] z-40 mx-auto max-w-lg rounded-2xl border border-ash/80 bg-white/95 p-1.5 shadow-[0_8px_28px_rgba(25,45,41,0.16)] backdrop-blur-md md:hidden"
      >
        <div className="grid grid-cols-3 gap-1">
          {routes.map(({ Icon, path, title, end }) => (
            <NavLink
              key={path}
              to={path}
              end={end}
              className={({ isActive }) =>
                `flex min-h-14 flex-col items-center justify-center gap-1 rounded-xl px-2 py-1 text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-primary/45 ${
                  isActive
                    ? "bg-primary text-cream shadow-sm"
                    : "text-primary/65 hover:bg-cream hover:text-primary"
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <Icon
                    size={20}
                    strokeWidth={isActive ? 2.1 : 1.7}
                    aria-hidden="true"
                  />
                  <span>{title}</span>
                </>
              )}
            </NavLink>
          ))}
        </div>
      </nav>
    );
  }

  if (tabletOnly) {
    return (
      <nav aria-label="Dashboard" className="w-full">
        <div className="flex items-center justify-center gap-1">
          {routes.map(({ Icon, path, title, end }) => (
            <NavLink
              key={path}
              to={path}
              end={end}
              className={({ isActive }) =>
                `inline-flex min-h-10 items-center justify-center gap-2 rounded-xl px-3 text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/35 ${
                  isActive
                    ? "bg-primary text-cream shadow-sm"
                    : "text-primary/70 hover:bg-[#e6ece4] hover:text-primary"
                }`
              }
            >
              <Icon size={16} strokeWidth={1.8} aria-hidden="true" />
              <span>{title}</span>
            </NavLink>
          ))}
        </div>
      </nav>
    );
  }

  return (
    <div className="flex flex-1 flex-col">
      <div className="space-y-1">
        <p className="mb-3 px-2 font-detail text-[9px] uppercase tracking-[0.2em] text-primary/60">
          Workspace
        </p>
        {routes.map(({ Icon, path, title, end }) => (
          <NavLink
            key={path}
            to={path}
            end={end}
            className={({ isActive }) =>
            `flex w-full items-center gap-3 rounded-xl px-3 py-3 text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/35 focus-visible:ring-offset-2 focus-visible:ring-offset-white ${
                isActive
                ? "bg-[#e6ece4] font-medium text-primary shadow-sm"
                  : "text-primary/70 hover:bg-primary/5 hover:text-primary"
              }`
            }
          >
            <Icon size={18} strokeWidth={1.7} aria-hidden="true" />
            <span>{title}</span>
          </NavLink>
        ))}
      </div>
      <SideBarFooter text={text} {...buttonProps} />
    </div>
  );
};

export default RouteSelect;
