import React from 'react';
import { Plus } from 'lucide-react';
import mapLogo from '../../images/map-logo.png';

export default function AdminHeader({ onOpenAddModal }) {
  return (
    <div className="bg-white rounded-2xl shadow-sm border border-[#ac000e]/20 p-6 mb-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
      
      <div className="flex items-center gap-2">
        
        {/* Gambar Logo */}
        <img 
            src={mapLogo} 
            alt="MAP Logo" 
            className="h-34 w-auto object-contain hidden sm:block" // hidden di layar sangat kecil agar tidak sempit
        />

        <div>
          <div className="flex items-center gap-2 text-[#ac000e] font-semibold mb-1">
            <span>Panel Kontrol Admin</span>
          </div>
          <h1 className="text-2xl font-bold text-stone-900">PT. Melana Andespal Property</h1>
          <p className="text-stone-500 text-sm">Kelola katalog properti, status unit, dan foto perumahan.</p>
        </div>

      </div>

      <div className="flex items-center gap-3">
        <button 
          onClick={onOpenAddModal}
          className="flex items-center gap-2 bg-[#ac000e] hover:bg-[#8e000b] text-white px-4 py-2.5 rounded-xl font-medium transition-all shadow-sm hover:shadow"
        >
          <Plus className="w-5 h-5" />
          <span>Tambah Properti</span>
        </button>
      </div>
    </div>
  );
}