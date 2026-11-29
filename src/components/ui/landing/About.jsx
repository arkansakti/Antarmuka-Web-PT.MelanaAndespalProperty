import React from "react";
import { Target, Compass } from "lucide-react";
import { useLanguage } from "../../../contexts/LanguageContext";

const About = () => {
    const { t } = useLanguage();

    return (
        <section
            id="about"
            className="py-20 px-4 sm:px-6 lg:px-8 bg-white"
        >
            <div className="max-w-6xl mx-auto">

                {/* Judul Utama */}
                <div className="text-center mb-10">
                    <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
                        {t.about.title}
                    </h2>
                    <div className="w-24 h-1 bg-amber-500 mx-auto rounded-full" />
                </div>

                {/* Deskripsi Perusahaan */}
                <div className="max-w-3xl mx-auto text-center mb-14">
                    <p className="text-lg text-gray-700 leading-relaxed">
                        {t.about.description}
                    </p>
                </div>

                {/* Visi & Misi (Desain Ringkas Satu Kartu Terbagi) */}
                <div className="border border-gray-200 rounded-2xl overflow-hidden shadow-xs">
                    <div className="grid md:grid-cols-12 divide-y md:divide-y-0 md:divide-x divide-gray-200">

                        {/* Kolom Visi */}
                        <div className="md:col-span-5 p-6 sm:p-8 bg-linear-to-br from-red-50/70 via-amber-50/30 to-white">
                            <div className="flex items-center space-x-2.5 mb-4">
                                <Target className="h-5 w-5 text-red-700 shrink-0" />
                                <h3 className="text-xl font-bold text-gray-900">
                                    {t.about.visionTitle}
                                </h3>
                            </div>
                            <p className="text-gray-700 leading-relaxed text-sm sm:text-base">
                                {t.about.visionDesc}
                            </p>
                        </div>

                        {/* Kolom Misi */}
                        <div className="md:col-span-7 p-6 sm:p-8 bg-white">
                            <div className="flex items-center space-x-2.5 mb-4">
                                <Compass className="h-5 w-5 text-amber-500 shrink-0" />
                                <h3 className="text-xl font-bold text-gray-900">
                                    {t.about.missionTitle}
                                </h3>
                            </div>

                            <ol className="space-y-2.5">
                                {t.about.missionList.map((item, index) => (
                                    <li
                                        key={index}
                                        className="flex items-start gap-3 text-sm sm:text-base text-gray-700"
                                    >
                                        <span className="flex items-center justify-center w-5 h-5 rounded-full bg-red-100 text-red-700 text-xs font-bold shrink-0 mt-0.5">
                                            {index + 1}
                                        </span>
                                        <span className="leading-relaxed">{item}</span>
                                    </li>
                                ))}
                            </ol>
                        </div>

                    </div>
                </div>

            </div>
        </section>
    );
};

export default About;