import { useEffect, useState } from "react";
import { ModalContext } from "./modalContext";

export function ModalProvider({ children, modals }) {
  const [activeModal, setActiveModal] = useState(null);

  const openModal = (name) => setActiveModal(name);
  const closeModal = () => setActiveModal(null);
  const renderModal = activeModal === null ? null : modals[activeModal];

  return (
    <ModalContext.Provider value={{ openModal, closeModal }}>
      {children}

      {renderModal && (
        <Modal onClose={closeModal}>{renderModal(closeModal, openModal)}</Modal>
      )}
    </ModalContext.Provider>
  );
}

const Modal = ({ onClose, children }) => {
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

  const handleClose = (event) => {
    if (event.target === event.currentTarget) onClose();
  };

  return (
    <div
      className="fixed inset-0 z-40 flex items-center justify-center overflow-y-auto bg-primary/55 px-4 py-6 backdrop-blur-sm"
      onClick={handleClose}
    >
      {children}
    </div>
  );
};
