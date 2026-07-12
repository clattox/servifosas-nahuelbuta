"use client";

import { useEffect, useRef, useState } from "react";
import { ChevronDown } from "lucide-react";

const FAQS = [
  {
    q: "¿Cuánto demora el servicio de limpieza de fosas?",
    a: "Dependiendo del volumen y la ubicación, entre 30 minutos y 2 horas. Coordinamos el horario que más te convenga.",
  },
  {
    q: "¿Qué incluye el arriendo de baños químicos?",
    a: "Entrega, instalación, mantención periódica con limpieza incluida, y retiro al finalizar. Unidades estándar con o sin lavamanos.",
  },
  {
    q: "¿Atienden emergencias?",
    a: "Sí, contáctanos por WhatsApp o teléfono y coordinamos la atención lo antes posible.",
  },
  {
    q: "¿Dónde operan?",
    a: "Cubrimos toda la Provincia de Arauco: Cañete, Contulmo, Tirúa, Lebu y comunas aledañas. También atendemos en otras zonas del Biobío.",
  },
  {
    q: "¿Tienen permisos sanitarios?",
    a: "Sí, contamos con Resolución Sanitaria vigente del Ministerio de Salud y contrato con ESSBIO para la disposición de residuos en planta autorizada en la comuna de Lebu.",
  },
  {
    q: "¿Trabajan con empresas y constructoras?",
    a: "Sí, atendemos empresas constructoras, municipalidades, faenas forestales, industrias y proyectos agrícolas. Emitimos factura.",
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

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggle = (i: number) => {
    setOpenIndex((prev) => (prev === i ? null : i));
  };

  return (
    <section id="faq" className="relative px-5 sm:px-8 py-16 sm:py-20 bg-paper-dim overflow-hidden">
      <div className="mx-auto max-w-3xl relative">
        <RevealOnScroll>
          <span className="font-mono text-xs tracking-widest text-forest">FAQ</span>
          <h2 className="font-display font-bold text-3xl sm:text-4xl mt-3 text-ink leading-tight text-balance">
            Preguntas frecuentes
          </h2>
          <p className="font-body text-concrete mt-4 text-base sm:text-lg leading-relaxed">
            Resolvemos tus dudas antes de que nos llames.
          </p>
        </RevealOnScroll>

        <div className="mt-12 divide-y divide-concrete-light">
          {FAQS.map((faq, i) => (
            <RevealOnScroll key={i}>
              <div className="py-5 sm:py-6">
                <button
                  onClick={() => toggle(i)}
                  className="w-full flex items-center justify-between text-left gap-4 cursor-pointer"
                  aria-expanded={openIndex === i}
                >
                  <span className="font-display font-bold text-base sm:text-lg text-ink">
                    {faq.q}
                  </span>
                  <ChevronDown
                    size={20}
                    strokeWidth={1.6}
                    className={`shrink-0 text-concrete transition-transform duration-300 ${
                      openIndex === i ? "rotate-180" : ""
                    }`}
                  />
                </button>
                <div
                  className="overflow-hidden transition-all duration-300 ease-in-out"
                  style={{
                    maxHeight: openIndex === i ? "300px" : "0px",
                    opacity: openIndex === i ? 1 : 0,
                  }}
                >
                  <p className="font-body text-concrete text-base leading-relaxed pt-3 pb-1">
                    {faq.a}
                  </p>
                </div>
              </div>
            </RevealOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
}
