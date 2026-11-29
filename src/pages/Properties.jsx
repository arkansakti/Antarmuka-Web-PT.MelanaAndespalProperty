import React, {useState, useEffect} from 'react';
import {Search, MapPin, Building, Bed, Bath, Square, ArrowRight, ShieldCheck} from 'lucide-react';
import {useNavigate} from 'react-router-dom';
import {mockProperties} from "../mock";

export default function Properties() {
  const navigate = useNavigate();
  const [properties, setProperties] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  // Ambil data dummy dari Mock.js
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

  // Filter properti berdasarkan pencarian & kategori
  const filteredProperties = properties.filter((property) => {
    const title = property.nama_properti || property.title || "";
    const location = property.location || "";
    const category = property.category || "Rumah";

    const matchesSearch = 
      title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      location.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesCategory = selectedCategory === 'All' || category.toLowerCase() === selectedCategory.toLowerCase();

    return matchesSearch && matchesCategory;
  });

  return (
    <div className="min-h-screen bg-stone-50 pt-24 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* HEADER */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <h1 className="text-3xl font-extrabold text-stone-900 sm:text-4xl">
            Katalog Properti Melana Andespal
          </h1>
          <p className="mt-3 text-stone-600 text-sm sm:text-base">
            Temukan hunian idaman, penginapan, dan kavling lahan strategis yang terintegrasi langsung dengan pemetaan WebGIS.
          </p>
        </div>

        {/* PENCARIAN & FILTER KATEGORI */}
        <div className="bg-white rounded-2xl shadow-sm border border-stone-200/60 p-4 sm:p-6 mb-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="relative w-full md:w-96">
            <Search className="w-5 h-5 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input 
              type="text"
              placeholder="Cari nama properti atau lokasi..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 border border-stone-200 rounded-xl text-sm focus:outline-none focus:border-[#ac000e]"
            />
          </div>

          <div className="flex items-center gap-2 overflow-x-auto w-full md:w-auto pb-2 md:pb-0">
            {['All', 'Rumah', 'Penginapan', 'Lahan'].map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all whitespace-nowrap ${
                  selectedCategory === cat
                    ? 'bg-[#ac000e] text-white shadow-sm'
                    : 'bg-stone-100 text-stone-600 hover:bg-stone-200'
                }`}
              >
                {cat === 'All' ? 'Semua Kategori' : cat}
              </button>
            ))}
          </div>
        </div>

        {/* LOADING STATE */}
        {loading ? (
          <div className="text-center py-20">
            <div className="inline-block w-8 h-8 border-4 border-[#ac000e] border-t-transparent rounded-full animate-spin mb-3"></div>
            <p className="text-stone-500 text-sm">Memuat data properti dari database...</p>
          </div>
        ) : filteredProperties.length === 0 ? (
          <div className="bg-white rounded-2xl border border-stone-200/60 p-12 text-center">
            <Building className="w-12 h-12 text-stone-300 mx-auto mb-3" />
            <h3 className="text-lg font-bold text-stone-800">Properti Tidak Ditemukan</h3>
            <p className="text-stone-500 text-sm mt-1">Belum ada unit yang terdaftar atau kueri pencarian tidak cocok.</p>
          </div>
        ) : (
          /* GRID PROPERTI */
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProperties.map((property) => {
              const title = property.nama_properti || property.title || "Properti MAP";
              const price = Number(property.price) || 0;
              const image = property.images_url || property.image || "https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&q=80&w=800";
              const bedroom = property.kamar_tidur ?? property.specs?.bedroom ?? 0;
              const bathroom = property.kamar_mandi ?? property.specs?.bathroom ?? 0;
              const landArea = property.luas_tanah ?? property.specs?.landArea ?? 0;
              const buildingArea = property.luas_bangunan ?? property.specs?.buildingArea ?? 0;

              return (
                <div 
                  key={property.id} 
                  className="bg-white rounded-2xl shadow-sm border border-stone-200/60 overflow-hidden hover:shadow-md transition-all flex flex-col"
                >
                  <div className="relative h-52 overflow-hidden bg-stone-100">
                    <img 
                      src={image} 
                      alt={title} 
                      className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute top-3 left-3">
                      <span className={`px-3 py-1 text-xs font-semibold rounded-full shadow-sm ${
                        (property.status || "Kosong") === "Kosong"
                          ? "bg-emerald-600 text-white"
                          : "bg-amber-600 text-white"
                      }`}>
                        {property.status || "Kosong"}
                      </span>
                    </div>
                  </div>

                  <div className="p-5 flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between text-xs text-stone-500 mb-1.5">
                        <span className="font-medium text-[#ac000e]">{property.category || "Rumah"}</span>
                        <span className="flex items-center gap-1">
                          <MapPin className="w-3.5 h-3.5 text-[#ac000e]" />
                          {property.location || "Bandar Lampung"}
                        </span>
                      </div>
                      
                      <h3 className="font-bold text-lg text-stone-900 mb-2 line-clamp-1">
                        {title}
                      </h3>

                      <p className="text-[#ac000e] font-extrabold text-xl mb-4">
                        Rp {price.toLocaleString("id-ID")}
                      </p>

                      {/* SPESIFIKASI */}
                      <div className="grid grid-cols-3 gap-2 py-3 border-y border-stone-100 text-stone-600 text-xs mb-4">
                        <div className="flex items-center gap-1.5">
                          <Bed className="w-4 h-4 text-stone-400" />
                          <span>{bedroom} KT</span>
                        </div>
                        <div className="flex items-center gap-1.5">
                          <Bath className="w-4 h-4 text-stone-400" />
                          <span>{bathroom} KM</span>
                        </div>
                        <div className="flex items-center gap-1.5">
                          <Square className="w-4 h-4 text-stone-400" />
                          <span>{buildingArea || landArea} m²</span>
                        </div>
                      </div>
                    </div>

                    <button 
                      onClick={() => navigate(`/property/${property.id}`)}
                      className="w-full py-2.5 bg-stone-100 hover:bg-[#ac000e] hover:text-white text-stone-800 rounded-xl font-semibold text-xs transition-colors flex items-center justify-center gap-2 group"
                    >
                      <span>Lihat Detail Unit</span>
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}

      </div>
    </div>
  );
}