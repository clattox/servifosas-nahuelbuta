"use client";

import { useEffect, useRef } from "react";
import { HardHat, TreePine, PartyPopper, Wheat, Factory, Tent } from "lucide-react";

const USE_CASES = [
  { icon: HardHat, title: "Obras de construcción" },
  { icon: TreePine, title: "Faenas forestales" },
  { icon: PartyPopper, title: "Eventos y celebraciones" },
  { icon: Wheat, title: "Parcelas y agricultura" },
  { icon: Factory, title: "Industrias" },
  { icon: Tent, title: "Campamentos y faenas remotas" },
];

const FEATURES = [
  "Unidades estándar con o sin lavamanos",
  "Mantención y limpieza periódica incluida",
  "Entrega y retiro en toda la Provincia de Arauco",
  "Flota propia, sin intermediarios",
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

export default function BanosQuimicos() {
  return (
    <section id="banos-quimicos" className="relative px-5 sm:px-8 py-16 sm:py-20 bg-paper-dim overflow-hidden">
      {/* Elemento decorativo */}
      <div className="absolute inset-0 opacity-[0.02] pointer-events-none"
        style={{
          backgroundImage: `radial-gradient(circle at 20% 50%, #16232a 1px, transparent 1px)`,
          backgroundSize: '40px 40px',
        }}
      />

      <div className="mx-auto max-w-6xl relative">
        <RevealOnScroll>
          <span className="inline-block font-mono text-[10px] tracking-widest bg-amber text-white px-3 py-1 rounded-sm mb-6">
            SERVICIO DESTACADO
          </span>
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-ink leading-tight text-balance">
            Arriendo de baños químicos portátiles
          </h2>
          <p className="font-body text-concrete mt-4 text-base sm:text-lg max-w-2xl leading-relaxed">
            Solución inmediata para obras, eventos y faenas en la Provincia de Arauco.
          </p>
        </RevealOnScroll>

        {/* Grid de casos de uso: 2 col mobile, 3 col desktop */}
        <div className="mt-12 grid grid-cols-2 sm:grid-cols-3 gap-4 sm:gap-6">
          {USE_CASES.map((uc) => (
            <RevealOnScroll key={uc.title}>
              <div className="bg-paper border border-concrete-light rounded-sm p-5 sm:p-6 text-center hover:border-amber/30 hover:shadow-md transition-all duration-300">
                <div className="w-12 h-12 bg-amber/10 rounded-full flex items-center justify-center mx-auto">
                  <uc.icon className="text-amber" size={24} strokeWidth={1.6} />
                </div>
                <p className="font-display font-bold text-sm sm:text-base text-ink mt-3 leading-snug">
                  {uc.title}
                </p>
              </div>
            </RevealOnScroll>
          ))}
        </div>

        {/* Características del servicio */}
        <RevealOnScroll>
          <div className="mt-12 bg-paper border border-concrete-light rounded-sm p-6 sm:p-8">
            <h3 className="font-display font-bold text-lg text-ink mb-5">
              Características del servicio
            </h3>
            <ul className="grid sm:grid-cols-2 gap-3">
              {FEATURES.map((f) => (
                <li key={f} className="flex items-start gap-3 font-body text-sm text-concrete">
                  <span className="mt-0.5 w-5 h-5 rounded-full bg-forest/10 flex items-center justify-center shrink-0">
                    <svg className="w-3 h-3 text-forest" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                  </span>
                  {f}
                </li>
              ))}
            </ul>
          </div>
        </RevealOnScroll>

        {/* CTA */}
        <RevealOnScroll>
          <div className="mt-10 text-center">
            <a
              href="https://wa.me/56993099113?text=Hola,%20quiero%20cotizar%20arriendo%20de%20baños%20químicos"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center rounded-sm bg-[#25D366] text-white font-medium px-8 py-4 hover:bg-[#25D366]/90 transition-all duration-300 hover:shadow-lg hover:shadow-[#25D366]/25 active:scale-[0.97] text-base"
            >
              Cotizar arriendo por WhatsApp
            </a>
          </div>
        </RevealOnScroll>
      </div>
    </section>
  );
}
