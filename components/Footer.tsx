"use client";

import Image from "next/image";
import { Phone, Mail, MapPin, MessageCircle } from "lucide-react";

const PHONES = ["+569 93099113", "+569 88965383", "+569 84518395"];
const EMAIL = "servifosas.nahuelbuta@gmail.com";
const COMUNAS = ["Cañete", "Contulmo", "Tirúa", "Lebu", "Los Álamos", "Arauco", "Curanilahue"];

export default function Footer() {
  return (
    <footer id="contacto" className="relative px-5 sm:px-8 py-16 sm:py-20 bg-ink text-paper overflow-hidden">
      {/* Cuadrícula decorativa de fondo */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage: `linear-gradient(#f5f2ea 1px, transparent 1px), linear-gradient(90deg, #f5f2ea 1px, transparent 1px)`,
          backgroundSize: '40px 40px',
        }}
      />

      <div className="mx-auto max-w-6xl relative">
        {/* 1 columna en mobile, 2 en desktop */}
        <div className="flex flex-col md:grid md:grid-cols-[1.1fr_1fr] gap-10 md:gap-12">
          <div className="text-center md:text-left">
            <Image
              src="/images/logo-servifosas.png"
              alt="Servifosas Nahuelbuta"
              width={200}
              height={64}
              className="h-16 w-auto bg-paper rounded-sm p-2 mx-auto md:mx-0"
              style={{ width: "auto", height: "4rem" }}
            />
            <p className="font-body text-paper/70 mt-4 max-w-sm leading-relaxed mx-auto md:mx-0">
              Soluciones sanitarias eficientes y responsables para la Provincia de Arauco.
            </p>

            {/* Línea divisoria decorativa */}
            <div className="blueprint-line w-48 mt-6 opacity-30 mx-auto md:mx-0" />

            <p className="font-mono text-xs text-paper/50 mt-6">
              © {new Date().getFullYear()} Servifosas Nahuelbuta. Cañete, Región del Biobío.
            </p>
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1 mt-3 justify-center md:justify-start">
              <a
                href="/privacidad"
                className="font-mono text-xs text-paper/40 hover:text-amber transition-colors underline underline-offset-2"
              >
                Política de Privacidad
              </a>
              <button
                onClick={() => { localStorage.removeItem('cookie-consent'); localStorage.removeItem('cookie-analytics'); window.location.reload(); }}
                className="font-mono text-xs text-paper/40 hover:text-paper/70 transition-colors"
              >
                Configurar cookies
              </button>
            </div>
            <p className="font-mono text-xs text-paper/40 mt-2 text-center md:text-left">
              Diseñado y desarrollado por{" "}
              <a
                href="https://claunet.cl"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-amber transition-colors"
              >
                ClauNet
              </a>
            </p>
          </div>

          <div className="font-body text-center md:text-left space-y-10">
            <div>
              <h3 className="font-display font-bold text-lg mb-5 flex items-center gap-2 justify-center md:justify-start">
                Contacto
                <span className="w-2 h-2 rounded-full bg-amber animate-pulse-subtle" />
              </h3>

              <div className="space-y-4">
                <div className="flex items-start gap-3 group justify-center md:justify-start">
                  <MapPin size={18} strokeWidth={1.6} className="text-amber mt-0.5 shrink-0 group-hover:scale-110 transition-transform duration-300" />
                  <span className="text-paper/80 text-sm">Cañete, Provincia de Arauco, Biobío</span>
                </div>

                <div className="flex items-start gap-3 group justify-center md:justify-start">
                  <Phone size={18} strokeWidth={1.6} className="text-amber mt-0.5 shrink-0 group-hover:scale-110 transition-transform duration-300" />
                  <div className="flex flex-col gap-1.5">
                    {PHONES.map((p) => (
                      <a
                        key={p}
                        href={`tel:${p.replace(/\s/g, "")}`}
                        className="font-mono text-sm text-paper/80 hover:text-amber transition-colors"
                      >
                        {p}
                      </a>
                    ))}
                  </div>
                </div>

                <div className="flex items-start gap-3 group justify-center md:justify-start">
                  <MessageCircle size={18} strokeWidth={1.6} className="text-amber mt-0.5 shrink-0 group-hover:scale-110 transition-transform duration-300" />
                  <a
                    href="https://wa.me/56993099113?text=Hola%2C%20quiero%20cotizar%20un%20servicio"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-mono text-sm text-paper/80 hover:text-amber transition-colors"
                  >
                    +569 93099113 (WhatsApp)
                  </a>
                </div>

                <div className="flex items-start gap-3 group justify-center md:justify-start">
                  <Mail size={18} strokeWidth={1.6} className="text-amber mt-0.5 shrink-0 group-hover:scale-110 transition-transform duration-300" />
                  <a
                    href={`mailto:${EMAIL}`}
                    className="font-mono text-sm text-paper/80 hover:text-amber transition-colors break-all"
                  >
                    {EMAIL}
                  </a>
                </div>
              </div>
            </div>

            {/* Cobertura */}
            <div>
              <h3 className="font-display font-bold text-sm mb-3 text-center md:text-left">
                Cobertura
              </h3>
              <p className="font-body text-sm text-paper/60 leading-relaxed">
                {COMUNAS.join(" · ")}
              </p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
