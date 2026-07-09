type RouteDiagramProps = {
  className?: string;
};

/**
 * Diagrama de ruta esquemático: Fosa -> Camión -> Planta de tratamiento.
 * Es el elemento visual firma del sitio: la línea punteada evoca el trazado
 * técnico real del servicio (extracción, traslado, disposición).
 * Rediseñado con estilo de plano técnico/ingenieril más detallado.
 */
export default function RouteDiagram({ className = "" }: RouteDiagramProps) {
  return (
    <svg
      viewBox="0 0 720 180"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      role="img"
      aria-label="Diagrama del proceso: extracción en fosa, traslado en camión, disposición en planta de tratamiento"
    >
      <defs>
        <marker id="arrowhead" markerWidth="8" markerHeight="6" refX="8" refY="3" orient="auto">
          <polygon points="0 0, 8 3, 0 6" fill="#D97A2B" />
        </marker>
        <linearGradient id="lineGrad" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#1B3A4B" />
          <stop offset="50%" stopColor="#D97A2B" />
          <stop offset="100%" stopColor="#3F6B4C" />
        </linearGradient>
      </defs>

      {/* Línea de ruta principal con gradiente */}
      <path
        d="M100 90 H620"
        stroke="url(#lineGrad)"
        strokeWidth="2"
        className="route-dash"
        markerEnd="url(#arrowhead)"
      />

      {/* Línea de fondo más sutil */}
      <path
        d="M100 90 H620"
        stroke="#D8D3C4"
        strokeWidth="1"
        strokeDasharray="4 12"
        opacity="0.5"
      />

      {/* Nodo 1: Fosa */}
      <g>
        <circle cx="90" cy="90" r="36" fill="#1B3A4B" className="animate-node-pulse" style={{ animationDelay: '0s' }} />
        <circle cx="90" cy="90" r="30" fill="none" stroke="#F5F2EA" strokeWidth="0.5" opacity="0.3" />
        <path
          d="M74 104 L90 74 L106 104 Z"
          stroke="#F5F2EA"
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
        {/* Líneas de terreno */}
        <line x1="62" y1="110" x2="118" y2="110" stroke="#F5F2EA" strokeWidth="0.5" opacity="0.3" />
        <line x1="66" y1="114" x2="114" y2="114" stroke="#F5F2EA" strokeWidth="0.5" opacity="0.2" />
        <text x="90" y="142" textAnchor="middle" fontSize="11" fill="#16232A" fontFamily="var(--font-mono)" fontWeight="600">
          FOSA
        </text>
        <text x="90" y="154" textAnchor="middle" fontSize="8" fill="#6B7280" fontFamily="var(--font-mono)">
          EXTRACCIÓN
        </text>
      </g>

      {/* Flecha decorativa entre nodo 1 y 2 */}
      <g opacity="0.4">
        <line x1="140" y1="90" x2="170" y2="90" stroke="#D97A2B" strokeWidth="1" />
        <polygon points="170,87 176,90 170,93" fill="#D97A2B" />
      </g>

      {/* Nodo 2: Camión */}
      <g>
        <circle cx="360" cy="90" r="36" fill="#3F6B4C" className="animate-node-pulse" style={{ animationDelay: '1s' }} />
        <circle cx="360" cy="90" r="30" fill="none" stroke="#F5F2EA" strokeWidth="0.5" opacity="0.3" />
        {/* Cabina */}
        <rect x="343" y="80" width="22" height="14" rx="2" stroke="#F5F2EA" strokeWidth="2.2" />
        {/* Estanque */}
        <rect x="365" y="84" width="12" height="10" rx="1.5" stroke="#F5F2EA" strokeWidth="2.2" />
        {/* Ruedas */}
        <circle cx="349" cy="96" r="3" fill="#F5F2EA" />
        <circle cx="370" cy="96" r="3" fill="#F5F2EA" />
        {/* Línea de movimiento */}
        <line x1="378" y1="84" x2="385" y2="84" stroke="#F5F2EA" strokeWidth="1" opacity="0.5" />
        <line x1="378" y1="88" x2="385" y2="88" stroke="#F5F2EA" strokeWidth="1" opacity="0.5" />
        <line x1="378" y1="92" x2="385" y2="92" stroke="#F5F2EA" strokeWidth="1" opacity="0.5" />
        <text x="360" y="142" textAnchor="middle" fontSize="11" fill="#16232A" fontFamily="var(--font-mono)" fontWeight="600">
          TRASLADO
        </text>
        <text x="360" y="154" textAnchor="middle" fontSize="8" fill="#6B7280" fontFamily="var(--font-mono)">
          TRANSPORTE
        </text>
      </g>

      {/* Flecha decorativa entre nodo 2 y 3 */}
      <g opacity="0.4">
        <line x1="410" y1="90" x2="440" y2="90" stroke="#D97A2B" strokeWidth="1" />
        <polygon points="440,87 446,90 440,93" fill="#D97A2B" />
      </g>

      {/* Nodo 3: Planta */}
      <g>
        <circle cx="630" cy="90" r="36" fill="#1B3A4B" className="animate-node-pulse" style={{ animationDelay: '2s' }} />
        <circle cx="630" cy="90" r="30" fill="none" stroke="#F5F2EA" strokeWidth="0.5" opacity="0.3" />
        {/* Edificio planta */}
        <rect x="614" y="76" width="10" height="22" rx="1" stroke="#F5F2EA" strokeWidth="2.2" />
        <rect x="628" y="80" width="10" height="18" rx="1" stroke="#F5F2EA" strokeWidth="2.2" />
        <rect x="642" y="76" width="10" height="22" rx="1" stroke="#F5F2EA" strokeWidth="2.2" />
        {/* Base */}
        <line x1="610" y1="100" x2="656" y2="100" stroke="#F5F2EA" strokeWidth="2.2" />
        {/* Chimenea */}
        <rect x="648" y="68" width="2" height="8" fill="#F5F2EA" opacity="0.5" />
        <text x="630" y="142" textAnchor="middle" fontSize="11" fill="#16232A" fontFamily="var(--font-mono)" fontWeight="600">
          PLANTA
        </text>
        <text x="630" y="154" textAnchor="middle" fontSize="8" fill="#6B7280" fontFamily="var(--font-mono)">
          DISPOSICIÓN
        </text>
      </g>

      {/* Etiqueta de proceso en la parte inferior */}
      <text x="360" y="172" textAnchor="middle" fontSize="7" fill="#6B7280" fontFamily="var(--font-mono)" letterSpacing="2">
        CICLO COMPLETO · RESOLUCIÓN SANITARIA VIGENTE
      </text>
    </svg>
  );
}
