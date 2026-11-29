import React from "react";
import { MessageCircle, Instagram, Facebook, X } from "lucide-react";

const ContactModal = ({
  showContactModal,
  setShowContactModal,
  whatsappLink,
  instagramLink,
  facebookLink,
}) => {
    if (!showContactModal) return null;

    return (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 px-5">
            <div className="bg-white rounded-3xl shadow-2xl w-full max-w-sm">
                <div className="flex items-center justify-between p-6 border-b">
                    <h2 className="text-2xl font-bold">
                        Hubungi Kami
                    </h2>

                    <button
                        onClick={() => setShowContactModal(false)}
                        className="cursor-pointer"
                    >
                        <X />
                    </button>
                </div>

                <div className="p-6 space-y-4">
                    <button
                        onClick={() => window.open(whatsappLink, "_blank")}
                        className="w-full flex items-center gap-4 rounded-xl cursor-pointer bg-green-500 hover:bg-green-600 text-white px-5 py-4 transition"
                    >
                        <MessageCircle />
                        <span className="font-semibold">
                        WhatsApp
                        </span>
                    </button>

                    <button
                        onClick={() => window.open(instagramLink, "_blank")}
                        className="w-full flex items-center gap-4 rounded-xl cursor-pointer bg-linear-to-r from-pink-500 via-red-500 to-yellow-500 text-white px-5 py-4"
                    >
                        <Instagram />
                        <span className="font-semibold">
                        Instagram
                        </span>
                    </button>

                    <button
                        onClick={() => window.open(facebookLink, "_blank")}
                        className="w-full flex items-center gap-4 rounded-xl cursor-pointer bg-blue-600 hover:bg-blue-700 text-white px-5 py-4"
                    >
                        <Facebook />
                        <span className="font-semibold">
                        Facebook
                        </span>
                    </button>
                </div>
            </div>
        </div>
    );
};

export default ContactModal;