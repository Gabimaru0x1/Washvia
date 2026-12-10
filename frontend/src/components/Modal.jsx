import { useCallback, useEffect, useMemo, useState } from "react";
import { ModalContext } from "./modalContext";
import {
  lockModalScroll,
  unlockModalScroll,
} from "../utils/modalScrollLock";

export function ModalProvider({ children, modals }) {
  const [activeModal, setActiveModal] = useState(null);

  const openModal = useCallback((name) => setActiveModal(name), []);
  const closeModal = useCallback(() => setActiveModal(null), []);
  const contextValue = useMemo(
    () => ({ openModal, closeModal }),
    [openModal, closeModal],
  );
  const renderModal = activeModal === null ? null : modals[activeModal];

  return (
    <ModalContext.Provider value={contextValue}>
      {children}

      {renderModal && (
        <Modal
          onClose={closeModal}
          labelledBy={`${activeModal}-modal-title`}
        >
          {renderModal(closeModal, openModal)}
        </Modal>
      )}
    </ModalContext.Provider>
  );
}

const Modal = ({ onClose, labelledBy, children }) => {
  useEffect(() => {
    lockModalScroll();
    return unlockModalScroll;
  }, []);

  return (
    <dialog
      open
      aria-modal="true"
      aria-labelledby={labelledBy}
      className="fixed inset-0 z-50 m-0 flex h-full w-full max-h-none max-w-none items-center justify-center border-0 bg-primary/70 p-3 backdrop-blur-md sm:p-5"
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onKeyDown={(event) => {
        if (event.key === "Escape") onClose();
      }}
    >
      <button
        type="button"
        aria-label="Close dialog"
        className="absolute inset-0 size-full cursor-default"
        onClick={onClose}
      />
      {children}
    </dialog>
  );
};
