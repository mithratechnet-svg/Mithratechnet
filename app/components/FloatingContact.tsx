"use client";

import { FaWhatsapp } from "react-icons/fa";
import { Phone } from "lucide-react";

export default function FloatingContact() {
  return (
    <div className="fixed bottom-6 right-5 z-[9999] flex flex-col gap-3">

      {/* WhatsApp Button */}
      <a
        href="https://wa.me/919059120655 "
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with us on WhatsApp"
        title="WhatsApp"
        className="group flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-xl transition-all duration-300 hover:scale-110 hover:bg-[#1EBD5B]"
      >
        <FaWhatsapp
          size={32}
          className="transition-transform duration-300 group-hover:scale-110"
        />
      </a>

      {/* Call Button */}
      <a
        href="tel:+919059120655 "
        aria-label="Call Mithratechnet"
        title="Call us"
        className="group flex h-14 w-14 items-center justify-center rounded-full bg-[#142F60] text-white shadow-xl transition-all duration-300 hover:scale-110 hover:bg-[#F07813]"
      >
        <Phone size={25} />
      </a>

    </div>
  );
}