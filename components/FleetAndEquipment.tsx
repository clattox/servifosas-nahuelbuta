import { Gauge } from "lucide-react";

const FLEET = [
  {
    capacity: "3 m³",
    use: "Ideal para parcelas, viviendas y arriendos puntuales de baños químicos.",
  },
  {
    capacity: "5 m³",
    use: "Diseñado para obras, faenas y contratos de mayor volumen.",
  },
];

export default function FleetAndEquipment() {
  return (
    <section id="flota" className="px-5 sm:px-8 py-20 sm:py-28 bg-paper-dim">
      <div className="mx-auto max-w-6xl grid lg:grid-cols-[1fr_1fr] gap-14 items-center">
        <div>
          <span className="font-mono text-xs tracking-widest text-forest">
            CAPACIDAD TÉCNICA
          </span>
          <h2 className="font-display font-bold text-3xl sm:text-4xl mt-3 text-ink leading-tight">
            Flota propia, dimensionada para cada faena
          </h2>
          <p className="font-body text-concrete mt-5 leading-relaxed max-w-md">
            Contamos con camiones limpia-fosas de distinta capacidad, lo que nos permite responder
            tanto a solicitudes domiciliarias como a contratos de obra de mayor escala, sin
            subcontratar el traslado.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 gap-5">
          {FLEET.map((f) => (
            <div
              key={f.capacity}
              className="bg-paper border border-concrete-light rounded-sm p-7"
            >
              <Gauge className="text-petrol" size={26} strokeWidth={1.6} />
              <p className="font-mono text-3xl text-petrol mt-4 tracking-tight">{f.capacity}</p>
              <p className="font-body text-concrete text-sm mt-3 leading-relaxed">{f.use}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
