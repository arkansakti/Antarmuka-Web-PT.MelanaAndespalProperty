import React from "react";
import { MapPin } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { Button } from "../../button";
import theme from "../../theme";

const PropertyGrid = ({ filteredProperties }) => {
    const navigate = useNavigate();

    if (filteredProperties.length === 0) {
        return (
        <div className="text-center py-20">
            <h3 className="text-2xl font-semibold">
            Tidak ada properti saat ini
            </h3>
        </div>
        );
    }

    return (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredProperties.map((property) => (
            <div
            key={property.id}
            className="bg-white rounded-3xl overflow-hidden shadow hover:shadow-xl duration-300"
            >
            <img
                src={property.images[0]}
                alt={property.title}
                className="h-64 w-full object-cover"
            />

            <div className="p-6">
                <div className="flex gap-2 mb-4">
                    <span className="inline-block bg-yellow-400 rounded-full px-4 py-1 text-sm font-semibold">
                        {property.category}
                    </span>

                    <span
                        className={`inline-block rounded-full px-4 py-1 text-sm font-semibold text-white ${
                        property.status === "Jual"
                            ? "bg-green-600"
                            : "bg-purple-600"
                        }`}
                    >
                        {property.status === "Jual"
                        ? "Dijual"
                        : "Disewakan"}
                    </span>
                </div>

                <h3 className={`text-3xl font-bold ${theme.class.text}`}>
                    Rp {property.price.toLocaleString("id-ID")}

                    {property.status === "Sewa" &&
                        property.rentalUnit && (
                        <span className="text-lg text-gray-500 font-medium">
                            {" "}
                            / {property.rentalUnit}
                        </span>
                        )
                    }
                </h3>

                <h4 className="text-xl font-semibold mt-3">
                {property.title}
                </h4>

                <p className="mt-3 flex items-center text-gray-500">
                <MapPin className="mr-2 h-4 w-4" />
                {property.location}
                </p>

                <Button
                onClick={() => navigate(`/property/${property.id}`)}
                className={`mt-6 w-full ${theme.class.buttonPrimary} cursor-pointer`}
                >
                Detail Properti
                </Button>
            </div>
            </div>
        ))}
        </div>
    );
};

export default PropertyGrid;