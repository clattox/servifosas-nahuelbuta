"use client";

import { useEffect, useRef } from "react";
import { Shield, CheckCircle } from "lucide-react";

const INSTITUTIONS = [
  "Municipalidad de Cañete",
  "Municipalidad de Traiguén",
  "Municipalidad de Tirúa",
];

const COMPANIES = [
  "ECOPSA",
  "PyL Constructora",
  "Constructora Don Pedro",
  "MINM Ingeniería y Construcción",
  "SOSER",
  "Enerco",
  "Bitumix",
  "Gevial",
  "GyO Empresas",
  "Propano",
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

export default function TrustBadge() {
  return (
    <section id="confianza" className="relative px-5 sm:px-8 py-20 sm:py-28 overflow-hidden">
      {/* Fondo con textura más marcada */}
      <div className="absolute inset-0 paper-texture" />

      {/* Elemento decorativo - sello de fondo */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] opacity-[0.02] pointer-events-none">
        <svg viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg">
          <circle cx="100" cy="100" r="95" stroke="#1B3A4B" strokeWidth="0.5" strokeDasharray="4 4" />
          <circle cx="100" cy="100" r="80" stroke="#1B3A4B" strokeWidth="0.3" />
          <circle cx="100" cy="100" r="60" stroke="#1B3A4B" strokeWidth="0.3" />
          <text x="100" y="104" textAnchor="middle" fontSize="8" fill="#1B3A4B" fontFamily="monospace" opacity="0.5">
            RESOLUCIÓN SANITARIA
          </text>
        </svg>
      </div>

      <div className="mx-auto max-w-6xl relative">
        <div className="grid lg:grid-cols-[auto_1fr] gap-14 items-center">
          {/* Sello + logos oficiales */}
          <RevealOnScroll className="flex flex-col items-center lg:items-start gap-6 shrink-0">
            {/* Sello rediseñado - más impactante */}
            <div className="group relative w-48 h-48 sm:w-56 sm:h-56">
              {/* Anillo exterior */}
              <div className="absolute inset-0 rounded-full border-2 border-dashed border-petrol group-hover:border-amber transition-colors duration-500 animate-[spin_30s_linear_infinite]" />
              {/* Anillo interior */}
              <div className="absolute inset-3 rounded-full border border-petrol/30" />
              {/* Contenido del sello */}
              <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-4">
                <Shield className="text-amber mb-2" size={28} strokeWidth={1.5} />
                <span className="font-mono text-[10px] tracking-[0.2em] text-petrol">
                  RESOLUCIÓN SANITARIA
                </span>
                <span className="font-display font-extrabold text-petrol text-sm mt-1 leading-tight">
                  MINISTERIO
                  <br />
                  DE SALUD
                </span>
                <span className="font-mono text-[10px] tracking-widest text-forest mt-1.5 flex items-center gap-1">
                  <CheckCircle size={10} className="text-forest" />
                  VIGENTE
                </span>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <div className="border border-concrete-light bg-white p-2 hover:border-petrol/30 transition-colors duration-300">
                <img
                  src="/images/logo-salud-biobio.png"
                  alt="Servicio de Salud Biobío, Ministerio de Salud"
                  className="h-14 w-auto"
                />
              </div>
              <div className="border border-concrete-light bg-white p-2 hover:border-petrol/30 transition-colors duration-300">
                <img
                  src="/images/logo-essbio.png"
                  alt="ESSBIO"
                  className="h-14 w-auto"
                />
              </div>
            </div>
          </RevealOnScroll>

          <div>
            <RevealOnScroll>
              <span className="font-mono text-xs tracking-widest text-forest">
                RESPALDO FORMAL
              </span>
              <h2 className="font-display font-bold text-3xl sm:text-4xl mt-3 text-ink max-w-xl leading-tight">
                Operamos con permisos formales y contrato vigente con ESSBIO
              </h2>
              <p className="font-body text-concrete mt-5 max-w-xl leading-relaxed">
                Contamos con Resolución Sanitaria emitida por el Ministerio de Salud y contrato
                vigente con ESSBIO para la disposición de residuos en planta de tratamiento ubicada
                en la comuna de Lebu. Trabajamos de forma directa con:
              </p>
            </RevealOnScroll>

            <RevealOnScroll>
              <ul className="mt-6 grid sm:grid-cols-3 gap-3 font-body text-sm">
                {INSTITUTIONS.map((c) => (
                  <li
                    key={c}
                    className="flex items-center gap-2.5 border border-concrete-light rounded-sm px-4 py-3 text-ink/85 hover:border-amber/40 hover:bg-amber/5 transition-all duration-300"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-amber shrink-0" />
                    {c}
                  </li>
                ))}
              </ul>
            </RevealOnScroll>

            <RevealOnScroll>
              <p className="font-mono text-[11px] tracking-widest text-concrete mt-8 mb-3">
                EMPRESAS COLABORADORAS
              </p>
              <ul className="flex flex-wrap gap-2 font-body text-sm">
                {COMPANIES.map((c) => (
                  <li
                    key={c}
                    className="border border-concrete-light rounded-full px-4 py-1.5 text-ink/75 hover:border-petrol/30 hover:bg-petrol/5 hover:text-petrol transition-all duration-300 cursor-default"
                  >
                    {c}
                  </li>
                ))}
              </ul>
            </RevealOnScroll>
          </div>
        </div>
      </div>
    </section>
  );
}
