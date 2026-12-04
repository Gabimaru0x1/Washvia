import { NavLink } from "react-router-dom";
import {
  LuLayoutDashboard,
  LuWashingMachine,
  LuUserRoundCog,
} from "react-icons/lu";
import SideBarFooter from "./SideBarFooter";

const RouteSelect = ({ text, mobileOnly = false, ...buttonProps }) => {
  const routes = [
    { Icon: LuLayoutDashboard, path: "/dashboard", title: "Overview", end: true },
    { Icon: LuWashingMachine, path: "/dashboard/washes", title: "Washes" },
    { Icon: LuUserRoundCog, path: "/dashboard/account", title: "Account" },
  ];

  if (mobileOnly) {
    return (
      <nav
        aria-label="Dashboard"
        className="fixed inset-x-0 bottom-0 z-40 border-t border-cream/10 bg-primary pb-[env(safe-area-inset-bottom)] shadow-[0_-8px_24px_rgba(25,45,41,0.12)] lg:hidden"
      >
        <div className="mx-auto grid max-w-md grid-cols-3">
          {routes.map(({ Icon, path, title, end }) => (
            <NavLink
              key={path}
              to={path}
              end={end}
              className={({ isActive }) =>
                `flex min-h-16 flex-col items-center justify-center gap-1 px-2 py-2 text-[11px] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-cream/60 ${
                  isActive
                    ? "text-[#dce4d8]"
                    : "text-cream/65 hover:text-cream"
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <Icon
                    size={19}
                    strokeWidth={isActive ? 2 : 1.7}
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

  return (
    <div className="flex flex-1 flex-col">
      <div className="space-y-1">
        <p className="mb-3 px-2 font-detail text-[9px] uppercase tracking-[0.2em] text-cream/50">
          Workspace
        </p>
        {routes.map(({ Icon, path, title, end }) => (
          <NavLink
            key={path}
            to={path}
            end={end}
            className={({ isActive }) =>
              `flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm transition-colors ${
                isActive
                  ? "bg-cream text-primary shadow-sm"
                  : "text-cream/75 hover:bg-cream/10 hover:text-cream"
              }`
            }
          >
            <Icon size={18} strokeWidth={1.7} />
            <span>{title}</span>
          </NavLink>
        ))}
      </div>
      <SideBarFooter text={text} {...buttonProps} />
    </div>
  );
};

export default RouteSelect;
