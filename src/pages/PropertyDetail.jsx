import React, { useState, useEffect, useMemo } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {MapPin, Bed, Bath, Square, ArrowLeft, ExternalLink, Building, School, ShoppingBag, Hospital, Share2, Phone, Calculator, RotateCcw} from 'lucide-react';
import {mockProperties} from "../mock";

// FUNGSI FORMAT RUPIAH
const formatRupiah = (number) => {
  return Number(number || 0).toLocaleString("id-ID");
};

// =========================================================================
// 1. KOMPONEN KPR SIMULATOR (DARI PROMPT USER & IMAGE_DD45D6.JPG)
// =========================================================================
const KPRSimulator = ({ propertyPrice = 0 }) => {
  const [price, setPrice] = useState(propertyPrice || "");
  const [dpType, setDpType] = useState("percent");
  const [dpPercent, setDpPercent] = useState(20);
  const [dpNominal, setDpNominal] = useState("");
  const [interest, setInterest] = useState(5);
  const [tenor, setTenor] = useState(15);

  useEffect(() => {
    if (propertyPrice) {
      setPrice(propertyPrice);
    }
  }, [propertyPrice]);

  const dpValue = useMemo(() => {
    if (!price) return 0;
    if (dpType === "percent") {
      return (Number(price) * Number(dpPercent)) / 100;
    }
    return Number(dpNominal);
  }, [price, dpPercent, dpNominal, dpType]);

  const loanAmount = Math.max(Number(price) - dpValue, 0);

  const monthlyInstallment = useMemo(() => {
    if (!loanAmount) return 0;
    const r = Number(interest) / 100 / 12;
    const n = Number(tenor) * 12;

    if (r === 0) return loanAmount / n;

    return (
      (loanAmount * r * Math.pow(1 + r, n)) /
      (Math.pow(1 + r, n) - 1)
    );
  }, [loanAmount, interest, tenor]);

  const handleReset = () => {
    setDpPercent(20);
    setDpNominal("");
    setInterest(5);
    setTenor(15);
    if (propertyPrice) {
      setPrice(propertyPrice);
    } else {
      setPrice("");
    }
  };

  return (
    <section className="mt-12">
      <div className="bg-white rounded-3xl shadow-sm border border-stone-200/80 p-6 sm:p-8">
        
        {/* HEADER SIMULASI */}
        <div className="mb-8 border-b border-stone-100 pb-4">
          <div className="flex items-center gap-2 text-[#ac000e] font-bold text-sm mb-1">
            <Calculator className="w-5 h-5" />
            <span>Kalkulator Finansial</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-stone-900">
            Simulasi KPR
          </h2>
          <p className="text-stone-500 text-sm mt-1">
            Hitung estimasi cicilan bulanan rumah idaman Anda secara transparan.
          </p>
        </div>

        {/* CONTENT GRID */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          
          {/* FORM INPUT */}
          <div className="space-y-5">
            <div>
              <label className="block text-xs font-bold text-stone-700 uppercase mb-2">
                Harga Properti (Rp)
              </label>
              <input
                type="number"
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                placeholder="Masukkan harga properti"
                className="w-full border border-stone-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#ac000e] transition-colors"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-stone-700 uppercase mb-2">
                Uang Muka (DP)
              </label>

              <div className="flex gap-6 mb-3 text-sm text-stone-700">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="radio"
                    name="dpType"
                    checked={dpType === "percent"}
                    onChange={() => setDpType("percent")}
                    className="accent-[#ac000e]"
                  />
                  <span>Persentase (%)</span>
                </label>

                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="radio"
                    name="dpType"
                    checked={dpType === "nominal"}
                    onChange={() => setDpType("nominal")}
                    className="accent-[#ac000e]"
                  />
                  <span>Nominal (Rp)</span>
                </label>
              </div>

              {dpType === "percent" ? (
                <div className="relative">
                  <input
                    type="number"
                    value={dpPercent}
                    onChange={(e) => setDpPercent(e.target.value)}
                    className="w-full border border-stone-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#ac000e] transition-colors"
                  />
                  <span className="absolute right-4 top-1/2 -translate-y-1/2 text-stone-400 text-sm font-bold">%</span>
                </div>
              ) : (
                <input
                  type="number"
                  value={dpNominal}
                  onChange={(e) => setDpNominal(e.target.value)}
                  placeholder="Contoh: 50000000"
                  className="w-full border border-stone-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#ac000e] transition-colors"
                />
              )}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-stone-700 uppercase mb-2">
                  Tenor (Jangka Waktu)
                </label>
                <select
                  value={tenor}
                  onChange={(e) => setTenor(e.target.value)}
                  className="w-full border border-stone-200 bg-white rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#ac000e] transition-colors"
                >
                  {[5, 10, 15, 20, 25, 30].map((item) => (
                    <option key={item} value={item}>
                      {item} Tahun
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-stone-700 uppercase mb-2">
                  Suku Bunga (%) / Tahun
                </label>
                <input
                  type="number"
                  step="0.1"
                  value={interest}
                  onChange={(e) => setInterest(e.target.value)}
                  className="w-full border border-stone-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#ac000e] transition-colors"
                />
              </div>
            </div>

            <button
              type="button"
              onClick={handleReset}
              className="px-4 py-2.5 bg-stone-100 hover:bg-stone-200 text-stone-700 rounded-xl text-xs font-semibold transition-colors flex items-center gap-2"
            >
              <RotateCcw className="w-4 h-4" />
              <span>Reset Simulasi</span>
            </button>
          </div>

          {/* HASIL ESTIMASI */}
          <div className="bg-stone-50 border border-stone-200 rounded-2xl p-6 flex flex-col justify-between">
            <div className="space-y-4 text-sm text-stone-700">
              <div className="flex justify-between items-center pb-2 border-b border-stone-200/60">
                <span className="text-stone-500">Harga Properti</span>
                <strong className="text-stone-900 font-bold">
                  Rp {formatRupiah(price)}
                </strong>
              </div>

              <div className="flex justify-between items-center pb-2 border-b border-stone-200/60">
                <span className="text-stone-500">Uang Muka (DP)</span>
                <strong className="text-stone-900 font-bold">
                  Rp {formatRupiah(dpValue)}
                </strong>
              </div>

              <div className="flex justify-between items-center pb-2 border-b border-stone-200/60">
                <span className="text-stone-500">Total Pokok Pinjaman</span>
                <strong className="text-stone-900 font-bold">
                  Rp {formatRupiah(loanAmount)}
                </strong>
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-stone-200 text-center bg-white rounded-xl p-5 shadow-sm">
              <p className="text-xs font-bold text-stone-400 uppercase tracking-wider">
                Estimasi Cicilan Bulanan
              </p>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-[#ac000e] mt-2">
                Rp {formatRupiah(monthlyInstallment)}
              </h2>
              <p className="text-stone-500 text-xs mt-1">/ bulan</p>
            </div>

            <p className="text-[11px] text-stone-400 text-center mt-4">
              *Perhitungan ini hanya berupa estimasi simulasi. Suku bunga dan ketentuan riil mengikuti pihak bank penyedia KPR.
            </p>
          </div>

        </div>

      </div>
    </section>
  );
};


// =========================================================================
// 2. HALAMAN UTAMA DETAIL PROPERTI
// =========================================================================
export default function PropertyDetail() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [property, setProperty] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // =========================================================================
  // TAUTAN MEDIA SOSIAL DAN KONTAK MAP (IMAGE_DD6687.PNG):
  // =========================================================================
  const socialLinks = {
    whatsapp: "",  // Contoh: "https://wa.me/6281234567890?text=Halo%20MAP..."
    instagram: "", // Contoh: "https://instagram.com/melanaandespalproperty"
    facebook: "",  // Contoh: "https://facebook.com/melanaandespalproperty"
  };

useEffect(() => {
    const foundProperty = mockProperties.find(
      (item) => String(item.id) === String(id)
    );

    if (foundProperty) {
      setProperty(foundProperty);
      setError('');
    } else {
      setError('Properti tidak ditemukan.');
    }
    setLoading(false);
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen bg-stone-50 pt-28 pb-16 flex flex-col items-center justify-center">
        <div className="w-10 h-10 border-4 border-[#ac000e] border-t-transparent rounded-full animate-spin mb-4"></div>
        <p className="text-stone-500 font-medium text-sm">Memuat detail properti dari PostgreSQL...</p>
      </div>
    );
  }

  if (error || !property) {
    return (
      <div className="min-h-screen bg-stone-50 pt-28 pb-16 px-4 max-w-3xl mx-auto text-center">
        <div className="bg-white rounded-2xl p-8 shadow-sm border border-stone-200">
          <Building className="w-12 h-12 text-stone-300 mx-auto mb-3" />
          <h2 className="text-xl font-bold text-stone-800 mb-2">{error || "Properti Tidak Ditemukan"}</h2>
          <p className="text-stone-500 text-sm mb-6">Unit properti yang kamu cari tidak ada di dalam basis data.</p>
          <button 
            onClick={() => navigate('/properties')}
            className="px-5 py-2.5 bg-[#ac000e] text-white rounded-xl font-semibold text-sm hover:bg-[#8e000b] transition-colors"
          >
            Kembali ke Katalog Properti
          </button>
        </div>
      </div>
    );
  }

  const title = property.nama_properti || property.title || "Properti MAP";
  const price = Number(property.price) || 0;
  const image = property.images_url || property.image || "https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&q=80&w=800";

  return (
    <div className="min-h-screen bg-stone-50 pt-24 pb-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* TOMBOL KEMBALI */}
        <button 
          onClick={() => navigate(-1)}
          className="inline-flex items-center gap-2 text-stone-600 hover:text-[#ac000e] font-semibold text-sm mb-6 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Kembali ke Halaman Sebelumnya</span>
        </button>

        {/* GRID UTAMA PROPERTI DETAIL */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* KOLOM UTAMA (KIRI) */}
          <div className="lg:col-span-2 space-y-6">
            
            {/* FOTO PROPERTI DARI DATABASE */}
            <div className="bg-white rounded-2xl overflow-hidden shadow-sm border border-stone-200/80 relative">
              <img 
                src={image} 
                alt={title} 
                className="w-full h-80 sm:h-96 object-cover"
              />
              <div className="absolute top-4 left-4 flex gap-2">
                <span className={`px-3 py-1.5 text-xs font-bold rounded-full shadow-md ${
                  (property.status || "Kosong") === "Kosong"
                    ? "bg-emerald-600 text-white"
                    : "bg-amber-600 text-white"
                }`}>
                  {property.status || "Kosong"}
                </span>
                <span className="px-3 py-1.5 text-xs font-bold rounded-full bg-stone-900/80 text-white backdrop-blur-sm">
                  {property.category || "Rumah"}
                </span>
              </div>
            </div>

            {/* JUDUL, LOKASI & HARGA */}
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-stone-200/80">
              <div className="flex items-center gap-2 text-stone-500 text-xs mb-2">
                <MapPin className="w-4 h-4 text-[#ac000e]" />
                <span>{property.location || "Bandar Lampung"}</span>
              </div>

              <h1 className="text-2xl sm:text-3xl font-extrabold text-stone-900 mb-3">
                {title}
              </h1>

              <div className="flex items-baseline gap-2 mb-6">
                <span className="text-[#ac000e] font-black text-3xl">
                  Rp {formatRupiah(price)}
                </span>
              </div>

              {/* SPESIFIKASI FISIK RUMAH */}
              <h3 className="font-bold text-stone-900 text-sm mb-3 border-b border-stone-100 pb-2">
                Spesifikasi Utama Unit
              </h3>
              <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 text-stone-700 text-xs">
                <div className="p-3 bg-stone-50 rounded-xl flex flex-col justify-center items-center text-center border border-stone-100">
                  <Square className="w-5 h-5 text-[#ac000e] mb-1" />
                  <p className="text-stone-400 text-[10px]">Luas Tanah</p>
                  <p className="font-bold">{property.luas_tanah || 0} m²</p>
                </div>
                <div className="p-3 bg-stone-50 rounded-xl flex flex-col justify-center items-center text-center border border-stone-100">
                  <Square className="w-5 h-5 text-[#ac000e] mb-1" />
                  <p className="text-stone-400 text-[10px]">Luas Bangunan</p>
                  <p className="font-bold">{property.luas_bangunan || 0} m²</p>
                </div>
                <div className="p-3 bg-stone-50 rounded-xl flex flex-col justify-center items-center text-center border border-stone-100">
                  <Bed className="w-5 h-5 text-[#ac000e] mb-1" />
                  <p className="text-stone-400 text-[10px]">Kamar Tidur</p>
                  <p className="font-bold">{property.kamar_tidur || 0} Ruang</p>
                </div>
                <div className="p-3 bg-stone-50 rounded-xl flex flex-col justify-center items-center text-center border border-stone-100">
                  <Bath className="w-5 h-5 text-[#ac000e] mb-1" />
                  <p className="text-stone-400 text-[10px]">Kamar Mandi</p>
                  <p className="font-bold">{property.kamar_mandi || 0} Ruang</p>
                </div>
                <div className="p-3 bg-stone-50 rounded-xl flex flex-col justify-center items-center text-center border border-stone-100 col-span-2 sm:col-span-1">
                  <Building className="w-5 h-5 text-[#ac000e] mb-1" />
                  <p className="text-stone-400 text-[10px]">Garasi</p>
                  <p className="font-bold">{property.garasi || 0} Kendaraan</p>
                </div>
              </div>
            </div>

            {/* ATRIBUT FASILITAS TERDEKAT (QGIS) */}
            {(property.jarak_sekolah_km || property.jarak_pasar_km || property.jarak_rs_km) && (
              <div className="bg-white rounded-2xl p-6 shadow-sm border border-stone-200/80">
                <h3 className="font-bold text-stone-900 text-sm mb-4 border-b border-stone-100 pb-2">
                  Aksesibilitas Fasilitas Publik (Analisis Spasial QGIS)
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
                  {property.jarak_sekolah_km && (
                    <div className="flex items-center gap-3 p-3 bg-blue-50/50 rounded-xl text-stone-800">
                      <School className="w-5 h-5 text-blue-600" />
                      <div>
                        <p className="text-stone-500 text-[10px]">Jarak ke Sekolah</p>
                        <p className="font-bold text-blue-900">{property.jarak_sekolah_km} KM</p>
                      </div>
                    </div>
                  )}
                  {property.jarak_pasar_km && (
                    <div className="flex items-center gap-3 p-3 bg-amber-50/50 rounded-xl text-stone-800">
                      <ShoppingBag className="w-5 h-5 text-amber-600" />
                      <div>
                        <p className="text-stone-500 text-[10px]">Jarak ke Pasar/Mall</p>
                        <p className="font-bold text-amber-900">{property.jarak_pasar_km} KM</p>
                      </div>
                    </div>
                  )}
                  {property.jarak_rs_km && (
                    <div className="flex items-center gap-3 p-3 bg-rose-50/50 rounded-xl text-stone-800">
                      <Hospital className="w-5 h-5 text-rose-600" />
                      <div>
                        <p className="text-stone-500 text-[10px]">Jarak ke Rumah Sakit</p>
                        <p className="font-bold text-rose-900">{property.jarak_rs_km} KM</p>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* DESKRIPSI LENGKAP */}
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-stone-200/80">
              <h3 className="font-bold text-stone-900 text-sm mb-3 border-b border-stone-100 pb-2">
                Deskripsi Unit Properti
              </h3>
              <p className="text-stone-600 text-sm leading-relaxed whitespace-pre-line">
                {property.description || "Properti berkualitas persembahan Melana Andespal Property (MAP) dengan spesifikasi bangunan kokoh, akses mudah, dan lokasi bebas banjir."}
              </p>
            </div>

          </div>

          {/* KOLOM KANAN (MAPS & MEDIA SOSIAL MAP) */}
          <div className="space-y-6">
            
            {/* TAUTAN DINAMIS GOOGLE MAPS LOKASI */}
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-stone-200/80">
              <h3 className="font-bold text-stone-900 text-sm mb-3">
                Lokasi
              </h3>
              <p className="text-stone-500 text-xs mb-4">
                Buka titik koordinat Google Maps lokasi unit ini secara presisi.
              </p>
              
              {property.google_maps_link ? (
                <a 
                  href={property.google_maps_link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-3 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl font-bold text-xs transition-colors flex items-center justify-center gap-2 shadow-sm"
                >
                  <ExternalLink className="w-4 h-4" />
                  <span>Lihat Peta Google Maps</span>
                </a>
              ) : (
                <button 
                  disabled
                  className="w-full py-3 bg-stone-100 text-stone-400 rounded-xl font-semibold text-xs cursor-not-allowed flex items-center justify-center gap-2"
                >
                  <span>Link Maps Belum Tersedia</span>
                </button>
              )}
            </div>

            {/* PANEL MEDIA SOSIAL & KONTAK MAP */}
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-stone-200/80 space-y-4">
              <h3 className="font-bold text-stone-900 text-sm mb-1">
                Hubungi Pengembang MAP
              </h3>
              <p className="text-stone-500 text-xs mb-4">
                Punya pertanyaan atau ingin melakukan survei lokasi? Hubungi kami.
              </p>

              {/* WHATSAPP LINK */}
              {socialLinks.whatsapp ? (
                <a 
                  href={socialLinks.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-3 bg-[#ac000e] hover:bg-[#8e000b] text-white rounded-xl font-bold text-xs transition-colors flex items-center justify-center gap-2 shadow-sm"
                >
                  <Phone className="w-4 h-4" />
                  <span>Hubungi via WhatsApp</span>
                </a>
              ) : (
                <div className="p-3 bg-stone-50 rounded-xl text-center text-xs text-stone-400 border border-stone-100">
                  Tempat Nomor WhatsApp MAP
                </div>
              )}

              {/* INSTAGRAM LINK */}
              {socialLinks.instagram ? (
                <a 
                  href={socialLinks.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-2.5 bg-stone-100 hover:bg-stone-200 text-stone-800 rounded-xl font-semibold text-xs transition-colors flex items-center justify-center gap-2"
                >
                  <Share2 className="w-4 h-4 text-[#ac000e]" />
                  <span>Kunjungi Instagram MAP</span>
                </a>
              ) : (
                <div className="p-2.5 bg-stone-50 rounded-xl text-center text-xs text-stone-400 border border-stone-100">
                  Tempat Link Instagram MAP
                </div>
              )}

              {/* FACEBOOK LINK */}
              {socialLinks.facebook ? (
                <a 
                  href={socialLinks.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-2.5 bg-stone-100 hover:bg-stone-200 text-stone-800 rounded-xl font-semibold text-xs transition-colors flex items-center justify-center gap-2"
                >
                  <Share2 className="w-4 h-4 text-[#ac000e]" />
                  <span>Kunjungi Facebook MAP</span>
                </a>
              ) : (
                <div className="p-2.5 bg-stone-50 rounded-xl text-center text-xs text-stone-400 border border-stone-100">
                  Tempat Link Facebook MAP
                </div>
              )}

            </div>

          </div>

        </div>

        {/* 3. SIMULASI KPR DENGAN NILAI HARGA PROPERTI */}
        <KPRSimulator propertyPrice={price} />

      </div>
    </div>
  );
}