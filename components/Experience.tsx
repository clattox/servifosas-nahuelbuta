import { Landmark, Wrench, Repeat } from "lucide-react";

const ITEMS = [
  {
    icon: Landmark,
    title: "Licitaciones públicas",
    text: "Retiro de aguas servidas en establecimientos educacionales, postas rurales y dependencias públicas de distintas comunas de la provincia.",
  },
  {
    icon: Wrench,
    title: "Arriendo y mantención",
    text: "Servicio de arriendo y mantención de baños químicos para empresas y particulares.",
  },
  {
    icon: Repeat,
    title: "Extracción periódica",
    text: "Acuerdos con empresas privadas y clientes domiciliarios para la extracción periódica de residuos y gestión sanitaria.",
  },
];

export default function Experience() {
  return (
    <section id="experiencia" className="px-5 sm:px-8 py-20 sm:py-28 bg-paper-dim">
      <div className="mx-auto max-w-6xl">
        <span className="font-mono text-xs tracking-widest text-forest">TRAYECTORIA</span>
        <h2 className="font-display font-bold text-3xl sm:text-4xl mt-3 max-w-xl text-ink leading-tight">
          Experiencia en el sector público y privado
        </h2>

        <div className="mt-12 grid md:grid-cols-3 gap-6">
          {ITEMS.map(({ icon: Icon, title, text }) => (
            <div key={title} className="bg-paper border border-concrete-light rounded-sm p-7">
              <Icon className="text-forest" size={26} strokeWidth={1.6} />
              <h3 className="font-display font-bold text-lg mt-4 text-ink">{title}</h3>
              <p className="font-body text-concrete text-sm mt-2.5 leading-relaxed">{text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
