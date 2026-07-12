"use client";

const CLIENTS = [
  "Municipalidad de Cañete",
  "Municipalidad de Traiguén",
  "Municipalidad de Tirúa",
  "ECOPSA",
  "PyL Constructora",
  "Constructora Don Pedro",
  "MINM Ingeniería",
  "SOSER",
  "Enerco",
  "Bitumix",
  "Gevial",
  "GyO Empresas",
  "Propano",
];

export default function ClientsCarousel() {
  return (
    <section className="relative py-16 sm:py-20 px-5 sm:px-8 bg-paper border-y border-concrete-light overflow-hidden">
      <div className="mx-auto max-w-6xl">
        <p className="font-mono text-xs tracking-widest text-forest text-center mb-10">
          EMPRESAS Y MUNICIPIOS QUE CONFÍAN EN NOSOTROS
        </p>

        <div className="relative w-full overflow-hidden" style={{ maskImage: "linear-gradient(to right, transparent 0%, black 5%, black 95%, transparent 100%)", WebkitMaskImage: "linear-gradient(to right, transparent 0%, black 5%, black 95%, transparent 100%)" }}>
          <div className="flex gap-12 sm:gap-16 items-center whitespace-nowrap carousel-track">
            {/* Dos copias para efecto infinito */}
            {[...CLIENTS, ...CLIENTS].map((name, i) => (
              <span
                key={`${name}-${i}`}
                className="font-display font-bold text-sm sm:text-base text-ink/70 shrink-0"
              >
                {name}
                <span className="inline-block mx-12 sm:mx-16 text-amber/50">·</span>
              </span>
            ))}
          </div>
        </div>
      </div>

      <style jsx>{`
        .carousel-track {
          animation: scroll 30s linear infinite;
          width: fit-content;
        }

        @keyframes scroll {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-50%);
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .carousel-track {
            animation: none;
          }
        }
      `}</style>
    </section>
  );
}
