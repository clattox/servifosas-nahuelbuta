"use client";

import { MessageCircle, Phone, Shield, FileCheck, Droplets, MapPin } from "lucide-react";

const BENEFITS = [
  {
    icon: Shield,
    title: "Más de 10 años",
    subtitle: "de experiencia",
  },
  {
    icon: FileCheck,
    title: "Resolución Sanitaria",
    subtitle: "Vigente",
  },
  {
    icon: Droplets,
    title: "Contrato",
    subtitle: "ESSBIO",
  },
  {
    icon: MapPin,
    title: "Cobertura",
    subtitle: "Provincia de Arauco",
  },
];

export default function HeroSection() {
  return (
    <section id="top" className="relative min-h-screen flex flex-col">
      {/* Foto de fondo a pantalla completa */}
      <div className="absolute inset-0">
        <img
          src="/images/hero-camion-lago.jpg"
          alt="Camión NQR 919 de Servifosas Nahuelbuta frente al lago, Provincia de Arauco"
          className="w-full h-full object-cover object-center"
          loading="eager"
        />
        {/* Degradado suave de abajo hacia arriba — el paisaje sigue visible */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
      </div>

      {/* Contenido principal — alineado a la izquierda */}
      <div className="relative z-10 flex-1 flex flex-col items-start justify-center px-5 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-6xl w-full">
          <h1
            className="font-display font-bold text-5xl sm:text-6xl lg:text-7xl text-white leading-[1.05] tracking-tight animate-fade-up text-balance"
            style={{ animationDuration: "600ms" }}
          >
            <span className="block">Cuando la limpieza</span>
            <span className="block">sanitaria no puede</span>
            <span className="block text-amber mt-1">esperar.</span>
          </h1>

          <p
            className="font-body text-lg sm:text-xl text-white/80 mt-6 max-w-xl leading-relaxed animate-fade-up"
            style={{ animationDelay: "200ms", animationDuration: "600ms" }}
          >
            Limpieza de fosas sépticas, arriendo de baños químicos y atención rápida para hogares, empresas y faenas.
          </p>

          <p
            className="font-mono text-sm sm:text-base tracking-wide text-white/70 mt-4 animate-fade-up"
            style={{ animationDelay: "300ms", animationDuration: "600ms" }}
          >
            Limpieza de fosas · Arriendo de baños químicos · Emergencias sanitarias
          </p>

          {/* Botones */}
          <div
            className="flex flex-col sm:flex-row gap-4 mt-8 sm:mt-10 w-full sm:w-auto animate-fade-up"
            style={{ animationDelay: "400ms", animationDuration: "600ms" }}
          >
            <a
              href="https://wa.me/56993099113?text=Hola,%20quiero%20cotizar%20un%20servicio"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-3 rounded-sm bg-[#25D366] text-white font-medium px-8 py-4 text-base hover:bg-[#25D366]/90 transition-all duration-300 hover:shadow-lg hover:shadow-[#25D366]/25 active:scale-[0.97]"
            >
              <MessageCircle size={20} strokeWidth={1.6} />
              Solicitar por WhatsApp
            </a>
            <a
              href="tel:+56993099113"
              className="inline-flex items-center justify-center gap-3 rounded-sm border border-white text-white font-medium px-8 py-4 text-base hover:bg-white/10 transition-all duration-300 active:scale-[0.97]"
            >
              <Phone size={20} strokeWidth={1.6} />
              Llamar ahora
            </a>
          </div>
        </div>
      </div>

      {/* Tarjetas de prueba social — glassmorphism sutil */}
      <div className="relative z-10 pb-6 sm:pb-8 lg:pb-10 px-5 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-6xl w-full">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
            {BENEFITS.map((item, i) => (
              <div
                key={item.title}
                className="bg-white/10 backdrop-blur-sm border border-white/15 rounded-lg p-5 animate-fade-up"
                style={{
                  animationDelay: `${500 + i * 100}ms`,
                  animationDuration: "600ms",
                }}
              >
                <item.icon size={28} strokeWidth={1.4} className="text-amber mb-3" />
                <p className="text-white font-display font-bold text-sm leading-tight">{item.title}</p>
                <p className="text-white/70 font-body text-sm leading-tight mt-0.5">{item.subtitle}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
