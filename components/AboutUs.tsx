import { ShieldCheck, Compass, HandHeart, Leaf } from "lucide-react";

const VALUES = [
  {
    icon: HandHeart,
    title: "Accesibilidad",
    text: "Cobertura real en zonas urbanas y rurales de la provincia, sin dejar a nadie sin respuesta.",
  },
  {
    icon: ShieldCheck,
    title: "Compromiso",
    text: "Cumplimos los plazos acordados con cada cliente, obra o municipalidad.",
  },
  {
    icon: Compass,
    title: "Responsabilidad",
    text: "Cada extracción se traslada y dispone conforme a la normativa sanitaria vigente.",
  },
  {
    icon: Leaf,
    title: "Sostenibilidad",
    text: "Gestión de residuos orientada a proteger las cuencas y suelos de Nahuelbuta.",
  },
];

export default function AboutUs() {
  return (
    <section id="nosotros" className="px-5 sm:px-8 py-20 sm:py-28 bg-petrol text-paper">
      <div className="mx-auto max-w-6xl grid lg:grid-cols-[1fr_1.1fr] gap-14">
        <div>
          <span className="font-mono text-xs tracking-widest text-forest-light">
            QUIÉNES SOMOS
          </span>
          <h2 className="font-display font-bold text-3xl sm:text-4xl mt-3 leading-tight">
            Más de 10 años de trabajo sanitario en la Provincia de Arauco
          </h2>
          <p className="font-body text-paper/80 mt-5 leading-relaxed">
            Servifosas Nahuelbuta es una empresa con base en Cañete, dedicada a la limpieza de
            fosas sépticas, la gestión de residuos y el arriendo de baños químicos. Conocemos el
            territorio: sus caminos, sus estaciones y las exigencias reales de cada faena, obra o
            evento en la zona.
          </p>

          <div className="mt-10 grid sm:grid-cols-2 gap-6 font-body">
            <div className="border-l-2 border-amber pl-4">
              <h3 className="font-display font-bold text-lg">Misión</h3>
              <p className="text-paper/75 text-sm mt-1.5 leading-relaxed">
                Entregar soluciones sanitarias eficientes y responsables que protejan la salud de
                las familias y el entorno natural de la Provincia de Arauco.
              </p>
            </div>
            <div className="border-l-2 border-forest-light pl-4">
              <h3 className="font-display font-bold text-lg">Visión</h3>
              <p className="text-paper/75 text-sm mt-1.5 leading-relaxed">
                Ser la empresa de referencia en soluciones sanitarias del Biobío, reconocida por su
                cumplimiento normativo y su cercanía con cada comunidad.
              </p>
            </div>
          </div>
        </div>

        <div className="grid sm:grid-cols-2 gap-5">
          {VALUES.map(({ icon: Icon, title, text }) => (
            <div
              key={title}
              className="rounded-sm bg-paper/5 border border-paper/15 p-6 hover:border-amber/50 transition-colors"
            >
              <Icon className="text-amber" size={26} strokeWidth={1.75} />
              <h3 className="font-display font-bold mt-4">{title}</h3>
              <p className="text-paper/70 text-sm mt-2 leading-relaxed">{text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
