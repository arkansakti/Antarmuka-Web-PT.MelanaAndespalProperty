import React from "react";
import { Phone, MapPin, Mail, Instagram, Facebook } from "lucide-react"; 
import { useLanguage } from "../../../contexts/LanguageContext";
import { companyInfo } from "../../../mock";
import theme from "../../theme";
import mapLogo from "../../images/map-logo.png";

const Footer = () => {
    const { t } = useLanguage();

    return (
        <footer
            className={`bg-linear-to-br ${theme.class.gradient} text-white py-12 px-4 sm:px-6 lg:px-8`}
        >
            <div className="max-w-7xl mx-auto">

                <div className="grid md:grid-cols-2 gap-12 mb-8">

                    {/* KOLOM KIRI */}
                    <div>
                        <div className="flex items-center space-x-3 mb-4">
                            <img
                                src={mapLogo}
                                alt="MAP"
                                className="h-20 w-auto object-contain"
                            />
                            <span className="font-bold text-2xl">
                                {companyInfo.name}
                            </span>
                        </div>
                        
                        <p className="text-red-100 max-w-md">
                            {t.footer.description}
                        </p>
                    </div>

                    {/* KOLOM KANAN */}
                    <div>
                        <h3 className="font-bold text-lg mb-4 mt-2">
                            {t.footer.contactInfo}
                        </h3>

                        <div className="space-y-4">
                            
                            <a
                                href={`tel:${companyInfo.phone}`}
                                className="flex items-center space-x-3 text-red-100 hover:text-white transition-colors"
                            >
                                <Phone className="h-5 w-5" />
                                <span>{companyInfo.phone}</span>
                            </a>

                            <a
                                href="mailto:dummy@email.com"
                                className="flex items-center space-x-3 text-red-100 hover:text-white transition-colors"
                            >
                                <Mail className="h-5 w-5" />
                                <span>dummy@email.com</span>
                            </a>

                            <div className="flex items-start space-x-3 text-red-100">
                                <MapPin className="h-5 w-5 mt-1 shrink-0" />
                                <span className="text-sm max-w-sm">
                                    {companyInfo.address}
                                </span>
                            </div>

                            {/* SOSIAL MEDIA BUTTONS */}
                            <div className="flex space-x-5 pt-4">
                                <a 
                                    href="https://www.instagram.com/melanaandespalproperti?igsh=NnhodjBsamM2MWNs" 
                                    target="_blank" 
                                    rel="noopener noreferrer"
                                    className="text-red-100 hover:text-white transform hover:scale-110 transition-all"
                                >
                                    <Instagram className="h-6 w-6" />
                                </a>
                                <a 
                                    href="https://www.facebook.com/share/1HUtQNnzUv/" 
                                    target="_blank" 
                                    rel="noopener noreferrer"
                                    className="text-red-100 hover:text-white transform hover:scale-110 transition-all"
                                >
                                    <Facebook className="h-6 w-6" />
                                </a>
                            </div>

                        </div>
                    </div>

                </div>

                {/* Bagian Bawah: Copyright & Legalitas */}
                <div className="border-t border-red-700 pt-8 flex flex-col md:flex-row justify-between items-center text-red-100 text-sm space-y-4 md:space-y-0">
                    <p>
                        &copy; {new Date().getFullYear()} {companyInfo.name}.{" "}
                        {t.footer.rights}
                    </p>

                    <div className="flex space-x-6">
                        <a href="#" className="hover:text-white transition-colors">
                            Kebijakan Privasi
                        </a>
                        <a href="#" className="hover:text-white transition-colors">
                            Syarat & Ketentuan
                        </a>
                    </div>
                </div>

            </div>
        </footer>
    );
};

export default Footer;