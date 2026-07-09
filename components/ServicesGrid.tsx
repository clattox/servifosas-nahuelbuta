import { Truck, Recycle, DoorOpen } from "lucide-react";

const SERVICES = [
  {
    code: "RUTA-FOSA",
    icon: Truck,
    title: "Limpieza de fosas",
    text: "Extracción y traslado seguro de residuos hasta planta de tratamiento autorizada.",
    accent: "border-petrol",
  },
  {
    code: "RUTA-RES",
    icon: Recycle,
    title: "Gestión de residuos",
    text: "Extracción de residuos desde baños químicos portátiles, con disposición conforme a norma.",
    accent: "border-forest",
  },
  {
    code: "RUTA-ARR",
    icon: DoorOpen,
    title: "Arriendo de baños químicos",
    text: "Unidades estándar para obras, parcelas, eventos y faenas, con mantención incluida.",
    accent: "border-amber",
  },
];

export default function ServicesGrid() {
  return (
    <section id="servicios" className="px-5 sm:px-8 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl">
        <span className="font-mono text-xs tracking-widest text-forest">NUESTROS SERVICIOS</span>
        <h2 className="font-display font-bold text-3xl sm:text-4xl mt-3 max-w-2xl text-ink">
          Tres pilares que cubren todo el ciclo sanitario
        </h2>

        <div className="mt-14 grid md:grid-cols-3 gap-6">
          {SERVICES.map(({ code, icon: Icon, title, text, accent }) => (
            <div
              key={code}
              className={`bg-white/60 border ${accent} border-t-4 rounded-sm p-7 flex flex-col`}
            >
              <span className="font-mono text-[11px] tracking-widest text-concrete">{code}</span>
              <Icon className="text-petrol mt-4" size={30} strokeWidth={1.6} />
              <h3 className="font-display font-bold text-xl mt-4 text-ink">{title}</h3>
              <p className="font-body text-concrete text-sm mt-2.5 leading-relaxed">{text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
