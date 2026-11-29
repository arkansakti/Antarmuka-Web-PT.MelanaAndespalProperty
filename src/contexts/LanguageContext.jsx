import React, { createContext, useContext, useState } from 'react';

const LanguageContext = createContext();

export const translations = {
  en: {
    nav: {
      home: 'Home',
      about: 'About',
      services: 'Services',
      location: 'Location',
      contact: 'Contact',
      admin: 'Admin',
      property: 'Property'
    },

    hero: {
      title: 'Trusted Property Solutions in Bandar Lampung',
      subtitle: 'Your premier partner for professional property sales and real estate services in Lampung',
      callNow: 'Contact Us',
      getDirections: 'Get Directions',
      contactUs: 'Contact Us'
    },

    about: {
      title: 'About Melana Andespal Properti',
      description: 'PT. Melana Andespal Property is a real estate and residential development company based in Bandar Lampung City, Lampung Province. With deep local expertise and a commitment to professionalism, we provide reliable property sales services tailored to your unique needs.',
      visionMissionTitle: 'Organizational Vision and Mission',
      visionTitle: 'Vision',
      visionDesc: 'To become a trusted property company that provides quality, affordable, and strategic housing for the community while contributing to sustainable residential development.',
      missionTitle: 'Mission',
      missionList: [
        'Provide quality and affordable housing tailored to the needs of the community.',
        'Develop strategic and comfortable residential areas with attention to residents\' needs.',
        'Deliver professional, transparent, and trustworthy services to prospective and current homeowners.',
        'Build strong relationships with consumers, partners, and stakeholders in every property development process.',
        'Support housing provision for the community, including through the development of subsidized housing.'
      ],
      whyChoose: 'Why Choose Melana Andespal Property?',
      reliability: 'Reliability',
      reliabilityDesc: 'Trusted by clients across Lampung',
      expertise: 'Local Expertise',
      expertiseDesc: 'Deep knowledge of Bandar Lampung property market',
      professional: 'Professional Service',
      professionalDesc: 'Committed to excellence in every transaction'
    },

    services: {
      title: 'Our Services',
      subtitle: 'Professional property solutions tailored to your needs',
      sales: 'Property Sales',
      salesDesc: 'Expert assistance in buying and selling residential and commercial properties',
      consultation: 'Property Consultation',
      consultationDesc: 'Professional guidance for all your property investment decisions',
      valuation: 'Property Valuation',
      valuationDesc: 'Accurate market analysis and property assessment services'
    },

    location: {
      title: 'Visit Our Office',
      address: 'Address',
      phone: 'Phone',
      hours: 'Business Hours',
      hoursDetail: 'Monday - Friday: 9:00 AM - 5:00 PM',
      status: 'Currently Closed',
      opensAt: 'Opens 9:00 AM Friday'
    },

    contact: {
      title: 'Get In Touch',
      subtitle: 'Have questions? We\'re here to help you with your property needs',
      name: 'Full Name',
      email: 'Email Address',
      phone: 'Phone Number',
      message: 'Your Message',
      submit: 'Send Message',
      sending: 'Sending...',
      success: 'Thank you! We\'ll contact you soon.',
      namePlaceholder: 'Enter your full name',
      emailPlaceholder: 'your@email.com',
      phonePlaceholder: '+62 813 6947 7211',
      messagePlaceholder: 'Tell us about your property needs...'
    },

    reviews: {
      title: 'Client Reviews',
      rating: 'Rating',
      basedOn: 'Based on',
      review: 'review'
    },

    footer: {
      description: 'Your trusted property partner in Bandar Lampung',
      quickLinks: 'Quick Links',
      contactInfo: 'Contact Information',
      rights: 'All rights reserved.'
    },

    login: {
      login: "Login",
      username: "Username / Email",
      password: "Password",
      usernamePlaceholder: "Enter username",
      passwordPlaceholder: "Enter password",
      submit: "Login",
      cancel: "Cancel",
      invalid: "Incorrect username or password."
    },

    admin: {
      dashboardTitle: "Admin Dashboard",
      dashboardSubtitle: "Manage incoming messages and properties",
      dashboard: "Dashboard",
      property: "Property",
      incomingMessages: "Incoming Messages",
      totalContacts: "Total Contacts",
      new: "New",
      contacted: "Contacted",
      resolved: "Resolved",
      all: "All",
      reply: "Reply",
      delete: "Delete",
      edit: "Edit",
      noMessages: "No contact submissions found",
      addProperty: "Add Property",
      propertyList: "Property List",
      save: "Save Property",
      cancel: "Cancel",
      propertyName: "Property Name",
      category: "Category",
      price: "Price",
      location: "Location",
      googleMaps: "Google Maps Link",
      description: "Description",
      uploadImages: "Upload Images",
      landArea: "Land Area",
      buildingArea: "Building Area",
      bedroom: "Bedroom",
      bathroom: "Bathroom",
      garage: "Garage"
    },

    property: {
      title: "Properties",
      latest: "Latest Properties",
      all: "All",
      house: "House",
      land: "Land",
      apartment: "Apartment",
      villa: "Villa",
      shophouse: "Shophouse",
      detail: "Property Detail",
      viewDetail: "View Detail",
      viewAll: "View All",
      noProperty: "No properties available.",
      specification: "Specification",
      description: "Description",
      contactAdmin: "Contact Admin",
      openMaps: "Open Google Maps",
      back: "Back",
      landArea: "Land Area",
      buildingArea: "Building Area",
      bedroom: "Bedroom",
      bathroom: "Bathroom",
      garage: "Garage"
    }

  },
  id: {
    nav: {
      home: 'Beranda',
      about: 'Tentang',
      services: 'Layanan',
      location: 'Lokasi',
      contact: 'Kontak',
      admin: 'Admin',
      property: 'Properti'
    },

    hero: {
      title: 'Solusi Properti Terpercaya di Bandar Lampung',
      subtitle: 'Mitra utama Anda untuk penjualan properti profesional dan layanan real estat di Lampung',
      callNow: 'Hubungi Kami',
      getDirections: 'Petunjuk Arah',
      contactUs: 'Hubungi Kami'
    },

    about: {
      title: 'Tentang Melana Andespal Properti',
      description: 'PT. Melana Andespal Property merupakan perusahaan yang bergerak di bidang real estat dan pengembangan perumahan yang berpusat di Kota Bandar Lampung, Provinsi Lampung. Dengan keahlian lokal yang mendalam dan komitmen terhadap profesionalisme, kami menyediakan layanan penjualan properti yang dapat diandalkan dan disesuaikan dengan kebutuhan unik Anda.',
      visionMissionTitle: 'Visi dan Misi Organisasi',
      visionTitle: 'Visi',
      visionDesc: 'Menjadi perusahaan properti terpercaya yang menyediakan hunian berkualitas, terjangkau dan strategis bagi masyarakat serta berkontribusi dalam pembangunan perumahan yang berkelanjutan.',
      missionTitle: 'Misi',
      missionList: [
        'Menyediakan hunian yang berkualitas dan terjangkau sesuai dengan kebutuhan masyarakat.',
        'Mengembangkan kawasan perumahan yang strategis dan nyaman dengan memperhatikan kebutuhan penghuni.',
        'Memberikan pelayanan yang profesional, transparan, dan terpercaya kepada calon maupun pemilik rumah.',
        'Membangun hubungan yang baik kepada konsumen, mitra, dan pemangku kepentingan dalam setiap proses pengembangan properti.',
        'Mendukung penyediaan hunian bagi masyarakat, termasuk melalui pengembangan rumah bersubsidi.'
      ],
      whyChoose: 'Mengapa Memilih Melana Andespal Property?',
      reliability: 'Terpercaya',
      reliabilityDesc: 'Dipercaya oleh klien di seluruh Lampung',
      expertise: 'Keahlian Lokal',
      expertiseDesc: 'Pengetahuan mendalam tentang pasar properti Bandar Lampung',
      professional: 'Layanan Profesional',
      professionalDesc: 'Berkomitmen untuk keunggulan dalam setiap transaksi'
    },

    services: {
      title: 'Layanan Kami',
      subtitle: 'Solusi properti profesional yang disesuaikan dengan kebutuhan Anda',
      sales: 'Penjualan Properti',
      salesDesc: 'Bantuan ahli dalam membeli dan menjual properti residensial dan komersial',
      consultation: 'Konsultasi Properti',
      consultationDesc: 'Panduan profesional untuk semua keputusan investasi properti Anda',
      valuation: 'Penilaian Properti',
      valuationDesc: 'Analisis pasar yang akurat dan layanan penilaian properti'
    },

    location: {
      title: 'Kunjungi Kantor Kami',
      address: 'Alamat',
      phone: 'Telepon',
      hours: 'Jam Operasional',
      hoursDetail: 'Senin - Jumat: 09:00 - 17:00 WIB',
      status: 'Saat Ini Tutup',
      opensAt: 'Buka 09:00 Jumat'
    },

    contact: {
      title: 'Hubungi Kami',
      subtitle: 'Ada pertanyaan? Kami siap membantu kebutuhan properti Anda',
      name: 'Nama Lengkap',
      email: 'Alamat Email',
      phone: 'Nomor Telepon',
      message: 'Pesan Anda',
      submit: 'Kirim Pesan',
      sending: 'Mengirim...',
      success: 'Terima kasih! Kami akan segera menghubungi Anda.',
      namePlaceholder: 'Masukkan nama lengkap Anda',
      emailPlaceholder: 'email@anda.com',
      phonePlaceholder: '+62 813 6947 7211',
      messagePlaceholder: 'Ceritakan tentang kebutuhan properti Anda...'
    },

    reviews: {
      title: 'Ulasan Klien',
      rating: 'Rating',
      basedOn: 'Berdasarkan',
      review: 'ulasan'
    },

    footer: {
      description: 'Mitra properti terpercaya Anda di Bandar Lampung',
      quickLinks: 'Tautan Cepat',
      contactInfo: 'Informasi Kontak',
      rights: 'Hak cipta dilindungi.'
    },

    login: {
      login: "Masuk",
      username: "Username / Email",
      password: "Password",
      usernamePlaceholder: "Masukkan username",
      passwordPlaceholder: "Masukkan password",
      submit: "Masuk",
      cancel: "Batal",
      invalid: "Username atau password salah."
    },

    admin: {
      dashboardTitle: "Dashboard Admin",
      dashboardSubtitle: "Kelola pesan masuk dan properti",
      dashboard: "Dashboard",
      property: "Properti",
      incomingMessages: "Pesan Masuk",
      totalContacts: "Total Pesan",
      new: "Baru",
      contacted: "Dihubungi",
      resolved: "Selesai",
      all: "Semua",
      reply: "Balas",
      delete: "Hapus",
      edit: "Edit",
      noMessages: "Belum ada pesan masuk.",
      addProperty: "Tambah Properti",
      propertyList: "Daftar Properti",
      save: "Simpan Properti",
      cancel: "Batal",
      propertyName: "Nama Properti",
      category: "Kategori",
      price: "Harga",
      location: "Lokasi",
      googleMaps: "Link Google Maps",
      description: "Deskripsi",
      uploadImages: "Upload Foto",
      landArea: "Luas Tanah",
      buildingArea: "Luas Bangunan",
      bedroom: "Kamar Tidur",
      bathroom: "Kamar Mandi",
      garage: "Garasi"
    },

    property: {
      title: "Properti",
      latest: "Properti Terbaru",
      all: "Semua",
      house: "Rumah",
      land: "Tanah",
      apartment: "Apartemen",
      villa: "Villa",
      shophouse: "Ruko",
      detail: "Detail Properti",
      viewDetail: "Lihat Detail",
      viewAll: "Lihat Semua",
      noProperty: "Belum ada properti.",
      specification: "Spesifikasi",
      description: "Deskripsi",
      contactAdmin: "Hubungi Admin",
      openMaps: "Buka Google Maps",
      back: "Kembali",
      landArea: "Luas Tanah",
      buildingArea: "Luas Bangunan",
      bedroom: "Kamar Tidur",
      bathroom: "Kamar Mandi",
      garage: "Garasi"
    }

  }
};

export const LanguageProvider = ({ children }) => {
  const [language, setLanguage] = useState('en');

  const t = translations[language];

  const toggleLanguage = () => {
    setLanguage(prev => prev === 'en' ? 'id' : 'en');
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t, toggleLanguage }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};