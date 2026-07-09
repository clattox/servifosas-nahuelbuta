"use client";

import { useEffect, useRef } from "react";
import { Gauge } from "lucide-react";

const FLEET = [
  {
    model: "Chevrolet NKR 513",
    capacity: "5 m³",
    use: "Camión limpia-fosas para obras, faenas y contratos de mayor volumen.",
  },
  {
    model: "Chevrolet NQR 919",
    capacity: "3 m³",
    use: "Ideal para parcelas, viviendas y arriendos puntuales de baños químicos.",
  },
  {
    model: "Chevrolet NPR70PL",
    capacity: "5 m³",
    use: "Segunda unidad de 5 m³, para cubrir dos frentes de trabajo en simultáneo.",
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
            Contamos con tres camiones limpia-fosas de distinta capacidad, lo que nos permite
            responder tanto a solicitudes domiciliarias como a contratos de obra de mayor escala,
            sin subcontratar el traslado.
          </p>
        </RevealOnScroll>

        <div className="mt-12 grid sm:grid-cols-3 gap-5">
          {FLEET.map((f, i) => (
            <RevealOnScroll key={f.model}>
              <div
                className="group bg-paper border border-concrete-light rounded-sm p-7 hover:border-petrol/30 hover:shadow-lg hover:shadow-black/5 transition-all duration-500 hover:-translate-y-1"
                style={{ transitionDelay: `${i * 150}ms` }}
              >
                <div className="w-12 h-12 bg-petrol/5 rounded-sm flex items-center justify-center group-hover:bg-petrol/10 transition-colors duration-300">
                  <Gauge className="text-petrol group-hover:scale-110 transition-transform duration-300" size={24} strokeWidth={1.6} />
                </div>
                <p className="font-mono text-3xl text-petrol mt-4 tracking-tight group-hover:text-amber transition-colors duration-300">
                  {f.capacity}
                </p>
                <p className="font-display font-bold text-sm mt-2 text-ink">{f.model}</p>
                <p className="font-body text-concrete text-sm mt-2.5 leading-relaxed">{f.use}</p>
              </div>
            </RevealOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
}
