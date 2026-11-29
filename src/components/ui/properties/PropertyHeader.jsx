import React from "react";
import theme from "../../theme";

const PropertyHeader = () => {
    return (
        <div className={`${theme.class.bg} text-white py-14`}>
        <div className="max-w-7xl mx-auto px-5">
            <h1 className="text-4xl font-bold">
            Daftar Properti
            </h1>

            <p className="mt-2 text-red-100">
            Temukan properti terbaik sesuai kebutuhan Anda.
            </p>
        </div>
        </div>
    );
};

export default PropertyHeader;