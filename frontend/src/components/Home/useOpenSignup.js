import { useModal } from "../modalContext";
import { useNavigate } from "react-router-dom";

export function useOpenSignup() {
  const { openModal } = useModal();

  return () => openModal("signup");
}

export function useHomeAction(authStatus, action) {
  const { openModal } = useModal();
  const navigate = useNavigate();

  return () => {
    if (authStatus !== "signed-in") {
      openModal("signup");
      return;
    }

    if (action === "pickup") {
      navigate("/dashboard", { state: { openPickupModal: true } });
      return;
    }

    navigate("/dashboard");
  };
}