"use client";

import { useEffect, useRef } from "react";
import { Truck, Recycle, DoorOpen } from "lucide-react";

const SERVICES = [
  {
    code: "RUTA-ARR",
    icon: DoorOpen,
    title: "Arriendo de baños químicos",
    text: "Baños químicos portátiles estándar, con o sin lavamanos. Disponibles para obras de construcción, faenas forestales, eventos, parcelas, industrias y proyectos agrícolas. Incluye mantención periódica.",
    accent: "border-amber",
    bgAccent: "bg-amber/5",
    iconBg: "bg-amber/10",
    iconColor: "text-amber",
    featured: true,
  },
  {
    code: "RUTA-FOSA",
    icon: Truck,
    title: "Limpieza de fosas",
    text: "Extracción de aguas servidas desde fosas sépticas, contenedores o almacenadores, y traslado hacia planta de tratamiento para su disposición final.",
    accent: "border-petrol",
    bgAccent: "bg-petrol/5",
    iconBg: "bg-petrol/10",
    iconColor: "text-petrol",
  },
  {
    code: "RUTA-RES",
    icon: Recycle,
    title: "Gestión de residuos",
    text: "Extracción de residuos desde baños químicos portátiles, con disposición conforme a norma.",
    accent: "border-forest",
    bgAccent: "bg-forest/5",
    iconBg: "bg-forest/10",
    iconColor: "text-forest",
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

export default function ServicesGrid() {
  return (
    <section id="servicios" className="relative px-5 sm:px-8 py-16 sm:py-20 overflow-hidden">
      {/* Línea decorativa de plano */}
      <div className="absolute top-0 left-0 right-0 blueprint-line" />

      <div className="mx-auto max-w-6xl relative">
        <RevealOnScroll>
          <span className="font-mono text-xs tracking-widest text-forest">NUESTROS SERVICIOS</span>
          <h2 className="font-display font-bold text-3xl sm:text-4xl mt-3 max-w-2xl text-ink text-balance">
            Tres pilares que cubren todo el ciclo sanitario
          </h2>
        </RevealOnScroll>

        <div className="mt-16 grid md:grid-cols-3 gap-8">
          {SERVICES.map(({ code, icon: Icon, title, text, accent, bgAccent, iconBg, iconColor, featured }, i) => {
            const hoverColor = iconColor === 'text-petrol' ? '#1b3a4b' : iconColor === 'text-forest' ? '#3f6b4c' : '#d97a2b';
            return (
            <RevealOnScroll key={code}>
              <div
                className={`group relative bg-white/70 border border-concrete-light/40 rounded-sm p-8 flex flex-col hover:shadow-xl hover:shadow-black/5 hover:border-concrete-light transition-all duration-500 hover:-translate-y-1 ${bgAccent} ${featured ? 'md:col-span-2 md:flex-row md:items-center md:gap-8 md:p-10' : ''}`}
                style={{ transitionDelay: `${i * 150}ms` }}
              >
                {featured && (
                  <span className="absolute -top-2.5 right-4 font-mono text-[10px] tracking-widest bg-amber text-white px-3 py-1 rounded-sm shadow-sm">
                    MÁS SOLICITADO
                  </span>
                )}

                {/* Código de ruta */}
                <span className="font-mono text-[11px] tracking-widest text-concrete/60 group-hover:text-concrete transition-colors duration-300">
                  {code}
                </span>

                {/* Icono con fondo */}
                <div className={`mt-4 w-12 h-12 ${iconBg} rounded-sm flex items-center justify-center group-hover:scale-110 transition-transform duration-300 ${featured ? 'md:mt-0 md:shrink-0' : ''}`}>
                  <Icon className={iconColor} size={24} strokeWidth={1.6} />
                </div>

                <div className={featured ? 'md:flex-1' : ''}>
                  <h3
                    className="font-display font-bold text-xl mt-4 text-ink transition-colors duration-300"
                    style={{ '--hover-color': hoverColor } as React.CSSProperties}
                  >
                    {title}
                  </h3>
                  <p className="font-body text-concrete text-sm mt-2.5 leading-relaxed flex-1">
                    {text}
                  </p>

                  {/* Línea decorativa inferior que se revela en hover */}
                  <div className={`mt-6 h-[2px] w-0 group-hover:w-full transition-all duration-500 rounded-full ${accent.replace('border-', 'bg-')}`} />
                </div>
              </div>
            </RevealOnScroll>
            );
          })}
        </div>
      </div>
    </section>
  );
}
