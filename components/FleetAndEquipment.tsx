"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { Gauge } from "lucide-react";

const FLEET = [
  {
    model: "Chevrolet NKR 513",
    capacity: "1 m³",
    use: "Camión limpia-fosas para obras, faenas y contratos de mayor volumen.",
    image: "/images/flota-patio.jpg",
    w: 1080,
    h: 1920,
  },
  {
    model: "Chevrolet NQR 919",
    capacity: "5 m³",
    use: "Ideal para parcelas, viviendas y arriendos puntuales de baños químicos.",
    image: "/images/hero-camion-lago.jpg",
    w: 1920,
    h: 1212,
  },
];

function useScrollReveal() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            (entry.target as HTMLElement).classList.add("animate-fade-up");
            (entry.target as HTMLElement).style.opacity = "1";
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 }
    );

    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return ref;
}

function RevealOnScroll({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  const ref = useScrollReveal();
  return (
    <div ref={ref} className={`opacity-0 ${className}`}>
      {children}
    </div>
  );
}

export default function FleetAndEquipment() {
  return (
    <section id="flota" className="relative px-5 sm:px-8 py-16 sm:py-20 bg-paper-dim overflow-hidden">
      {/* Elemento decorativo - cuadrícula tipo plano técnico */}
      <div className="absolute inset-0 opacity-[0.02] pointer-events-none"
        style={{
          backgroundImage: `linear-gradient(#16232a 1px, transparent 1px), linear-gradient(90deg, #16232a 1px, transparent 1px)`,
          backgroundSize: '60px 60px',
        }}
      />

      <div className="mx-auto max-w-6xl relative">
        <RevealOnScroll>
          <span className="font-mono text-xs tracking-widest text-forest">
            CAPACIDAD TÉCNICA
          </span>
          <h2 className="font-display font-bold text-3xl sm:text-4xl mt-3 max-w-xl text-ink leading-tight text-balance">
            Flota propia, dimensionada para cada faena
          </h2>
          <p className="font-body text-concrete mt-5 leading-relaxed max-w-xl">
            Contamos con dos camiones limpia-fosas de distinta capacidad, lo que nos permite
            responder tanto a solicitudes domiciliarias como a contratos de obra de mayor escala,
            sin subcontratar el traslado.
          </p>
        </RevealOnScroll>

        {/* 1 columna en mobile, 2 en desktop */}
        <div className="mt-16 grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-8">
          {FLEET.map((f, i) => (
            <RevealOnScroll key={f.model}>
              <div
                className="group bg-paper border border-concrete-light rounded-sm overflow-hidden hover:border-petrol/30 hover:shadow-lg hover:shadow-black/5 transition-all duration-500 hover:-translate-y-1"
                style={{ transitionDelay: `${i * 150}ms` }}
              >
                {/* Foto del camión */}
                <div className="relative h-40 sm:h-48 overflow-hidden">
                  <Image
                    src={f.image}
                    alt={`${f.model} de Servifosas Nahuelbuta`}
                    fill
                    className="object-cover object-center transition-transform duration-700 group-hover:scale-105"
                    sizes="(max-width: 640px) 100vw, 50vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-paper/60 to-transparent" />
                </div>
                <div className="p-6 sm:p-8">
                  <div className="w-12 h-12 bg-petrol/10 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                    <Gauge className="text-petrol" size={24} strokeWidth={1.6} />
                  </div>
                  <p className="font-mono text-3xl text-petrol mt-4 tracking-tight group-hover:text-amber transition-colors duration-300">
                    {f.capacity}
                  </p>
                  <p className="font-display font-bold text-sm mt-2 text-ink">{f.model}</p>
                  <p className="font-body text-concrete text-sm mt-2.5 leading-relaxed">{f.use}</p>
                </div>
              </div>
            </RevealOnScroll>
          ))}
        </div>

        {/* Tarjeta de flota en expansión */}
        <RevealOnScroll>
          <div className="mt-6 sm:mt-8 bg-paper border border-dashed border-amber/40 rounded-sm p-6 sm:p-8 text-center hover:border-amber/60 transition-colors duration-300">
            <p className="font-display font-bold text-lg text-ink">Flota en expansión</p>
            <p className="font-body text-concrete text-sm mt-2 leading-relaxed max-w-lg mx-auto">
              Próximamente incorporaremos nuevas unidades para seguir brindando el mejor servicio
              en toda la Provincia de Arauco.
            </p>
          </div>
        </RevealOnScroll>
      </div>
    </section>
  );
}
