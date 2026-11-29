import React from "react";
import { Building2, Users, TrendingUp } from "lucide-react";
import { useLanguage } from "../../../contexts/LanguageContext";
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from "../../card";
import theme from "../../theme";

const Services = () => {
    const { t } = useLanguage();

    return (
        <section
            id="services"
            className={`py-20 px-4 sm:px-6 lg:px-8 ${theme.class.sectionBackground}`}
        >
            <div className="max-w-7xl mx-auto">

                <div className="text-center mb-16">
                    <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
                        {t.services.title}
                    </h2>

                    <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                        {t.services.subtitle}
                    </p>
                </div>

                <div className="grid md:grid-cols-3 gap-8">

                    {/* Penjualan Properti */}
                    <Card
                        className={`border-2 hover:${theme.class.border} hover:shadow-xl transition-all duration-300 group`}
                    >
                        <CardHeader>

                            <div
                                // PERBAIKAN: Gunakan class Tailwind secara utuh untuk background hover
                                className={`w-14 h-14 ${theme.class.bgLight} rounded-xl flex items-center justify-center mb-4 group-hover:bg-[#ac000e] transition-colors`}
                            >
                                <Building2
                                    className={`h-7 w-7 ${theme.class.text} group-hover:text-white transition-colors`}
                                />
                            </div>

                            <CardTitle className="text-xl">
                                {t.services.sales}
                            </CardTitle>

                        </CardHeader>

                        <CardContent>
                            <CardDescription className="text-base">
                                {t.services.salesDesc}
                            </CardDescription>
                        </CardContent>
                    </Card>

                    {/* Konsultasi */}
                    <Card
                        className={`border-2 hover:${theme.class.border} hover:shadow-xl transition-all duration-300 group`}
                    >
                        <CardHeader>

                            <div className="w-14 h-14 bg-amber-100 rounded-xl flex items-center justify-center mb-4 group-hover:bg-amber-500 transition-colors">
                                <Users className="h-7 w-7 text-amber-600 group-hover:text-white transition-colors" />
                            </div>

                            <CardTitle className="text-xl">
                                {t.services.consultation}
                            </CardTitle>

                        </CardHeader>

                        <CardContent>
                            <CardDescription className="text-base">
                                {t.services.consultationDesc}
                            </CardDescription>
                        </CardContent>

                    </Card>

                    {/* Valuasi */}
                    <Card
                        className={`border-2 hover:${theme.class.border} hover:shadow-xl transition-all duration-300 group`}
                    >
                        <CardHeader>

                            <div className="w-14 h-14 bg-green-100 rounded-xl flex items-center justify-center mb-4 group-hover:bg-green-600 transition-colors">
                                <TrendingUp className="h-7 w-7 text-green-600 group-hover:text-white transition-colors" />
                            </div>

                            <CardTitle className="text-xl">
                                {t.services.valuation}
                            </CardTitle>

                        </CardHeader>

                        <CardContent>
                            <CardDescription className="text-base">
                                {t.services.valuationDesc}
                            </CardDescription>
                        </CardContent>

                    </Card>

                </div>

            </div>
        </section>
    );
};

export default Services;