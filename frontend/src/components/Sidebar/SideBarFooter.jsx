const SideBarFooter = ({ text, ...buttonProps }) => {
  return (
    <div className="mt-auto border-t border-cream/20 pt-4 text-sm">
      <button
        type="button"
        {...buttonProps}
        className="w-full rounded-xl px-3 py-2.5 text-center font-medium text-cream/75 transition-colors hover:bg-cream/10 hover:text-cream disabled:cursor-wait disabled:opacity-60"
      >
        {text}
      </button>
    </div>
  );
};

export default SideBarFooter;
