import { useModal } from "../modalContext";
import { useNavigate } from "react-router-dom";

export function useOpenSignup() {
  const { openModal } = useModal();

  return () => openModal("signup");
}

export function useHomeAction(authStatus, action) {
  const { openModal } = useModal();
  const navigate = useNavigate();

  return async () => {
    let currentAuthStatus = authStatus;

    if (currentAuthStatus === "checking") {
      try {
        const response = await fetch("/api/v1/users/me", {
          credentials: "include",
        });

        if (response.status === 401) {
          currentAuthStatus = "signed-out";
        } else if (response.ok) {
          currentAuthStatus = "signed-in";
        } else {
          throw new Error(
            `Could not check authentication (HTTP ${response.status})`,
          );
        }
      } catch (error) {
        console.error("Authentication check failed:", error);
        openModal("login");
        return;
      }
    }

    if (currentAuthStatus !== "signed-in") {
      openModal("signup");
      return;
    }

    if (action === "pickup") {
      void navigate("/dashboard", { state: { openPickupModal: true } });
      return;
    }

    void navigate("/dashboard");
  };
}