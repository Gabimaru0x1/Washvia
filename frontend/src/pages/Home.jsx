import { useEffect, useState } from "react";

import Nav from "../components/Home/Nav";
import { ModalProvider } from "../components/Modal";
import Login from "./Login";
import Signup from "./Signup";
import HeroSection from "../components/Home/HeroSection";
import WhySection from "../components/Home/WhySection";
import AboutSection from "../components/Home/AboutSection";
import ProcessSection from "../components/Home/ProcessSection";
import ServiceSection from "../components/Home/ServiceSection";
import StartSection from "../components/Home/StartSection";
import FooterSection, {
  ContactModal,
} from "../components/Home/FooterSection";

const Home = () => {
  const [authStatus, setAuthStatus] = useState("checking");

  useEffect(() => {
    document.documentElement.classList.add("home-scrollbar");

    return () => {
      document.documentElement.classList.remove("home-scrollbar");
    };
  }, []);

  useEffect(() => {
    const controller = new AbortController();

    async function checkAuthentication() {
      try {
        const response = await fetch("/api/v1/users/me", {
          credentials: "include",
          signal: controller.signal,
        });

        if (response.status === 401) {
          setAuthStatus("signed-out");
          return;
        }

        if (!response.ok) {
          throw new Error(
            `Could not check authentication (HTTP ${response.status})`,
          );
        }

        setAuthStatus("signed-in");
      } catch (error) {
        if (error.name !== "AbortError") {
          console.error("Authentication check failed:", error);
          setAuthStatus("unknown");
        }
      }
    }

    void checkAuthentication();

    return () => controller.abort();
  }, []);

  return (
    <ModalProvider
      modals={{
        login: renderLoginModal,
        signup: renderSignupModal,
        contact: renderContactModal,
      }}
    >
      <div className="min-h-screen bg-cream text-primary">
        <main className="overflow-hidden">
          <Nav authStatus={authStatus} />
          <HeroSection authStatus={authStatus} />
          <WhySection authStatus={authStatus} />
          <AboutSection />
          <ProcessSection />
          <ServiceSection />
          <StartSection authStatus={authStatus} />
          <FooterSection />
        </main>
      </div>
    </ModalProvider>
  );
};

function LoginModal({ closeModal, openModal }) {
  return (
    <Login onClose={closeModal} onSwitchMode={() => openModal("signup")} />
  );
}

function SignupModal({ closeModal, openModal }) {
  return (
    <Signup onClose={closeModal} onSwitchMode={() => openModal("login")} />
  );
}

const renderLoginModal = (closeModal, openModal) => (
  <LoginModal closeModal={closeModal} openModal={openModal} />
);

const renderSignupModal = (closeModal, openModal) => (
  <SignupModal closeModal={closeModal} openModal={openModal} />
);

const renderContactModal = (closeModal) => (
  <ContactModal onClose={closeModal} />
);

export default Home;
