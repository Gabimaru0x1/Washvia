import { useEffect } from "react";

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
import FooterSection from "../components/Home/FooterSection";

const Home = () => {
  useEffect(() => {
    document.documentElement.classList.add("home-scrollbar");

    return () => {
      document.documentElement.classList.remove("home-scrollbar");
    };
  }, []);

  return (
    <ModalProvider
      modals={{
        login: renderLoginModal,
        signup: renderSignupModal,
      }}
    >
      <div className="min-h-screen bg-cream text-primary">
        <main className="overflow-hidden">
          <Nav />
          <HeroSection />
          <WhySection />
          <AboutSection />
          <ProcessSection />
          <ServiceSection />
          <StartSection />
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

export default Home;
