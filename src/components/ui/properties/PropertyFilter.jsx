import React from "react";
import theme from "../../theme";

const categories = [ "Semua", "Rumah", "Penginapan" ];

const statusOptions = [
    { label: "Semua", value: "Semua" },
    { label: "Dijual", value: "Jual" },
    { label: "Disewakan", value: "Sewa" },
];

const PropertyFilter = ({
    selectedCategory,
    setSelectedCategory,
    selectedStatus,
    setSelectedStatus,
    totalProperty,
    totalRumah,
    totalPenginapan,
}) => {
    return (
        <>
        {/* STATUS */}
        <div className="mb-8">

            <h3 className="font-semibold text-gray-800 mb-3">
            Status
            </h3>

            <div className="flex items-center gap-4 text-lg font-medium">

            {statusOptions.map((status, index) => (
                <React.Fragment key={status.value}>

                <button
                    onClick={() => setSelectedStatus(status.value)}
                    className={`transition ${
                    selectedStatus === status.value
                        ? `${theme.class.text} font-bold`
                        : `text-gray-500 ${theme.class.textHover}`
                    }`}
                >
                    {status.label}
                </button>

                {index < statusOptions.length - 1 && (
                    <span className="text-gray-300">|</span>
                )}

                </React.Fragment>
            ))}

            </div>

            <div className="border-b mt-3"></div>

        </div>

        {/* SUMMARY */}
        <div className="grid md:grid-cols-3 gap-5 mb-10">

            <div className="bg-white rounded-2xl shadow border p-6">
            <h2 className="text-4xl font-bold {theme.class.text}">
                {totalProperty}
            </h2>

            <p className="text-gray-500 mt-2">
                Total Properti
            </p>
            </div>

            <div className="bg-white rounded-2xl shadow border p-6">
            <h2 className="text-4xl font-bold {theme.class.text}">
                {totalRumah}
            </h2>

            <p className="text-gray-500 mt-2">
                Rumah
            </p>
            </div>

            <div className="bg-white rounded-2xl shadow border p-6">
            <h2 className="text-4xl font-bold {theme.class.text}">
                {totalPenginapan}
            </h2>

            <p className="text-gray-500 mt-2">
                Penginapan
            </p>
            </div>

        </div>

        {/* KATEGORI */}

        <div className="mb-10">

            <h3 className="font-semibold text-gray-800 mb-3">
            Kategori
            </h3>

            <div className="flex flex-wrap gap-3">

            {categories.map((category) => (

                <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-5 py-2 rounded-full transition ${
                    selectedCategory === category
                    ? `${theme.class.bg} text-white`
                    : "bg-white border hover:bg-red-50"
                }`}
                >
                {category}
                </button>

            ))}

            </div>

        </div>
        </>
    );
};

export default PropertyFilter;