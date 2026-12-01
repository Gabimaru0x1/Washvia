import { useCallback, useEffect, useMemo, useState } from "react";
import { ModalContext } from "./modalContext";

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
    const originalOverflow = document.body.style.overflow;
    const originalPaddingRight = document.body.style.paddingRight;
    const scrollbarWidth =
      window.innerWidth - document.documentElement.clientWidth;
    const bodyPaddingRight =
      Number.parseFloat(window.getComputedStyle(document.body).paddingRight) ||
      0;

    document.body.style.overflow = "hidden";

    if (scrollbarWidth > 0) {
      document.body.style.paddingRight = `${
        bodyPaddingRight + scrollbarWidth
      }px`;
    }

    return () => {
      document.body.style.overflow = originalOverflow;
      document.body.style.paddingRight = originalPaddingRight;
    };
  }, []);

  return (
    <dialog
      open
      aria-modal="true"
      aria-labelledby={labelledBy}
      className="fixed inset-0 z-50 m-0 flex h-full w-full max-h-none max-w-none items-center justify-center border-0 bg-primary/55 p-4 backdrop-blur-sm"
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
