import React from "react";
import KPRSimulator from "../properties/KPRSimulator";
import theme from "../../theme";

const PropertySidebar = ({ property }) => {
    return (
        <div className="space-y-6">

            {/* Action Card */}
            <div className="bg-white rounded-2xl shadow-lg p-6 border">

                <h3 className="text-2xl font-bold mb-6">
                    Tertarik dengan properti ini?
                </h3>

                <div className="space-y-4">

                    <a
                        href="/#contact"
                        className={`block w-full text-center py-4 rounded-xl transition font-semibold ${theme.class.buttonPrimary}`}
                    >
                        Hubungi Kami
                    </a>

                    <a
                        href={property.mapLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`block w-full text-center py-4 rounded-xl transition font-semibold ${theme.class.buttonOutline}`}
                    >
                        Buka Google Maps
                    </a>

                </div>
            </div>
        </div>
    );
};

export default PropertySidebar;