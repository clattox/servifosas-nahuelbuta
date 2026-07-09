const CLIENTS = [
  "Municipalidad de Cañete",
  "Municipalidad de Traiguén",
  "Municipalidad de Tirúa",
  "Empresas constructoras de la zona",
];

export default function TrustBadge() {
  return (
    <section id="confianza" className="px-5 sm:px-8 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl grid lg:grid-cols-[auto_1fr] gap-14 items-center">
        {/* Sello: evoca un timbre oficial de resolución sanitaria */}
        <div className="flex justify-center lg:justify-start shrink-0">
          <div className="stamp-rotate w-44 h-44 sm:w-52 sm:h-52 rounded-full border-2 border-dashed border-petrol flex flex-col items-center justify-center text-center px-4">
            <span className="font-mono text-[10px] tracking-widest text-petrol">
              RESOLUCIÓN SANITARIA
            </span>
            <span className="font-display font-extrabold text-petrol text-sm mt-2 leading-tight">
              MINISTERIO
              <br />
              DE SALUD
            </span>
            <span className="font-mono text-[10px] tracking-widest text-forest mt-2">
              VIGENTE
            </span>
          </div>
        </div>

        <div>
          <span className="font-mono text-xs tracking-widest text-forest">
            RESPALDO FORMAL
          </span>
          <h2 className="font-display font-bold text-3xl sm:text-4xl mt-3 text-ink max-w-xl leading-tight">
            Operamos con permisos formales y contrato vigente con ESSBIO
          </h2>
          <p className="font-body text-concrete mt-5 max-w-xl leading-relaxed">
            Contamos con Resolución Sanitaria emitida por el Ministerio de Salud y contrato
            vigente con ESSBIO para la disposición de residuos en planta de tratamiento
            autorizada. Trabajamos de forma directa con:
          </p>

          <ul className="mt-6 grid sm:grid-cols-2 gap-3 font-body text-sm">
            {CLIENTS.map((c) => (
              <li
                key={c}
                className="flex items-center gap-2.5 border border-concrete-light rounded-sm px-4 py-3 text-ink/85"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-amber shrink-0" />
                {c}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
