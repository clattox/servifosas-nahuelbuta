"use client";

import { useEffect, useRef } from "react";
import { MessageCircle, CalendarCheck, Truck, CheckCircle } from "lucide-react";

const STEPS = [
  {
    number: "01",
    icon: MessageCircle,
    color: "petrol",
    title: "Nos contactas",
    text: "Por WhatsApp, teléfono o correo. Cuéntanos qué necesitas.",
  },
  {
    number: "02",
    icon: CalendarCheck,
    color: "forest",
    title: "Coordinamos",
    text: "Agendamos día y hora según tu disponibilidad.",
  },
  {
    number: "03",
    icon: Truck,
    color: "amber",
    title: "Llegamos",
    text: "Nuestro equipo llega con el camión adecuado para el trabajo.",
  },
  {
    number: "04",
    icon: CheckCircle,
    color: "forest",
    title: "Resolvemos",
    text: "Trabajo completado con disposición en planta autorizada ESSBIO.",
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

const colorMap: Record<string, string> = {
  petrol: "bg-petrol/10 text-petrol",
  forest: "bg-forest/10 text-forest",
  amber: "bg-amber/10 text-amber",
};

export default function HowWeWork() {
  return (
    <section id="proceso" className="relative px-5 sm:px-8 py-16 sm:py-20 bg-white overflow-hidden">
      <div className="mx-auto max-w-6xl relative">
        <RevealOnScroll>
          <span className="font-mono text-xs tracking-widest text-forest">PROCESO</span>
          <h2 className="font-display font-bold text-3xl sm:text-4xl mt-3 text-ink leading-tight text-balance">
            Cómo trabajamos
          </h2>
          <p className="font-body text-concrete mt-4 text-base sm:text-lg max-w-xl leading-relaxed">
            Un proceso simple, rápido y sin complicaciones.
          </p>
        </RevealOnScroll>

        {/* Pasos */}
        <div className="mt-14 sm:mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-6 lg:gap-8 relative">
          {/* Línea conectora horizontal (solo desktop) */}
          <div className="hidden lg:block absolute top-14 left-[12.5%] right-[12.5%] h-px bg-concrete-light/60">
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-concrete-light to-transparent" />
          </div>

          {STEPS.map((step, i) => (
            <RevealOnScroll key={step.number}>
              <div
                className="relative flex flex-col items-center text-center"
                style={{ transitionDelay: `${i * 100}ms` }}
              >
                {/* Número */}
                <span className="font-mono text-xs text-concrete mb-3">{step.number}</span>

                {/* Icono circular */}
                <div className={`w-14 h-14 rounded-full ${colorMap[step.color]} flex items-center justify-center`}>
                  <step.icon size={26} strokeWidth={1.6} />
                </div>

                <h3 className="font-display font-bold text-lg text-ink mt-4">{step.title}</h3>
                <p className="font-body text-concrete text-sm mt-2 leading-relaxed max-w-[220px]">
                  {step.text}
                </p>
              </div>
            </RevealOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
}
