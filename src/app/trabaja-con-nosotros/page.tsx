import { Briefcase, CheckCircle2, HeartHandshake, ShieldCheck, Users } from "lucide-react";
import { FormularioPostulacion } from "./formulario-postulacion";
import { EMAIL_CONTACTO } from "@/lib/links";

export const metadata = {
  title: "Trabaja con nosotros",
  description:
    "Postúlate para hacer parte del equipo de Club Service en la operación de Club Houses y conjuntos residenciales.",
  alternates: { canonical: "/trabaja-con-nosotros" },
};

const areas = [
  "Recepción y control de acceso",
  "Piscina",
  "Gimnasio",
  "Aseo y zonas comunes",
  "Todería y apoyo operativo",
  "Actividades recreativas",
  "Mantenimiento menor",
  "Soporte administrativo",
];

export default function TrabajaConNosotros() {
  return (
    <>
      <section className="bg-gradient-to-b from-gris-50 to-white">
        <div className="mx-auto max-w-[1200px] px-5 py-14 md:px-6 lg:py-20">
          <span className="text-xs font-semibold uppercase tracking-[0.12em] text-esmeralda-600">
            Trabaja con nosotros
          </span>
          <h1 className="mt-2 max-w-3xl text-4xl font-semibold tracking-tight text-navy sm:text-5xl">
            Haz parte del equipo que cuida cada club
          </h1>
          <p className="mt-4 max-w-2xl text-lg leading-8 text-gris-600">
            Buscamos personas responsables, serviciales y comprometidas con el
            buen manejo de los espacios comunes. Déjanos tu hoja de vida y te
            contactamos cuando haya una vacante que encaje con tu perfil.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-[1200px] px-5 pb-16 md:px-6">
        <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
          <FormularioPostulacion />

          <div className="space-y-6">
            <article className="rounded-panel border border-gris-300 bg-white p-6 shadow-suave">
              <div className="flex h-11 w-11 items-center justify-center rounded-card bg-esmeralda-100">
                <Briefcase className="h-5 w-5 text-esmeralda-600" />
              </div>
              <h2 className="mt-4 text-xl font-semibold text-navy">
                Áreas en las que operamos
              </h2>
              <ul className="mt-4 space-y-3 text-sm text-gris-600">
                {areas.map((area) => (
                  <li key={area} className="flex items-start gap-3">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-esmeralda-600" />
                    <span>{area}</span>
                  </li>
                ))}
              </ul>
            </article>

            <article className="rounded-panel border border-gris-300 bg-white p-6 shadow-suave">
              <div className="flex h-11 w-11 items-center justify-center rounded-card bg-navy/5">
                <Users className="h-5 w-5 text-navy" />
              </div>
              <h2 className="mt-4 text-xl font-semibold text-navy">
                Cómo es trabajar con nosotros
              </h2>
              <p className="mt-2 text-sm leading-6 text-gris-600">
                Trabajamos con equipo en sitio, rutinas claras y acompañamiento
                permanente. Valoramos el servicio, la responsabilidad y el trabajo
                en equipo.
              </p>
              <div className="mt-4 flex items-start gap-2 text-xs font-medium text-gris-600">
                <HeartHandshake className="mt-0.5 h-4 w-4 shrink-0 text-esmeralda-600" />
                <span>
                  Tu postulación se revisa con confidencialidad y se conserva para
                  futuras oportunidades.
                </span>
              </div>
            </article>

            <article className="rounded-panel bg-gradient-to-br from-navy to-navy-950 p-6 text-white">
              <ShieldCheck className="h-6 w-6 text-sky" />
              <h2 className="mt-3 text-xl font-semibold text-white">
                Tus datos están protegidos
              </h2>
              <p className="mt-2 text-sm leading-6 text-white/80">
                Usamos tu información únicamente para el proceso de selección, de
                acuerdo con nuestra política de tratamiento de datos personales.
              </p>
              <p className="mt-4 text-xs text-white/70">
                Consultas sobre tu postulación: {EMAIL_CONTACTO}
              </p>
            </article>
          </div>
        </div>
      </section>
    </>
  );
}
