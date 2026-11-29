import React from 'react';
import { Search, Filter, MapPin, Edit3, Trash2 } from 'lucide-react';

export default function Property({ 
  properties, 
  searchQuery, 
  setSearchQuery, 
  selectedStatus, 
  setSelectedStatus, 
  onEdit, 
  onDelete 
}) {

  // 💡 FUNGSI BARU: Menentukan warna berdasarkan status
  const getStatusColor = (status) => {
    switch (status) {
      case 'Lunas/Sold':
        return 'bg-[#ac000e]/10 text-[#ac000e]'; // Merah MAP
      case 'Pending/Keep':
        return 'bg-amber-100 text-amber-700'; // Kuning
      case 'Kosong':
      default:
        return 'bg-emerald-100 text-emerald-700'; // Hijau
    }
  };

  return (
    <div className="bg-white rounded-2xl border border-[#ac000e]/20 shadow-sm overflow-hidden">
      <div className="p-5 border-b border-stone-100 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="relative w-full sm:w-80">
          <Search className="w-4 h-4 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input 
            type="text"
            placeholder="Cari properti atau lokasi..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-4 py-2 border border-stone-200 rounded-xl text-sm focus:outline-none focus:border-[#ac000e]"
          />
        </div>

        <div className="flex items-center gap-2 w-full sm:w-auto">
          <Filter className="w-4 h-4 text-stone-400" />
          <select
            value={selectedStatus}
            onChange={(e) => setSelectedStatus(e.target.value)}
            className="border border-stone-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:border-[#ac000e]"
          >
            <option value="all">Semua Status</option>
            <option value="Kosong">Kosong (Tersedia)</option>
            <option value="Pending/Keep">Pending / Keep</option>
            <option value="Lunas/Sold">Lunas / Terjual</option>
          </select>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-stone-50 border-b border-stone-100 text-xs font-semibold text-stone-500 uppercase">
              <th className="p-4">Properti</th>
              <th className="p-4">Kategori</th>
              <th className="p-4">Harga</th>
              <th className="p-4">Spesifikasi</th>
              <th className="p-4">Status</th>
              <th className="p-4 text-right">Aksi</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-stone-100 text-sm">
            {properties.length === 0 ? (
              <tr>
                <td colSpan="6" className="p-8 text-center text-stone-500">
                  Belum ada data properti. Klik "Tambah Properti" untuk menambah unit baru.
                </td>
              </tr>
            ) : (
              properties.map((property) => {
                const title = property.nama_properti || property.title || "Tanpa Nama";
                const price = Number(property.price) || 0;
                const image = property.images_url || property.image || "https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&q=80&w=800";
                const bedroom = property.kamar_tidur ?? property.specs?.bedroom ?? 0;
                const bathroom = property.kamar_mandi ?? property.specs?.bathroom ?? 0;
                const landArea = property.luas_tanah ?? property.specs?.landArea ?? 0;

                return (
                  <tr key={property.id} className="hover:bg-[#ac000e]/5 transition-colors">
                    <td className="p-4 flex items-center gap-3">
                      <img src={image} alt={title} className="w-12 h-12 rounded-lg object-cover border border-stone-200 flex-shrink-0" />
                      <div>
                        <p className="font-semibold text-stone-900">{title}</p>
                        <p className="text-xs text-stone-500 flex items-center gap-1">
                          <MapPin className="w-3 h-3 text-[#ac000e]" />
                          {property.location || "Lokasi MAP"}
                        </p>
                      </div>
                    </td>
                    <td className="p-4 text-stone-600">{property.category || "Rumah"}</td>
                    <td className="p-4 font-bold text-[#ac000e]">
                      Rp {price.toLocaleString("id-ID")}
                    </td>
                    <td className="p-4 text-stone-600 text-xs">
                      {bedroom} KT | {bathroom} KM | {landArea} m²
                    </td>
                    
                    {/* 💡 BAGIAN YANG DIUBAH: Pemanggilan fungsi warna */}
                    <td className="p-4">
                      <span className={`px-2.5 py-1 text-xs font-semibold rounded-full ${getStatusColor(property.status || "Kosong")}`}>
                        {property.status || "Kosong"}
                      </span>
                    </td>
                    
                    <td className="p-4 text-right space-x-2">
                      <button 
                        onClick={() => onEdit(property)}
                        className="p-2 text-[#ac000e] hover:bg-[#ac000e]/10 rounded-lg transition-colors"
                        title="Edit Properti"
                      >
                        <Edit3 className="w-4 h-4" />
                      </button>
                      <button 
                        onClick={() => onDelete(property.id)}
                        className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                        title="Hapus Properti"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}