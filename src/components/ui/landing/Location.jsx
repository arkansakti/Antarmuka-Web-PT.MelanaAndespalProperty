import React, { useState, useEffect } from "react";
import { MapPin, Phone, Clock } from "lucide-react";
import { useLanguage } from "../../../contexts/LanguageContext";
import { companyInfo } from "../../../mock";
import { Card, CardHeader, CardTitle, CardContent } from "../../card";
import { Button } from "../../button";
import theme from "../../theme";

// Fungsi untuk mengecek status Open / Closed berdasarkan jam & hari ini
const getBusinessStatus = (hoursObj) => {
    const now = new Date();
    const days = ['sunday', 'monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday'];
    const currentDay = days[now.getDay()];
    const todayHours = hoursObj[currentDay];

    if (!todayHours || todayHours.toLowerCase() === 'closed') {
        return { isOpen: false, label: 'Closed' };
    }

    try {
        const [startStr, endStr] = todayHours.split(' - ');
        const [startHour, startMinute] = startStr.split(':').map(Number);
        const [endHour, endMinute] = endStr.split(':').map(Number);

        const currentMinutes = now.getHours() * 60 + now.getMinutes();
        const startMinutes = startHour * 60 + startMinute;
        const endMinutes = endHour * 60 + endMinute;

        const isOpen = currentMinutes >= startMinutes && currentMinutes < endMinutes;

        return {
            isOpen,
            label: isOpen ? 'Open Now' : 'Closed'
        };
    } catch (error) {
        return { isOpen: false, label: 'Closed' };
    }
};

const Location = () => {
    const { t } = useLanguage();
    
    // State untuk memicu re-render agar waktu selalu mutakhir
    const [businessStatus, setBusinessStatus] = useState({ isOpen: false, label: 'Checking...' });

    useEffect(() => {
        // Cek status saat pertama kali load
        setBusinessStatus(getBusinessStatus(companyInfo.hours));
        
        // Opsional: Update status setiap menit
        const interval = setInterval(() => {
            setBusinessStatus(getBusinessStatus(companyInfo.hours));
        }, 60000);
        return () => clearInterval(interval);
    }, []);

    return (
        <section
            id="location"
            className={`py-20 px-4 sm:px-6 lg:px-8 ${theme.class.light}`}
        >
            <div className="max-w-7xl mx-auto">

                <div className="text-center mb-16">
                    <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
                        {t.location.title}
                    </h2>
                </div>

                <div className="grid lg:grid-cols-2 gap-12">

                    {/* Informasi */}
                    <div className="space-y-6">

                        <Card className="border-2">
                            <CardHeader>
                                <CardTitle className="flex items-center text-lg">
                                    <MapPin className={`mr-3 h-5 w-5 ${theme.class.text}`} />
                                    {t.location.address}
                                </CardTitle>
                            </CardHeader>

                            <CardContent>
                                <p className="text-gray-700">
                                    {companyInfo.address}
                                </p>
                            </CardContent>
                        </Card>

                        <Card className="border-2">
                            <CardHeader>
                                <CardTitle className="flex items-center text-lg">
                                    <Phone className={`mr-3 h-5 w-5 ${theme.class.text}`} />
                                    {t.location.phone}
                                </CardTitle>
                            </CardHeader>

                            <CardContent>
                                <a
                                    href={`tel:${companyInfo.phone}`}
                                    className={`${theme.class.text} hover:underline font-medium`}
                                >
                                    {companyInfo.phone}
                                </a>
                            </CardContent>
                        </Card>

                        <Card className="border-2">
                            <CardHeader>
                                <CardTitle className="flex items-center text-lg">
                                    <Clock className={`mr-3 h-5 w-5 ${theme.class.text}`} />
                                    {t.location.hours}
                                </CardTitle>
                            </CardHeader>

                            <CardContent>
                                <p className="text-gray-700 mb-2">
                                    {t.location.hoursDetail}
                                </p>

                                {/* BADGE STATUS JAM OPERASIONAL DINAMIS */}
                                <div className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium transition-colors ${
                                    businessStatus.isOpen 
                                        ? "bg-green-50 text-green-700" 
                                        : "bg-red-50 text-red-700"
                                }`}>
                                    <div className={`w-2 h-2 rounded-full mr-2 ${
                                        businessStatus.isOpen ? "bg-green-500" : "bg-red-500"
                                    }`}></div>
                                    {businessStatus.label}
                                </div>
                            </CardContent>
                        </Card>

                    </div>

                    {/* Maps */}
                    <div className="rounded-2xl overflow-hidden shadow-2xl border-4 border-white h-112.5">

                        <iframe
                            title="location-map"
                            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d9178.300925961797!2d105.27529681774841!3d-5.4051554305195095!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e40dbb3669269a5%3A0xb8feaea6722285d2!2sMelana%20Andespal%20(MAP)!5e0!3m2!1sid!2sid!4v1786088656998!5m2!1sid!2sid"
                            width="650"
                            height="450"
                            className="w-full h-full"
                            style={{ border: 0 }}
                            allowFullScreen
                            loading="lazy"
                            referrerPolicy="strict-origin-when-cross-origin"
                        />

                    </div>

                </div>

            </div>
            
        </section>
    );
};

export default Location;