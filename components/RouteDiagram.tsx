type RouteDiagramProps = {
  className?: string;
};

/**
 * Diagrama de ruta esquemático: Fosa -> Camión -> Planta de tratamiento.
 * Es el elemento visual firma del sitio: la línea punteada evoca el trazado
 * técnico real del servicio (extracción, traslado, disposición).
 */
export default function RouteDiagram({ className = "" }: RouteDiagramProps) {
  return (
    <svg
      viewBox="0 0 720 160"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      role="img"
      aria-label="Diagrama del proceso: extracción en fosa, traslado en camión, disposición en planta de tratamiento"
    >
      {/* línea de ruta */}
      <path
        d="M100 80 H620"
        stroke="#D97A2B"
        strokeWidth="2"
        className="route-dash"
      />

      {/* Nodo 1: Fosa */}
      <g>
        <circle cx="90" cy="80" r="34" fill="#1B3A4B" />
        <path
          d="M76 92 L90 66 L104 92 Z"
          stroke="#F5F2EA"
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
        <text x="90" y="128" textAnchor="middle" fontSize="11" fill="#16232A" fontFamily="var(--font-mono)">
          FOSA
        </text>
      </g>

      {/* Nodo 2: Camión */}
      <g>
        <circle cx="360" cy="80" r="34" fill="#3F6B4C" />
        <rect x="345" y="72" width="20" height="12" rx="1.5" stroke="#F5F2EA" strokeWidth="2.2" />
        <rect x="365" y="76" width="10" height="8" rx="1" stroke="#F5F2EA" strokeWidth="2.2" />
        <circle cx="351" cy="86" r="2.4" fill="#F5F2EA" />
        <circle cx="368" cy="86" r="2.4" fill="#F5F2EA" />
        <text x="360" y="128" textAnchor="middle" fontSize="11" fill="#16232A" fontFamily="var(--font-mono)">
          TRASLADO
        </text>
      </g>

      {/* Nodo 3: Planta */}
      <g>
        <circle cx="630" cy="80" r="34" fill="#1B3A4B" />
        <rect x="616" y="68" width="9" height="20" stroke="#F5F2EA" strokeWidth="2.2" />
        <rect x="629" y="72" width="9" height="16" stroke="#F5F2EA" strokeWidth="2.2" />
        <line x1="612" y1="92" x2="645" y2="92" stroke="#F5F2EA" strokeWidth="2.2" />
        <text x="630" y="128" textAnchor="middle" fontSize="11" fill="#16232A" fontFamily="var(--font-mono)">
          PLANTA
        </text>
      </g>
    </svg>
  );
}
