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
        className="fixed inset-x-0 bottom-0 z-40 border-t border-cream/10 bg-primary/95 pb-[env(safe-area-inset-bottom)] shadow-[0_-8px_24px_rgba(25,45,41,0.12)] backdrop-blur-md md:hidden"
      >
        <div className="mx-auto grid max-w-md grid-cols-3 gap-1 px-2 py-1">
          {routes.map(({ Icon, path, title, end }) => (
            <NavLink
              key={path}
              to={path}
              end={end}
              className={({ isActive }) =>
                `flex min-h-14 flex-col items-center justify-center gap-1 rounded-xl px-2 py-1 text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-cream/60 ${
                  isActive
                    ? "bg-cream text-primary shadow-sm"
                    : "text-cream/70 hover:bg-cream/10 hover:text-cream"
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
                `inline-flex min-h-10 items-center justify-center gap-2 rounded-full px-3 text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/35 ${
                  isActive
                    ? "bg-primary text-cream shadow-sm"
                    : "text-primary/70 hover:bg-primary/5 hover:text-primary"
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
              `flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/35 focus-visible:ring-offset-2 focus-visible:ring-offset-white ${
                isActive
                  ? "bg-primary text-cream shadow-sm"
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
