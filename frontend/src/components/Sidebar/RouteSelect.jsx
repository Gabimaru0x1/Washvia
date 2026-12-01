import { LuLayoutDashboard, LuWashingMachine, LuUserRoundCog } from "react-icons/lu";

const RouteSelect = () => {
  return (
    <div className="space-y-1">
      <Route Icon={LuLayoutDashboard} selected={true} title="Overview" />
      <Route Icon={LuWashingMachine} selected={false} title="Washes" />
      <Route Icon={LuUserRoundCog} selected={false} title="Account" />
    </div>
  );
};

const Route = ({ selected, Icon, title }) => {
  return (
    <button
      className={`flex items-center justify-start gap-2 w-full rounded px-2 py-1.5 text-md transition-[box-shadow_background-color_color] cursor-pointer ${selected ? "bg-white text-stone-950 shadow font-medium" : "hover:bg-stone-200 bg-transparent text-stone-500 shadow-none"}`}
    >
      <Icon className={selected ? "text-primary" : ""} />
      <span>{title}</span>
    </button>
  );
};

export default RouteSelect;
