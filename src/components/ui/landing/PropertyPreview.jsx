import React, { useMemo, useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { MapPin, ChevronLeft, ChevronRight, Building } from "lucide-react";
import { Button } from "../../button";
import theme from "../../theme";
import {mockProperties} from "../../../mock";

const categories = ["Semua", "Rumah", "Penginapan"];

const PropertyPreview = () => {
  const navigate = useNavigate();
  const [properties, setProperties] = useState([]);
  const [loading, setLoading] = useState(true);
  const [categoryFilter, setCategoryFilter] = useState("Semua");
  const [currentSlide, setCurrentSlide] = useState(0);

  // 1. FETCH DATA PROPERTI DUMMY DARI MOCK.JS
  useEffect(() => {
    const fetchProperties = async () => {
      try {
        const response = await fetch("http://localhost:8000/api/properties");
        if (response.ok) {
          const data = await response.json();
          if (Array.isArray(data) && data.length > 0) {
            setProperties(data);
            return;
          }
        }
        setProperties(mockProperties);
      } catch (error) {
        console.warn("Backend tidak aktif, menggunakan data dummy:", error);
        setProperties(mockProperties);
      } finally {
        setLoading(false);
      }
    };

    fetchProperties();
  }, []);

  // 2. FILTER BERDASARKAN KATEGORI
  const filteredProperties = useMemo(() => {
    if (categoryFilter === "Semua") {
      return properties;
    }
    return properties.filter(
      (property) => property.category === categoryFilter
    );
  }, [categoryFilter, properties]);

  // Reset slide ke index 0 setiap kali filter kategori berubah
  useEffect(() => {
    setCurrentSlide(0);
  }, [categoryFilter]);

  // 3. LOGIKA CAROUSEL SLIDER (3 PROPERTI PER SLIDE, AUTO-ROTATE 5 DETIK)
  const itemsPerSlide = 3;
  const totalSlides = Math.ceil(filteredProperties.length / itemsPerSlide) || 1;

  useEffect(() => {
    if (totalSlides <= 1) return;
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % totalSlides);
    }, 5000);

    return () => clearInterval(interval);
  }, [totalSlides]);

  const handlePrevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + totalSlides) % totalSlides);
  };

  const handleNextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % totalSlides);
  };

  // Ambil 3 properti untuk ditampilkan pada slide aktif (menyesuaikan jika bukan kelipatan 3)
  const visibleProperties = filteredProperties.slice(
    currentSlide * itemsPerSlide,
    currentSlide * itemsPerSlide + itemsPerSlide
  );

  return (
    <section id="property" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4">
        
        {/* HEADER SECTION */}
        <h2 className="text-4xl font-bold text-center mb-3">
          Properti Kami
        </h2>

        <p className="text-center text-gray-500 mb-10">
          Temukan properti terbaik sesuai kebutuhan Anda.
        </p>

        {/* CATEGORY FILTER BUTTONS */}
        <div className="flex flex-wrap justify-center gap-3 mb-10">
          {categories.map((item) => (
            <button
              key={item}
              onClick={() => setCategoryFilter(item)}
              className={`px-5 py-2 rounded-full transition font-semibold text-sm ${
                categoryFilter === item
                  ? `${theme.class.bg} text-white shadow-md`
                  : "bg-white border hover:bg-red-50 text-gray-700"
              }`}
            >
              {item}
            </button>
          ))}
        </div>

        {/* LOADING STATE */}
        {loading ? (
          <div className="text-center py-16">
            <div className="inline-block w-8 h-8 border-4 border-[#ac000e] border-t-transparent rounded-full animate-spin mb-3"></div>
            <p className="text-gray-500 text-sm">Memuat katalog properti dari server...</p>
          </div>
        ) : filteredProperties.length === 0 ? (
          /* EMPTY STATE */
          <div className="text-center py-16 bg-white rounded-3xl border border-gray-100 p-8 shadow-sm">
            <Building className="w-12 h-12 text-gray-300 mx-auto mb-3" />
            <h3 className="text-2xl font-semibold text-gray-800">
              Tidak ada properti saat ini
            </h3>
            <p className="text-gray-500 text-sm mt-1">
              Belum ada unit yang terdaftar untuk kategori ini.
            </p>
          </div>
        ) : (
          /* PROPERTY CAROUSEL CONTAINER */
          <div className="relative">
            
            {/* PANAH NAVIGASI SLIDER (MUNCUL JIKA LEBIH DARI 3 PROPERTI) */}
            {totalSlides > 1 && (
              <div className="flex justify-end items-center gap-2 mb-6">
                <button
                  onClick={handlePrevSlide}
                  className="p-2.5 bg-white border border-gray-200 rounded-full hover:bg-[#ac000e] hover:text-white hover:border-[#ac000e] transition shadow-sm text-gray-700"
                  title="Slide Sebelumnya"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  onClick={handleNextSlide}
                  className="p-2.5 bg-white border border-gray-200 rounded-full hover:bg-[#ac000e] hover:text-white hover:border-[#ac000e] transition shadow-sm text-gray-700"
                  title="Slide Selanjutnya"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            )}

            {/* PROPERTY GRID (3 CARD PER SLIDE) */}
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 transition-all duration-500">
              {visibleProperties.map((property) => {
                const title = property.nama_properti || property.title || "Properti MAP";
                const price = Number(property.price) || 0;
                const image = property.images_url || property.images?.[0] || property.image || "https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&q=80&w=800";
                const category = property.category || "Rumah";
                const location = property.location || "Bandar Lampung";

                return (
                  <div
                    key={property.id}
                    className="bg-white rounded-3xl overflow-hidden shadow hover:shadow-xl duration-300 flex flex-col justify-between"
                  >
                    <div>
                      <img
                        src={image}
                        alt={title}
                        className="h-64 w-full object-cover"
                      />

                      <div className="p-6">
                        <span className="inline-block bg-yellow-400 rounded-full px-4 py-1 text-sm font-semibold mb-4 text-stone-900">
                          {category}
                        </span>

                        <h3 className={`text-3xl font-bold ${theme.class.text}`}>
                          Rp {price.toLocaleString("id-ID")}
                        </h3>

                        <h4 className="text-xl font-semibold mt-3 text-stone-900 line-clamp-1">
                          {title}
                        </h4>

                        <p className="mt-3 flex items-center text-gray-500 text-sm">
                          <MapPin className="mr-2 h-4 w-4 text-[#ac000e] shrink-0" />
                          <span>{location}</span>
                        </p>
                      </div>
                    </div>

                    <div className="p-6 pt-0">
                      <Button
                        onClick={() => navigate(`/property/${property.id}`)}
                        className={`w-full ${theme.class.buttonPrimary}`}
                      >
                        Detail Properti
                      </Button>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* INDIKATOR TITIK (DOTS) */}
            {totalSlides > 1 && (
              <div className="flex justify-center items-center gap-2 mt-8">
                {Array.from({ length: totalSlides }).map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentSlide(index)}
                    className={`h-2.5 rounded-full transition-all ${
                      currentSlide === index
                        ? "w-8 bg-[#ac000e]"
                        : "w-2.5 bg-gray-300 hover:bg-gray-400"
                    }`}
                    title={`Ke Slide ${index + 1}`}
                  />
                ))}
              </div>
            )}

          </div>
        )}

        {/* LIHAT SEMUA PROPERTI */}
        <div className="flex justify-center mt-12">
          <Button
            onClick={() => navigate("/properties")}
            className={`${theme.class.buttonPrimary} px-8 py-3 rounded-xl shadow-lg`}
          >
            Lihat Semua Properti
          </Button>
        </div>

      </div>
    </section>
  );
};

export default PropertyPreview;