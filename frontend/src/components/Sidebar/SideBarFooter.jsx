import { Link } from "react-router-dom";
import { LuHouse, LuLogOut } from "react-icons/lu";

const SideBarFooter = ({ text, ...buttonProps }) => {
  return (
    <div className="mt-auto flex items-center gap-2 border-t-2 border-primary/10 pt-4 text-sm">
      <Link
        to="/"
        className="flex min-w-0 flex-1 items-center justify-center gap-2 rounded-xl px-2 py-2.5 font-medium text-primary/70 transition-colors hover:bg-[#ffcf4a]/40 hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/35 focus-visible:ring-offset-2 focus-visible:ring-offset-white"
      >
        <LuHouse size={18} strokeWidth={1.7} aria-hidden="true" />
        <span className="truncate">Home</span>
      </Link>
      <button
        type="button"
        {...buttonProps}
        className="flex min-w-0 flex-1 items-center justify-center gap-2 rounded-xl px-2 py-2.5 font-medium text-primary/70 transition-colors hover:bg-[#ff7a68]/20 hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/35 focus-visible:ring-offset-2 focus-visible:ring-offset-white disabled:cursor-wait disabled:opacity-60"
      >
        <LuLogOut size={18} strokeWidth={1.7} aria-hidden="true" />
        <span className="truncate">{text}</span>
      </button>
    </div>
  );
};

export default SideBarFooter;
