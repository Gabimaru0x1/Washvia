import { NavLink } from "react-router-dom";
import {
  LuLayoutDashboard,
  LuWashingMachine,
  LuUserRoundCog,
} from "react-icons/lu";
import SideBarFooter from "./SideBarFooter";

const RouteSelect = ({ text, ...buttonProps }) => {
  const routes = [
    { Icon: LuLayoutDashboard, path: "/dashboard", title: "Overview", end: true },
    { Icon: LuWashingMachine, path: "/dashboard/washes", title: "Washes" },
    { Icon: LuUserRoundCog, path: "/dashboard/account", title: "Account" },
  ];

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
