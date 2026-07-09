"use client";

import { useEffect, useRef } from "react";
import { Landmark, Wrench, Repeat } from "lucide-react";

const ITEMS = [
  {
    icon: Landmark,
    title: "Licitaciones públicas",
    text: "Retiro de aguas servidas en establecimientos educacionales, postas rurales y dependencias públicas de distintas comunas de la provincia.",
  },
  {
    icon: Wrench,
    title: "Arriendo y mantención",
    text: "Servicio de arriendo y mantención de baños químicos para empresas y particulares.",
  },
  {
    icon: Repeat,
    title: "Extracción periódica",
    text: "Acuerdos con empresas privadas y clientes domiciliarios para la extracción periódica de residuos y gestión sanitaria.",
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

export default function Experience() {
  return (
    <section id="experiencia" className="relative px-5 sm:px-8 py-16 sm:py-20 bg-paper-dim overflow-hidden">
      {/* Línea decorativa */}
      <div className="absolute top-0 left-0 right-0 blueprint-line" />

      <div className="mx-auto max-w-6xl relative">
        <RevealOnScroll>
          <span className="font-mono text-xs tracking-widest text-forest">TRAYECTORIA</span>
          <h2 className="font-display font-bold text-3xl sm:text-4xl mt-3 max-w-xl text-ink leading-tight text-balance">
            Experiencia en el sector público y privado
          </h2>
        </RevealOnScroll>

        <div className="mt-16 grid md:grid-cols-3 gap-8">
          {ITEMS.map(({ icon: Icon, title, text }, i) => (
            <RevealOnScroll key={title}>
              <div
                className="group bg-paper border border-concrete-light rounded-sm p-8 hover:border-forest/30 hover:shadow-lg hover:shadow-black/5 transition-all duration-500 hover:-translate-y-1"
                style={{ transitionDelay: `${i * 150}ms` }}
              >
                <div className="w-12 h-12 bg-forest/5 rounded-sm flex items-center justify-center group-hover:bg-forest/10 transition-colors duration-300">
                  <Icon className="text-forest group-hover:scale-110 transition-transform duration-300" size={24} strokeWidth={1.6} />
                </div>
                <h3 className="font-display font-bold text-lg mt-4 text-ink group-hover:text-forest transition-colors duration-300">{title}</h3>
                <p className="font-body text-concrete text-sm mt-2.5 leading-relaxed">{text}</p>
              </div>
            </RevealOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
}
