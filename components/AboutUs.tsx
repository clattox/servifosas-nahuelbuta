"use client";

import { useEffect, useRef } from "react";
import { ShieldCheck, Compass, HandHeart, Leaf } from "lucide-react";

const VALUES = [
  {
    icon: HandHeart,
    title: "Accesibilidad",
    text: "Cobertura real en zonas urbanas y rurales de la provincia, sin dejar a nadie sin respuesta.",
    color: "border-amber",
    iconColor: "text-amber",
    iconBg: "bg-amber/10",
  },
  {
    icon: ShieldCheck,
    title: "Compromiso",
    text: "Cumplimos los plazos acordados con cada cliente, obra o municipalidad.",
    color: "border-petrol-light",
    iconColor: "text-petrol-light",
    iconBg: "bg-petrol-light/10",
  },
  {
    icon: Compass,
    title: "Responsabilidad",
    text: "Cada extracción se traslada y dispone conforme a la normativa sanitaria vigente.",
    color: "border-forest-light",
    iconColor: "text-forest-light",
    iconBg: "bg-forest-light/10",
  },
  {
    icon: Leaf,
    title: "Sostenibilidad",
    text: "Gestión de residuos orientada a proteger las cuencas y suelos de Nahuelbuta.",
    color: "border-amber",
    iconColor: "text-amber",
    iconBg: "bg-amber/10",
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

export default function AboutUs() {
  return (
    <section id="nosotros" className="relative px-5 sm:px-8 py-16 sm:py-20 bg-petrol text-paper overflow-hidden">
      {/* Elemento decorativo de fondo - círculos concéntricos tipo plano */}
      <div className="absolute -bottom-32 -right-32 w-96 h-96 opacity-[0.03] pointer-events-none">
        <svg viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg">
          <circle cx="100" cy="100" r="90" stroke="#F5F2EA" strokeWidth="0.5" />
          <circle cx="100" cy="100" r="70" stroke="#F5F2EA" strokeWidth="0.5" />
          <circle cx="100" cy="100" r="50" stroke="#F5F2EA" strokeWidth="0.5" />
          <line x1="10" y1="100" x2="190" y2="100" stroke="#F5F2EA" strokeWidth="0.3" />
          <line x1="100" y1="10" x2="100" y2="190" stroke="#F5F2EA" strokeWidth="0.3" />
        </svg>
      </div>

      <div className="mx-auto max-w-6xl relative">
        <div className="grid lg:grid-cols-[1fr_1.1fr] gap-16">
          <RevealOnScroll>
            <span className="font-mono text-xs tracking-widest text-forest-light">
              QUIÉNES SOMOS
            </span>
            <h2 className="font-display font-bold text-3xl sm:text-4xl mt-3 leading-tight text-balance">
              Más de 10 años de trabajo sanitario en la Provincia de Arauco
            </h2>
            <p className="font-body text-paper/80 mt-5 leading-relaxed">
              Servifosas Nahuelbuta es una empresa con base en Cañete, dedicada a la limpieza de
              fosas sépticas, la gestión de residuos y el arriendo de baños químicos. Conocemos el
              territorio: sus caminos, sus estaciones y las exigencias reales de cada faena, obra o
              evento en la zona.
            </p>

            <div className="mt-10 grid sm:grid-cols-2 gap-6 font-body">
              <div className="border-l-2 border-amber pl-4 hover:pl-5 transition-all duration-300">
                <h3 className="font-display font-bold text-lg">Misión</h3>
                <p className="text-paper/75 text-sm mt-1.5 leading-relaxed">
                  Entregar soluciones sanitarias eficientes y responsables, mediante un servicio de
                  calidad y prácticas sostenibles.
                </p>
              </div>
              <div className="border-l-2 border-forest-light pl-4 hover:pl-5 transition-all duration-300">
                <h3 className="font-display font-bold text-lg">Visión</h3>
                <p className="text-paper/75 text-sm mt-1.5 leading-relaxed">
                  Ser reconocidos a nivel nacional como una empresa líder en soluciones sanitarias,
                  destacando por un servicio cercano, responsable y de calidad.
                </p>
              </div>
            </div>
          </RevealOnScroll>

          <div className="grid sm:grid-cols-2 gap-5">
            {VALUES.map(({ icon: Icon, title, text, color, iconColor, iconBg }, i) => (
              <RevealOnScroll key={title}>
                <div
                  className={`group rounded-sm bg-paper/5 border border-paper/15 p-6 hover:bg-paper/10 hover:shadow-lg hover:shadow-black/10 transition-all duration-500 h-full flex flex-col ${color}`}
                  style={{ transitionDelay: `${i * 100}ms` }}
                >
                  <div className={`w-12 h-12 ${iconBg} rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}>
                    <Icon className={iconColor} size={24} strokeWidth={1.6} />
                  </div>
                  <h3 className="font-display font-bold mt-4">{title}</h3>
                  <p className="text-paper/70 text-sm mt-2 leading-relaxed flex-1">{text}</p>
                </div>
              </RevealOnScroll>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
