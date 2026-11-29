import React from 'react';
import { Upload, Image as ImageIcon, Loader2 } from 'lucide-react';

export default function PropertyForm({
  isOpen,
  onClose,
  isEditing,
  propertyForm,
  setPropertyForm,
  imagePreview,
  onFileChange,
  onSubmit,
  uploading
}) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-white rounded-2xl max-w-3xl w-full p-6 sm:p-8 my-8 shadow-2xl border border-[#ac000e]/20 max-h-[90vh] overflow-y-auto">
        <h2 className="text-xl font-bold text-stone-900 mb-6 border-b pb-3 border-stone-100">
          {isEditing ? "Edit Data Properti" : "Tambah Properti Baru"}
        </h2>

        <form onSubmit={onSubmit} className="space-y-5">
          {/* UPLOAD FOTO PROPERTI */}
          <div>
            <label className="block text-xs font-semibold text-stone-700 mb-1.5">Foto Properti</label>
            <div className="flex flex-col sm:flex-row items-center gap-4 border border-dashed border-[#ac000e]/40 rounded-xl p-4 bg-[#ac000e]/5">
              {imagePreview ? (
                <img 
                  src={imagePreview} 
                  alt="Pratinjau" 
                  className="w-24 h-24 rounded-lg object-cover border border-[#ac000e]/30 shadow-sm flex-shrink-0"
                />
              ) : (
                <div className="w-24 h-24 bg-stone-100 rounded-lg flex flex-col items-center justify-center text-stone-400 border border-stone-200 flex-shrink-0">
                  <ImageIcon className="w-8 h-8 mb-1" />
                  <span className="text-[10px]">No Image</span>
                </div>
              )}

              <div className="flex-1 w-full text-center sm:text-left">
                <input 
                  type="file" 
                  accept="image/*"
                  id="property-photo-input"
                  onChange={onFileChange}
                  className="hidden"
                />
                <label 
                  htmlFor="property-photo-input"
                  className="inline-flex items-center justify-center gap-2 px-4 py-2 bg-white border border-[#ac000e] text-[#ac000e] hover:bg-[#ac000e]/10 rounded-xl text-xs font-semibold cursor-pointer transition-colors shadow-sm"
                >
                  <Upload className="w-4 h-4" />
                  <span>Pilih Foto dari Laptop</span>
                </label>
                <p className="text-[11px] text-stone-500 mt-1.5">
                  Format: JPG, PNG, WEBP. Otomatis tersimpan ke server backend lokal.
                </p>
              </div>
            </div>
          </div>

          {/* INFORMASI UTAMA: Responsive Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-stone-700 mb-1">Nama Properti / Blok</label>
              <input 
                type="text" 
                required
                placeholder="Contoh: Rumah Tipe 36 Blok A1"
                value={propertyForm.title}
                onChange={(e) => setPropertyForm({ ...propertyForm, title: e.target.value })}
                className="w-full border border-stone-200 rounded-xl p-3 text-sm focus:border-[#ac000e] focus:outline-none transition-colors"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-stone-700 mb-1">Harga (Rp)</label>
              <input 
                type="number" 
                required
                placeholder="Contoh: 350000000"
                value={propertyForm.price}
                onChange={(e) => setPropertyForm({ ...propertyForm, price: e.target.value })}
                className="w-full border border-stone-200 rounded-xl p-3 text-sm focus:border-[#ac000e] focus:outline-none transition-colors"
              />
            </div>
          </div>

          {/* KATEGORI, STATUS & LOKASI */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-semibold text-stone-700 mb-1">Kategori</label>
              <select 
                value={propertyForm.category}
                onChange={(e) => setPropertyForm({ ...propertyForm, category: e.target.value })}
                className="w-full border border-stone-200 rounded-xl p-3 text-sm focus:border-[#ac000e] focus:outline-none bg-white transition-colors"
              >
                <option value="Rumah">Rumah</option>
                <option value="Penginapan">Penginapan</option>
                <option value="Lahan">Lahan / Kavling</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-stone-700 mb-1">Status Unit</label>
              <select 
                value={propertyForm.status}
                onChange={(e) => setPropertyForm({ ...propertyForm, status: e.target.value })}
                className="w-full border border-stone-200 rounded-xl p-3 text-sm focus:border-[#ac000e] focus:outline-none bg-white transition-colors"
              >
                <option value="Kosong">Kosong (Tersedia)</option>
                <option value="Pending/Keep">Pending / Keep</option>
                <option value="Lunas/Sold">Lunas / Terjual</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-stone-700 mb-1">Lokasi Perumahan</label>
              <input 
                type="text" 
                placeholder="Contoh: Bandar Lampung"
                value={propertyForm.location}
                onChange={(e) => setPropertyForm({ ...propertyForm, location: e.target.value })}
                className="w-full border border-stone-200 rounded-xl p-3 text-sm focus:border-[#ac000e] focus:outline-none transition-colors"
              />
            </div>
          </div>

          {/* SPESIFIKASI BANGUNAN: Fluid Responsive Grid */}
          <div className="border-t border-stone-100 pt-4">
            <p className="text-xs font-bold text-stone-800 mb-2.5">Spesifikasi Bangunan & Ruang</p>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
              <div>
                <label className="block text-[11px] text-stone-500 mb-1">Luas Tanah (m²)</label>
                <input 
                  type="number"
                  placeholder="0"
                  value={propertyForm.landArea}
                  onChange={(e) => setPropertyForm({ ...propertyForm, landArea: e.target.value })}
                  className="w-full border border-stone-200 rounded-xl p-2.5 text-xs focus:border-[#ac000e] focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-[11px] text-stone-500 mb-1">Luas Bangunan (m²)</label>
                <input 
                  type="number"
                  placeholder="0"
                  value={propertyForm.buildingArea}
                  onChange={(e) => setPropertyForm({ ...propertyForm, buildingArea: e.target.value })}
                  className="w-full border border-stone-200 rounded-xl p-2.5 text-xs focus:border-[#ac000e] focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-[11px] text-stone-500 mb-1">Kamar Tidur</label>
                <input 
                  type="number"
                  placeholder="0"
                  value={propertyForm.bedroom}
                  onChange={(e) => setPropertyForm({ ...propertyForm, bedroom: e.target.value })}
                  className="w-full border border-stone-200 rounded-xl p-2.5 text-xs focus:border-[#ac000e] focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-[11px] text-stone-500 mb-1">Kamar Mandi</label>
                <input 
                  type="number"
                  placeholder="0"
                  value={propertyForm.bathroom}
                  onChange={(e) => setPropertyForm({ ...propertyForm, bathroom: e.target.value })}
                  className="w-full border border-stone-200 rounded-xl p-2.5 text-xs focus:border-[#ac000e] focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-[11px] text-stone-500 mb-1">Garasi</label>
                <input 
                  type="number"
                  placeholder="0"
                  value={propertyForm.garage}
                  onChange={(e) => setPropertyForm({ ...propertyForm, garage: e.target.value })}
                  className="w-full border border-stone-200 rounded-xl p-2.5 text-xs focus:border-[#ac000e] focus:outline-none"
                />
              </div>
            </div>
          </div>

          {/* DESKRISI PROPERTI */}
          <div>
            <label className="block text-xs font-semibold text-stone-700 mb-1">Deskripsi Ringkas</label>
            <textarea 
              rows="3"
              placeholder="Jelaskan keunggulan unit properti ini..."
              value={propertyForm.description}
              onChange={(e) => setPropertyForm({ ...propertyForm, description: e.target.value })}
              className="w-full border border-stone-200 rounded-xl p-3 text-sm focus:border-[#ac000e] focus:outline-none transition-colors"
            ></textarea>
          </div>

          {/* TOMBOL AKSI MODAL */}
          <div className="flex items-center justify-end gap-3 pt-4 border-t border-stone-100">
            <button 
              type="button"
              onClick={onClose}
              className="px-5 py-2.5 text-sm font-semibold text-stone-600 hover:text-stone-800 transition-colors"
            >
              Batal
            </button>
            <button 
              type="submit"
              disabled={uploading}
              className="px-6 py-2.5 text-sm font-semibold bg-[#ac000e] hover:bg-[#8e000b] text-white rounded-xl shadow-md flex items-center gap-2 disabled:bg-[#ac000e]/60 transition-all"
            >
              {uploading && <Loader2 className="w-4 h-4 animate-spin" />}
              <span>{uploading ? "Mengunggah Foto..." : "Simpan Properti"}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}