import React from 'react';

export default function AdminTabs({ activeTab, setActiveTab, propertiesCount, contactsCount }) {
  return (
    <div className="flex border-b border-stone-200 mb-6">
      <button
        onClick={() => setActiveTab("properties")}
        className={`pb-4 px-6 font-semibold text-sm transition-all border-b-2 ${
          activeTab === "properties" 
            ? "border-[#ac000e] text-[#ac000e]" 
            : "border-transparent text-stone-500 hover:text-stone-700"
        }`}
      >
        Daftar Properti ({propertiesCount})
      </button>
    </div>
  );
}