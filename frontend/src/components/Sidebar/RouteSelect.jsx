import { NavLink } from "react-router-dom";
import {
  LuLayoutDashboard,
  LuWashingMachine,
  LuUserRoundCog,
  LuUsers,
} from "react-icons/lu";
import SideBarFooter from "./SideBarFooter";

const RouteSelect = ({
  role = "user",
  text,
  mobileOnly = false,
  tabletOnly = false,
  ...buttonProps
}) => {
  const userRoutes = [
    {
      Icon: LuLayoutDashboard,
      path: "/dashboard",
      title: "Overview",
      end: true,
    },
    { Icon: LuWashingMachine, path: "/dashboard/washes", title: "Washes" },
    { Icon: LuUserRoundCog, path: "/dashboard/account", title: "Account" },
  ];

  const adminRoutes = [
    {
      Icon: LuWashingMachine,
      path: "/admin/washes",
      title: "Washes",
      end: true,
    },
    {
      Icon: LuUsers,
      path: "/admin/users",
      title: "Users",
    },
  ];

  const routes = role === "admin" ? adminRoutes : userRoutes;
  const navLabel = role === "admin" ? "Admin navigation" : "Dashboard";

  if (mobileOnly) {
    return (
      <nav
        aria-label={navLabel}
        className="fixed inset-x-3 bottom-[calc(0.75rem+env(safe-area-inset-bottom))] z-40 mx-auto max-w-lg rounded-lg border border-ash/80 bg-white/95 p-1.5 shadow-[0_8px_24px_rgba(23,63,59,0.12)] backdrop-blur-md md:hidden"
      >
        <div className={`grid ${role === "admin" ? "grid-cols-2" : "grid-cols-3"} gap-1`}>
          {routes.map(({ Icon, path, title, end }) => (
            <NavLink
              key={path}
              to={path}
              end={end}
              className={({ isActive }) =>
                `flex min-h-12 flex-row items-center justify-center gap-1.5 rounded-lg px-1.5 py-2 text-[11px] font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-primary/45 ${
                  isActive
                    ? "bg-[#72cfc1]/55 font-semibold text-primary"
                    : "text-primary/70 hover:bg-[#ff7a68]/30 hover:text-primary"
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <Icon
                    size={18}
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
      <nav aria-label={navLabel} className="w-full">
        <div className="flex items-center justify-center gap-1">
          {routes.map(({ Icon, path, title, end }) => (
            <NavLink
              key={path}
              to={path}
              end={end}
              className={({ isActive }) =>
                `inline-flex min-h-10 items-center justify-center gap-2 rounded-xl px-3 text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/35 ${
                  isActive
                    ? "bg-[#72cfc1]/55 font-semibold text-primary shadow-sm"
                    : "text-primary/70 hover:bg-[#ffcf4a]/45 hover:text-primary"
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
          {role === "admin" ? "Admin workspace" : "Workspace"}
        </p>
        {routes.map(({ Icon, path, title, end }) => (
          <NavLink
            key={path}
            to={path}
            end={end}
            className={({ isActive }) =>
              `flex w-full items-center gap-3 rounded-xl px-3 py-3 text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/35 focus-visible:ring-offset-2 focus-visible:ring-offset-white ${
                isActive
                  ? "bg-[#72cfc1]/55 font-semibold text-primary shadow-sm"
                  : "text-primary/70 hover:bg-[#ffcf4a]/35 hover:text-primary"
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
