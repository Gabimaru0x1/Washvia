import { Link } from "react-router-dom";
import AccountToggle from "./AccountToggle";
import RouteSelect from "./RouteSelect";
import SideBarFooter from "./SideBarFooter";

const Sidebar = ({ text, userName, ...buttonProps }) => {
  return (
    <aside className="mb-5 flex flex-col rounded-2xl bg-primary px-5 py-5 text-cream shadow-sm lg:sticky lg:top-5 lg:mb-0 lg:h-[calc(100vh-40px)]">
      <Link to="/dashboard" className="mb-8 flex items-center gap-3">
        <span className="flex size-10 items-center justify-center rounded-full border border-cream/35 font-display text-2xl leading-none">
          W
        </span>
        <span>
          <span className="block font-display text-2xl leading-none tracking-wide">
            washvia
          </span>
          <span className="mt-1 block font-detail text-[9px] uppercase tracking-[0.2em] text-cream/65">
            garment care
          </span>
        </span>
      </Link>

      <div className="text-cream">
        <AccountToggle userName={userName} />
        <RouteSelect />
      </div>
      <SideBarFooter text={text} {...buttonProps} />
    </aside>
  );
};

export default Sidebar;
