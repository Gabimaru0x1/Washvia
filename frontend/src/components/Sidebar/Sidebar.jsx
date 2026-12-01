import AccountToggle from "./AccountToggle";
import RouteSelect from "./RouteSelect";
import SideBarFooter from "./SideBarFooter";

const Sidebar = ({ text, ...buttonProps }) => {
  return (
    <div>
      <div className="overflow-y-hidden sticky top-4 h-[calc(100vh-32px-48px)]">
        <AccountToggle />
        <RouteSelect />
      </div>

       <SideBarFooter text={text} {...buttonProps} />
    </div>
  );
};

export default Sidebar;
