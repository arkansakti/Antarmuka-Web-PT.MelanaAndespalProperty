import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useLanguage } from "../contexts/LanguageContext";
import Navbar from "../components/ui/landing/Navbar";
import Hero from "../components/ui/landing/Hero";
import About from "../components/ui/landing/About";
import PropertyPreview from "../components/ui/landing/PropertyPreview";
import Services from "../components/ui/landing/Services";
import Location from "../components/ui/landing/Location";
import Footer from "../components/ui/landing/Footer";
import LoginModal from "../components/ui/landing/LoginModal";
import ContactModal from "../components/ui/landing/ContactModal";
import { companyInfo } from "../mock";

const Landing = () => {
  const navigate = useNavigate();
  const { language, toggleLanguage, t } = useLanguage();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [showLogin, setShowLogin] = useState(false);
  const [showContactModal, setShowContactModal] = useState(false);
  const [currentHero, setCurrentHero] = useState(0);

  const [loginData, setLoginData] = useState({
    username: "",
    password: "",
  });

  const heroImages = [
    "src/components/images/hero1.jpeg",
    "src/components/images/hero2.jpeg",
    "src/components/images/hero3.jpeg",
    "src/components/images/hero4.png",
  ];

  const scrollToSection = (id) => {
    document
      .getElementById(id)
      ?.scrollIntoView({
        behavior: "smooth",
      });

    setMobileMenuOpen(false);
  };

  const handleLogin = async (e) => {
    e.preventDefault();

    // Siapkan data untuk dikirim ke FastAPI
    const formData = new URLSearchParams();
    formData.append("username", loginData.username);
    formData.append("password", loginData.password);

    try {
      // Tembak endpoint API backend kita
      const response = await fetch("http://localhost:8000/api/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
        },
        body: formData,
      });

      if (response.ok) {
        // Jika berhasil, simpan Token dan masuk ke halaman Admin
        const data = await response.json();
        localStorage.setItem("adminToken", data.access_token);
        
        setShowLogin(false);
        navigate("/admin");
      } else {
        const errorData = await response.json();
        alert(`Login Gagal: ${errorData.detail}`);
      }
    } catch (error) {
      // Fallback mode frontend saat backend belum terhubung
      console.warn("Backend tidak aktif, masuk dengan mode frontend:", error);
      localStorage.setItem("adminToken", "frontend-mock-token");
      setShowLogin(false);
      navigate("/admin");
    }
  };

  return (
    <div className="min-h-screen bg-white">

      <Navbar
        t={t}
        language={language}
        toggleLanguage={toggleLanguage}
        mobileMenuOpen={mobileMenuOpen}
        setMobileMenuOpen={setMobileMenuOpen}
        scrollToSection={scrollToSection}
        setShowLogin={setShowLogin}
      />

      <Hero
        t={t}
        companyInfo={companyInfo}
        heroImages={heroImages}
        currentHero={currentHero}
        setCurrentHero={setCurrentHero}
        setShowContactModal={setShowContactModal}
      />

      <About />

      <PropertyPreview />

      <Services />

      <Location />

      <Footer />

      <LoginModal
        showLogin={showLogin}
        setShowLogin={setShowLogin}
        loginData={loginData}
        setLoginData={setLoginData}
        handleLogin={handleLogin}
      />

      <ContactModal
        showContactModal={showContactModal}
        setShowContactModal={setShowContactModal}
        whatsappLink="https://wa.me/6281369477211"
        instagramLink="https://www.instagram.com/melanaandespalproperti?igsh=NnhodjBsamM2MWNs"
        facebookLink="https://www.facebook.com/share/1HUtQNnzUv/"
      />

    </div>
  );
};

export default Landing;