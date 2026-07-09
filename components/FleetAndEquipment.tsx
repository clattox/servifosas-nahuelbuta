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

export default function FleetAndEquipment() {
  return (
    <section id="flota" className="px-5 sm:px-8 py-20 sm:py-28 bg-paper-dim">
      <div className="mx-auto max-w-6xl">
        <span className="font-mono text-xs tracking-widest text-forest">
          CAPACIDAD TÉCNICA
        </span>
        <h2 className="font-display font-bold text-3xl sm:text-4xl mt-3 max-w-xl text-ink leading-tight">
          Flota propia, dimensionada para cada faena
        </h2>
        <p className="font-body text-concrete mt-5 leading-relaxed max-w-xl">
          Contamos con tres camiones limpia-fosas de distinta capacidad, lo que nos permite
          responder tanto a solicitudes domiciliarias como a contratos de obra de mayor escala,
          sin subcontratar el traslado.
        </p>

        <div className="mt-12 grid sm:grid-cols-3 gap-5">
          {FLEET.map((f) => (
            <div
              key={f.model}
              className="bg-paper border border-concrete-light rounded-sm p-7"
            >
              <Gauge className="text-petrol" size={26} strokeWidth={1.6} />
              <p className="font-mono text-3xl text-petrol mt-4 tracking-tight">{f.capacity}</p>
              <p className="font-display font-bold text-sm mt-2 text-ink">{f.model}</p>
              <p className="font-body text-concrete text-sm mt-2.5 leading-relaxed">{f.use}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
