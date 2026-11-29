import React from 'react';
import { Building, Home, CheckCircle, Clock } from 'lucide-react'; 

export default function Dashboard({ propertiesCount, emptyCount, soldCount, keepCount }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-8">
      
      {/* 1. Total Properti (Netral) */}
      <div className="bg-white p-5 rounded-xl border border-stone-200 shadow-sm">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs font-semibold text-stone-500 uppercase">Total Properti</p>
            <p className="text-2xl font-bold text-stone-900 mt-1">{propertiesCount}</p>
          </div>
          <div className="p-3 bg-stone-100 text-stone-600 rounded-xl">
            <Building className="w-6 h-6" />
          </div>
        </div>
      </div>

      {/* 2. Kosong / Ready (Hijau) */}
      <div className="bg-white p-5 rounded-xl border border-emerald-200 shadow-sm">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs font-semibold text-stone-500 uppercase">Unit Kosong</p>
            <p className="text-2xl font-bold text-emerald-600 mt-1">{emptyCount}</p>
          </div>
          <div className="p-3 bg-emerald-50 text-emerald-600 rounded-xl">
            <Home className="w-6 h-6" />
          </div>
        </div>
      </div>

      {/* 3. Pending / Keep (Kuning) */}
      <div className="bg-white p-5 rounded-xl border border-amber-200 shadow-sm">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs font-semibold text-stone-500 uppercase">Pending / Keep</p>
            <p className="text-2xl font-bold text-amber-500 mt-1">{keepCount}</p>
          </div>
          <div className="p-3 bg-amber-50 text-amber-500 rounded-xl">
            <Clock className="w-6 h-6" />
          </div>
        </div>
      </div>

      {/* 4. Lunas / Sold (Merah MAP) */}
      <div className="bg-white p-5 rounded-xl border border-[#ac000e]/20 shadow-sm">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs font-semibold text-stone-500 uppercase">Lunas / Sold</p>
            <p className="text-2xl font-bold text-[#ac000e] mt-1">{soldCount}</p>
          </div>
          <div className="p-3 bg-[#ac000e]/10 text-[#ac000e] rounded-xl">
            <CheckCircle className="w-6 h-6" />
          </div>
        </div>
      </div>

    </div>
  );
}