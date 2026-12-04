import { LuX } from "react-icons/lu";

const ModalCloseButton = ({ onClick, autoFocus = false }) => {
  return (
    <button
      type="button"
      aria-label="Close modal"
      onClick={onClick}
      autoFocus={autoFocus}
      className="shrink-0 rounded-full border border-ash p-2 text-primary transition-colors hover:bg-primary/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40"
    >
      <LuX size={18} aria-hidden="true" />
    </button>
  );
};

export default ModalCloseButton;
