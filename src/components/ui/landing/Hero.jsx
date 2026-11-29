import React, { useEffect } from "react";
import { Mail, MapPin } from "lucide-react";
import { Button } from "../../button";
import theme from "../../theme";

const Hero = ({
  t,
  companyInfo,
  heroImages,
  currentHero,
  setCurrentHero,
  setShowContactModal,
}) => {

    useEffect(() => {
        const timer = setInterval(() => {
            setCurrentHero((prev) => (prev + 1) % heroImages.length);
        }, 5000);
        return () => clearInterval(timer);
    }, [heroImages, setCurrentHero]);

    return (
        <section
            id="home"
            className="relative pt-24 pb-20 px-4 sm:px-6 lg:px-8 overflow-hidden"
        >

            <div
                className="absolute inset-0 bg-center bg-cover transition-all duration-1000"
                style={{
                    backgroundImage: `url(${heroImages[currentHero]})`,
                }}
            />

            <div className="absolute inset-0 bg-black/45" />

            <div className="relative z-10 max-w-7xl mx-auto">

                <div className="grid lg:grid-cols-2 gap-12 items-center">

                    <div className="space-y-8">

                        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight">
                            {t.hero.title}
                        </h1>

                        <p className="text-lg sm:text-xl text-gray-200 leading-relaxed">
                            {t.hero.subtitle}
                        </p>

                        <div className="flex flex-col sm:flex-row gap-4">

                            <Button
                                onClick={() => setShowContactModal(true)}
                                size="lg"
                                className={`${theme.class.buttonPrimary} shadow-lg hover:shadow-xl transition-all`}
                            >
                                <Mail className="mr-2 h-5 w-5" />
                                {t.hero.callNow}
                            </Button>

                            <Button
                                onClick={() =>
                                    window.open(
                                        "https://maps.google.com/maps?q=-5.405010796036207,105.27861784564672",
                                        "_blank"
                                    )
                                }
                                size="lg"
                                variant="outline"
                                className={`bg-white/10 border-white text-white hover:bg-white hover:text-[#ac000e] transition-colors`}
                            >
                                <MapPin className="mr-2 h-5 w-5" />
                                {t.hero.getDirections}
                        </Button>

                        </div>

                    </div>

                </div>

            </div>

            {/* Slider Indicator */}
            <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-2 z-20">

                {heroImages.map((_, index) => (
                    <button
                        key={index}
                        onClick={() => setCurrentHero(index)}
                        className={`h-2 rounded-full transition-all ${
                            currentHero === index
                                ? "w-8 bg-white"
                                : "w-2 bg-white/40"
                        }`}
                    />
                ))}

            </div>

        </section>
    );
};

export default Hero;