import { LuX } from "react-icons/lu";

const ModalCloseButton = ({ onClick, autoFocus = false }) => {
  return (
    <button
      type="button"
      aria-label="Close modal"
      onClick={onClick}
      autoFocus={autoFocus}
      className="shrink-0 rounded-lg border-2 border-primary/15 bg-white p-2 text-primary transition-colors hover:bg-[#ffcf4a] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40"
    >
      <LuX size={18} aria-hidden="true" />
    </button>
  );
};

export default ModalCloseButton;
