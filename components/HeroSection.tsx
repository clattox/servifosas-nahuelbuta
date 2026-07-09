"use client";

import { useEffect, useRef } from "react";
import RouteDiagram from "./RouteDiagram";

export default function HeroSection() {
  const diagramRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("animate-fade-up");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.2 }
    );

    if (diagramRef.current) {
      observer.observe(diagramRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="top"
      className="relative pt-32 pb-20 sm:pt-40 sm:pb-28 px-5 sm:px-8 overflow-hidden"
    >
      {/* Fondo paper con textura */}
      <div className="absolute inset-0 paper-texture" />

      {/* Patrón topográfico muy sutil sobre fondo claro */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none">
        <svg viewBox="0 0 400 400" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
          <path d="M50 200 Q100 150 150 200 T250 200 T350 200" stroke="#1B3A4B" strokeWidth="0.5" fill="none" />
          <path d="M50 220 Q100 170 150 220 T250 220 T350 220" stroke="#1B3A4B" strokeWidth="0.5" fill="none" />
          <path d="M50 240 Q100 190 150 240 T250 240 T350 240" stroke="#1B3A4B" strokeWidth="0.5" fill="none" />
          <path d="M50 180 Q100 130 150 180 T250 180 T350 180" stroke="#1B3A4B" strokeWidth="0.5" fill="none" />
          <path d="M50 160 Q100 110 150 160 T250 160 T350 160" stroke="#1B3A4B" strokeWidth="0.5" fill="none" />
        </svg>
      </div>

      {/* Línea decorativa tipo plano técnico - esquina superior derecha */}
      <div className="absolute top-0 right-0 w-64 h-64 opacity-[0.04] pointer-events-none">
        <svg viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg">
          <circle cx="100" cy="100" r="80" stroke="#1B3A4B" strokeWidth="0.5" />
          <circle cx="100" cy="100" r="60" stroke="#1B3A4B" strokeWidth="0.5" />
          <circle cx="100" cy="100" r="40" stroke="#1B3A4B" strokeWidth="0.5" />
          <line x1="20" y1="100" x2="180" y2="100" stroke="#1B3A4B" strokeWidth="0.3" />
          <line x1="100" y1="20" x2="100" y2="180" stroke="#1B3A4B" strokeWidth="0.3" />
        </svg>
      </div>

      <div className="mx-auto max-w-6xl relative">
        <div className="grid lg:grid-cols-[1.2fr_1fr] gap-10 lg:gap-14 items-start">
          <div className="flex flex-col items-start gap-6">
            {/* Logo más grande */}
            <div className="animate-fade-up">
              <img
                src="/images/logo-servifosas.png"
                alt="Servifosas Nahuelbuta"
                className="h-28 sm:h-32 w-auto"
              />
            </div>

            <span className="font-mono text-xs tracking-widest text-forest border border-forest/40 rounded-sm px-3 py-1 animate-fade-up">
              PROVINCIA DE ARAUCO · REGIÓN DEL BIOBÍO
            </span>

            <h1 className="font-display font-extrabold text-4xl sm:text-5xl lg:text-6xl leading-[1.05] tracking-tight text-ink animate-fade-up">
              Limpieza de fosas y soluciones sanitarias,{" "}
              <span className="text-petrol relative inline-block">
                hechas para durar.
                <span className="absolute -bottom-1 left-0 w-full h-[3px] bg-amber/60 rounded-full" />
              </span>
            </h1>

            <p className="font-body text-lg sm:text-xl text-concrete max-w-xl animate-fade-up">
              Soluciones sanitarias eficientes y responsables.
            </p>

            <div className="flex flex-wrap gap-4 pt-2 animate-fade-up">
              <a
                href="#contacto"
                className="inline-flex items-center rounded-sm bg-amber text-paper font-medium px-6 py-3.5 hover:bg-amber/90 transition-all duration-300 hover:shadow-lg hover:shadow-amber/25 active:scale-[0.97]"
              >
                Cotizar servicio
              </a>
              <a
                href="#servicios"
                className="inline-flex items-center rounded-sm border border-petrol text-petrol font-medium px-6 py-3.5 hover:bg-petrol hover:text-paper transition-all duration-300 active:scale-[0.97]"
              >
                Ver servicios
              </a>
            </div>
          </div>

          {/* Figura tipo ficha técnica: foto real de terreno, con marco y rótulo */}
          <figure className="border border-concrete-light bg-white/40 p-2.5 animate-scale-in">
            <div className="relative overflow-hidden group">
              <img
                src="/images/hero-bg.jpg"
                alt="Camión limpia-fosas de Servifosas Nahuelbuta en terreno, realizando extracción"
                className="w-full h-64 sm:h-72 lg:h-80 object-cover transition-transform duration-700 group-hover:scale-[1.03]"
              />
              <span className="absolute top-0 left-0 bg-petrol text-paper font-mono text-[10px] tracking-widest px-2.5 py-1">
                REGISTRO EN TERRENO
              </span>
              {/* Overlay sutil en hover */}
              <div className="absolute inset-0 bg-petrol/0 group-hover:bg-petrol/5 transition-colors duration-500" />
            </div>
            <figcaption className="font-mono text-[11px] tracking-widest text-concrete px-1 pt-2.5 flex items-center justify-between">
              <span>CAÑETE — PROVINCIA DE ARAUCO</span>
              <span className="w-2 h-2 rounded-full bg-forest animate-pulse-subtle" />
            </figcaption>
          </figure>
        </div>

        {/* Elemento firma: la ruta del servicio */}
        <div
          ref={diagramRef}
          className="mt-16 sm:mt-20 rounded-sm border border-concrete-light bg-paper/60 py-6 sm:py-8 overflow-x-auto opacity-0"
        >
          <RouteDiagram className="w-full min-w-[560px] h-auto px-4" />
        </div>
      </div>
    </section>
  );
}
