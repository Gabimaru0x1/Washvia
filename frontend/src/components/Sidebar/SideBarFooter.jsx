import { Link } from "react-router-dom";
import { LuHouse, LuLogOut } from "react-icons/lu";

const SideBarFooter = ({ text, ...buttonProps }) => {
  return (
    <div className="mt-auto flex items-center gap-2 border-t border-cream/20 pt-4 text-sm">
      <Link
        to="/"
        className="flex min-w-0 flex-1 items-center justify-center gap-2 rounded-xl px-2 py-2.5 font-medium text-cream/75 transition-colors hover:bg-cream/10 hover:text-cream focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cream/60 focus-visible:ring-offset-2 focus-visible:ring-offset-primary"
      >
        <LuHouse size={18} strokeWidth={1.7} aria-hidden="true" />
        <span className="truncate">Home</span>
      </Link>
      <button
        type="button"
        {...buttonProps}
        className="flex min-w-0 flex-1 items-center justify-center gap-2 rounded-xl px-2 py-2.5 font-medium text-cream/75 transition-colors hover:bg-cream/10 hover:text-cream focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cream/60 focus-visible:ring-offset-2 focus-visible:ring-offset-primary disabled:cursor-wait disabled:opacity-60"
      >
        <LuLogOut size={18} strokeWidth={1.7} aria-hidden="true" />
        <span className="truncate">{text}</span>
      </button>
    </div>
  );
};

export default SideBarFooter;
