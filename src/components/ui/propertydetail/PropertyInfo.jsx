import React from "react";
import { Bath, Bed, House, LandPlot, MapPin } from "lucide-react";
import theme from "../../theme";

const PropertyInfo = ({ property }) => {
    return (
        <div>

            {/* Badge */}
            <div className="flex items-center gap-3 mb-5">

                <span className="inline-block bg-yellow-400 text-gray-900 font-semibold px-4 py-2 rounded-full">
                    {property.category}
                </span>

                <span
                    className={`inline-block font-semibold px-4 py-2 rounded-full text-white ${
                        property.status === "Dijual"
                            ? theme.class.bg
                            : "bg-green-600"
                    }`}
                >
                    {property.status}
                </span>

            </div>

            {/* Harga */}
            <h1 className={`text-5xl font-bold mt-5 ${theme.class.text}`}>
                Rp {property.price.toLocaleString("id-ID")}
            </h1>

            {/* Nama */}
            <h2 className="text-3xl font-semibold mt-4">
                {property.title}
            </h2>

            {/* Lokasi */}
            <p className="flex items-center mt-3 text-gray-600">
                <MapPin className={`mr-2 h-5 w-5 ${theme.class.text}`} />
                {property.location}
            </p>

            {/* Specification */}
            <div className="grid grid-cols-2 gap-5 mt-10">

                <div className="bg-white rounded-xl shadow p-5">

                    <LandPlot className={`${theme.class.text} mb-2`} />

                    <p className="text-2xl font-bold">
                        {property.specification.landArea} m²
                    </p>

                    <span className="text-gray-500">
                        Luas Tanah
                    </span>

                </div>

                <div className="bg-white rounded-xl shadow p-5">

                    <House className={`${theme.class.text} mb-2`} />

                    <p className="text-2xl font-bold">
                        {property.specification.buildingArea} m²
                    </p>

                    <span className="text-gray-500">
                        Luas Bangunan
                    </span>

                </div>

                <div className="bg-white rounded-xl shadow p-5">

                    <Bed className={`${theme.class.text} mb-2`} />

                    <p className="text-2xl font-bold">
                        {property.specification.bedroom}
                    </p>

                    <span className="text-gray-500">
                        Kamar Tidur
                    </span>

                </div>

                <div className="bg-white rounded-xl shadow p-5">

                    <Bath className={`${theme.class.text} mb-2`} />

                    <p className="text-2xl font-bold">
                        {property.specification.bathroom}
                    </p>

                    <span className="text-gray-500">
                        Kamar Mandi
                    </span>

                </div>

            </div>

            {/* Description */}
            <div className="mt-10">

                <h3 className="text-2xl font-bold mb-4">
                    Deskripsi
                </h3>

                <p className="text-gray-600 leading-8">
                    {property.description}
                </p>

            </div>

        </div>
    );
};

export default PropertyInfo;