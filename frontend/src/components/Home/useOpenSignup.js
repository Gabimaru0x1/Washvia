import { useModal } from "../modalContext";

export function useOpenSignup() {
  const { openModal } = useModal();

  return () => openModal("signup");
}