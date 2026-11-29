import React from "react";
import { Globe, Menu, X } from "lucide-react";
import { Button } from "../../button";
import theme from "../../theme";

const Navbar = ({
    t,
    language,
    toggleLanguage,
    mobileMenuOpen,
    setMobileMenuOpen,
    scrollToSection,
    setShowLogin,
}) => {
    return (
        <nav className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-md border-b border-gray-200">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center h-16">

                    {/* Logo */}
                    <div className="flex items-center space-x-3">

                        <img
                            src="src/components/images/map-logo.png"
                            alt="MAP Logo"
                            className="h-26 w-auto"
                        />

                        <span className={`font-bold text-xl ${theme.class.text}`}>
                            Melana Andespal Properti
                        </span>

                    </div>

                    {/* Desktop */}
                    <div className="hidden md:flex items-center space-x-8">

                        <button
                            onClick={() => scrollToSection("home")}
                            className={`text-gray-700 ${theme.class.textHover} cursor-pointer transition-colors font-medium`}
                        >
                            {t.nav.home}
                        </button>

                        <button
                            onClick={() => scrollToSection("about")}
                            className={`text-gray-700 ${theme.class.textHover} cursor-pointer transition-colors font-medium`}
                        >
                            {t.nav.about}
                        </button>

                        <a
                            onClick={() => scrollToSection("property")}
                            className={`text-gray-700 ${theme.class.textHover} cursor-pointer transition-colors font-medium`}
                        >
                            {t.nav.property}
                        </a>

                        <button
                            onClick={() => scrollToSection("services")}
                            className={`text-gray-700 ${theme.class.textHover} cursor-pointer transition-colors font-medium`}
                        >
                            {t.nav.services}
                        </button>

                        <button
                            onClick={() => scrollToSection("location")}
                            className={`text-gray-700 ${theme.class.textHover} cursor-pointer transition-colors font-medium`}
                        >
                            {t.nav.location}
                        </button>

                        <button
                            onClick={toggleLanguage}
                            className={`flex items-center gap-2 px-3 py-2 rounded-lg border border-gray-300 ${theme.class.borderHover} cursor-pointer transition`}
                        >
                            <Globe className="h-4 w-4" />

                            <span className="text-sm font-medium">
                                {language === "en" ? "EN" : "ID"}
                            </span>
                        </button>

                        <Button
                            onClick={() => setShowLogin(true)}
                            className={theme.class.buttonPrimary}
                        >
                            Admin
                        </Button>

                    </div>

                    {/* Mobile Button */}
                    <button
                        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                        className="md:hidden p-2 rounded-lg hover:bg-gray-100"
                    >
                        {mobileMenuOpen ? (
                            <X className="h-6 w-6" />
                        ) : (
                            <Menu className="h-6 w-6" />
                        )}
                    </button>

                </div>
            </div>

            {/* Mobile Menu */}
            {mobileMenuOpen && (
                <div className="md:hidden bg-white border-t border-gray-200">

                    <div className="px-4 py-4 space-y-3">

                        <button
                            onClick={() => scrollToSection("home")}
                            className="block w-full text-left px-3 py-2 rounded-lg hover:bg-gray-100"
                        >
                            {t.nav.home}
                        </button>

                        <button
                            onClick={() => scrollToSection("about")}
                            className="block w-full text-left px-3 py-2 rounded-lg hover:bg-gray-100"
                        >
                            {t.nav.about}
                        </button>

                        <button
                            onClick={() => scrollToSection("services")}
                            className="block w-full text-left px-3 py-2 rounded-lg hover:bg-gray-100"
                        >
                            {t.nav.services}
                        </button>

                        <button
                            onClick={() => scrollToSection("location")}
                            className="block w-full text-left px-3 py-2 rounded-lg hover:bg-gray-100"
                        >
                            {t.nav.location}
                        </button>

                        <button
                            onClick={() => scrollToSection("contact")}
                            className="block w-full text-left px-3 py-2 rounded-lg hover:bg-gray-100"
                        >
                            {t.nav.contact}
                        </button>

                        <button
                            onClick={toggleLanguage}
                            className="flex items-center gap-2 w-full px-3 py-2 rounded-lg border border-gray-300"
                        >
                            <Globe className="h-4 w-4" />

                            <span className="text-sm font-medium">
                                {language === "en"
                                    ? "English"
                                    : "Indonesia"}
                            </span>
                        </button>

                        <Button
                            onClick={() => setShowLogin(true)}
                            className={`w-full ${theme.class.buttonPrimary}`}
                        >
                            Admin
                        </Button>

                    </div>

                </div>
            )}
        </nav>
    );
};

export default Navbar;