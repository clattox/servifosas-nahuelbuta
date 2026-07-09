"use client";

import { MessageCircle } from "lucide-react";

export default function WhatsAppButton() {
  return (
    <a
      href="https://wa.me/56993099113?text=Hola%2C%20quiero%20cotizar%20un%20servicio"
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-40 flex items-center gap-2 bg-[#25D366] text-white rounded-full px-5 py-3 shadow-lg hover:shadow-xl hover:shadow-[#25D366]/25 transition-all duration-300 hover:scale-105 active:scale-[0.97] group"
      aria-label="Contactar por WhatsApp"
    >
      <MessageCircle size={22} fill="white" stroke="none" />
      <span className="font-body text-sm font-medium hidden sm:inline group-hover:block">
        Cotizar por WhatsApp
      </span>
    </a>
  );
}
