import React, { useState, useEffect } from 'react';

import AdminHeader from '../components/ui/admin/AdminHeader';
import AdminTabs from '../components/ui/admin/AdminTabs';
import ContactCard from '../components/ui/admin/ContactCard';
import Dashboard from '../components/ui/admin/Dashboard';
import Property from '../components/ui/admin/Property';
import PropertyForm from '../components/ui/admin/PropertyForm';

export default function Admin() {
  const [activeTab, setActiveTab] = useState("properties");
  const [showAddModal, setShowAddModal] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedStatus, setSelectedStatus] = useState("all");
  
  const [properties, setProperties] = useState([]);
  const [editingProperty, setEditingProperty] = useState(null);

  // State Unggah Foto
  const [selectedFile, setSelectedFile] = useState(null);
  const [imagePreview, setImagePreview] = useState("");
  const [uploading, setUploading] = useState(false);

  const [propertyForm, setPropertyForm] = useState({
    title: "",
    location: "",
    price: "",
    category: "Rumah",
    status: "Kosong",
    description: "",
    mapLink: "",
    images_url: "",
    landArea: "",
    buildingArea: "",
    bedroom: "",
    bathroom: "",
    garage: "",
    jarakSekolah: "",
    jarakPasar: "",
    jarakRs: ""
  });

  const [contacts, setContacts] = useState([
    {
      id: 1,
      name: "Budi Santoso",
      email: "budi@gmail.com",
      phone: "081234567890",
      message: "Halo, saya tertarik dengan rumah di Blok A1. Apakah masih tersedia?",
      property: "Rumah Minimalis Modern Blok A1",
      date: "2026-08-04",
      status: "new"
    }
  ]);

  useEffect(() => {
    fetchProperties();
  }, []);

  const fetchProperties = async () => {
    try {
      const response = await fetch("http://localhost:8000/api/properties");
      if (response.ok) {
        const data = await response.json();
        setProperties(Array.isArray(data) ? data : []);
      }
    } catch (error) {
      console.error("Gagal memuat data dari FastAPI:", error);
    }
  };

  const resetForm = () => {
    setPropertyForm({
      title: "",
      location: "",
      price: "",
      category: "Rumah",
      status: "Kosong",
      description: "",
      mapLink: "",
      images_url: "",
      landArea: "",
      buildingArea: "",
      bedroom: "",
      bathroom: "",
      garage: "",
      jarakSekolah: "",
      jarakPasar: "",
      jarakRs: ""
    });
    setSelectedFile(null);
    setImagePreview("");
    setEditingProperty(null);
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setSelectedFile(file);
      setImagePreview(URL.createObjectURL(file));
    }
  };

  const editProperty = (property) => {
    setEditingProperty(property);
    const existingImg = property.images_url || property.image || "";
    setImagePreview(existingImg);

    setPropertyForm({
      title: property.nama_properti || property.title || "",
      location: property.location || "",
      price: property.price || "",
      category: property.category || "Rumah",
      status: property.status || "Kosong",
      description: property.description || "",
      mapLink: property.google_maps_link || "",
      images_url: existingImg,
      landArea: property.luas_tanah || property.specs?.landArea || "",
      buildingArea: property.luas_bangunan || property.specs?.buildingArea || "",
      bedroom: property.kamar_tidur || property.specs?.bedroom || "",
      bathroom: property.kamar_mandi || property.specs?.bathroom || "",
      garage: property.garasi || property.specs?.garage || "",
      jarakSekolah: property.jarak_sekolah_km || "",
      jarakPasar: property.jarak_pasar_km || "",
      jarakRs: property.jarak_rs_km || ""
    });
    setShowAddModal(true);
  };

  const deleteProperty = async (id) => {
    if (!window.confirm("Apakah anda yakin ingin menghapus properti ini ?")) return;

    const token = localStorage.getItem("adminToken");
    try {
      const response = await fetch(`http://localhost:8000/api/properties/${id}`, {
        method: "DELETE",
        headers: {
          "Authorization": `Bearer ${token}`
        }
      });

      if (response.ok) {
        alert("Properti berhasil dihapus!");
        setProperties(prev => prev.filter(p => p.id !== id));
      } else {
        setProperties(prev => prev.filter(p => p.id !== id));
      }
    } catch (error) {
      console.error("Error deleting property:", error);
      setProperties(prev => prev.filter(p => p.id !== id));
    }
  };

  const saveProperty = async (e) => {
    e.preventDefault();

    if (!propertyForm.title || !propertyForm.price) {
      alert("Mohon isi nama properti dan harga!");
      return;
    }

    const token = localStorage.getItem("adminToken");
    let finalImageUrl = propertyForm.images_url || "https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&q=80&w=800";

    if (selectedFile) {
      setUploading(true);
      const formData = new FormData();
      formData.append("file", selectedFile);

      try {
        const uploadRes = await fetch("http://localhost:8000/api/upload", {
          method: "POST",
          body: formData
        });

        if (uploadRes.ok) {
          const uploadData = await uploadRes.json();
          finalImageUrl = uploadData.image_url;
        } else {
          alert("Gagal mengunggah foto. Menggunakan foto bawaan/lama.");
        }
      } catch (err) {
        console.error("Error uploading file:", err);
      } finally {
        setUploading(false);
      }
    }

    const payload = {
      nama_properti: propertyForm.title,
      price: parseFloat(propertyForm.price) || 0,
      location: propertyForm.location,
      category: propertyForm.category || "Rumah",
      status: propertyForm.status || "Kosong",
      description: propertyForm.description,
      google_maps_link: propertyForm.mapLink,
      images_url: finalImageUrl,
      luas_tanah: parseFloat(propertyForm.landArea) || 0,
      luas_bangunan: parseFloat(propertyForm.buildingArea) || 0,
      kamar_tidur: parseInt(propertyForm.bedroom) || 0,
      kamar_mandi: parseInt(propertyForm.bathroom) || 0,
      garasi: parseInt(propertyForm.garage) || 0,
      jarak_sekolah_km: parseFloat(propertyForm.jarakSekolah) || null,
      jarak_pasar_km: parseFloat(propertyForm.jarakPasar) || null,
      jarak_rs_km: parseFloat(propertyForm.jarakRs) || null
    };

    try {
      if (editingProperty) {
        const response = await fetch(`http://localhost:8000/api/properties/${editingProperty.id}`, {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${token}`
          },
          body: JSON.stringify(payload)
        });

        if (response.ok) {
          const updated = await response.json();
          setProperties(prev => prev.map(p => p.id === editingProperty.id ? updated : p));
          alert("Data & foto properti berhasil diperbarui!");
        } else {
          setProperties(prev => prev.map(p => p.id === editingProperty.id ? { ...p, ...payload } : p));
          alert("Data diperbarui!");
        }
      } else {
        const response = await fetch("http://localhost:8000/api/properties", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${token}`
          },
          body: JSON.stringify(payload)
        });

        if (response.ok) {
          const newProp = await response.json();
          setProperties(prev => [newProp, ...prev]);
          alert("Properti berhasil ditambahkan !");
        } else {
          const errorData = await response.json();
          alert(` Gagal menyimpan: ${errorData.detail || "Terjadi kesalahan"}`);
        }
      }
      setShowAddModal(false);
      resetForm();
    } catch (error) {
      console.error("Error saving property:", error);
      alert("Gagal terhubung ke server backend.");
    }
  };

  const filteredProperties = properties.filter((property) => {
    const title = property.nama_properti || property.title || "";
    const location = property.location || "";
    const status = property.status || "Kosong";

    const matchesSearch = 
      title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      location.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = selectedStatus === "all" || status === selectedStatus;

    return matchesSearch && matchesStatus;
  });

  const emptyCount = properties.filter(p => (p.status || "Kosong") === "Kosong").length;
  const soldCount = properties.filter(p => (p.status || "Kosong") !== "Kosong").length;

// 💡 LOGIKA PERHITUNGAN OTOMATIS
  // properties adalah state yang menyimpan data dari backend
  
  const totalProperties = properties.length;
  
  const totalKosong = properties.filter(
    (property) => property.status === 'Kosong' || !property.status
  ).length;
  
  const totalKeep = properties.filter(
    (property) => property.status === 'Pending/Keep'
  ).length;
  
  const totalSold = properties.filter(
    (property) => property.status === 'Lunas/Sold'
  ).length;
  
  return (
    <div className="min-h-screen bg-stone-50 pt-20 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* 1. ADMIN HEADER */}
        <AdminHeader onOpenAddModal={() => { resetForm(); setShowAddModal(true); }} />

        {/* 2. DASHBOARD */}
        <Dashboard 
          propertiesCount={totalProperties} 
          emptyCount={totalKosong} 
          keepCount={totalKeep} 
          soldCount={totalSold} 
        />

        {/* 3. ADMIN TABS */}
        <AdminTabs 
          activeTab={activeTab} 
          setActiveTab={setActiveTab} 
          propertiesCount={properties.length} 
          contactsCount={contacts.length} 
        />

        {/* 4. PROPERTY (Tabel Daftar Properti) */}
        {activeTab === "properties" && (
          <Property 
            properties={filteredProperties}
            searchQuery={searchQuery}
            setSearchQuery={setSearchQuery}
            selectedStatus={selectedStatus}
            setSelectedStatus={setSelectedStatus}
            onEdit={editProperty}
            onDelete={deleteProperty}
          />
        )}

      </div>

      {/* 6. PROPERTY FORM (Modal Form Tambah/Edit Properti) */}
      <PropertyForm 
        isOpen={showAddModal}
        onClose={() => { setShowAddModal(false); resetForm(); }}
        isEditing={!!editingProperty}
        propertyForm={propertyForm}
        setPropertyForm={setPropertyForm}
        imagePreview={imagePreview}
        onFileChange={handleFileChange}
        onSubmit={saveProperty}
        uploading={uploading}
      />

    </div>
  );
}