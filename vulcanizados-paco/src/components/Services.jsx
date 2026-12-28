import { ArrowUpRight, Wrench } from 'lucide-react'
import { tallerData } from '../data/taller'

const sectionHeading = 'text-3xl font-extrabold tracking-tight text-[#0F172A] sm:text-4xl'

export default function Services({ onSelectService }) {
  return (
    <section id="servicios" className="scroll-mt-24 py-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="mb-2 text-sm font-bold uppercase tracking-wider text-[#1D4ED8]">Servicios del taller</p>
            <h2 className={sectionHeading}>Neumáticos en Pamplona y mecánica rápida</h2>
          </div>
          <p className="max-w-xl text-sm leading-6 text-[#475569]">
            Soluciones profesionales para tu vehículo en nuestro taller mecánico de la Rochapea.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {tallerData.servicios.map((servicio) => (
            <article key={servicio.id} className="flex min-h-56 flex-col rounded-lg border border-[#E2E8F0] bg-white p-5 transition-shadow hover:shadow-md">
              <div className="mb-4 flex items-start justify-between gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-md bg-[#EFF6FF] text-[#1D4ED8]">
                  <Wrench className="h-5 w-5" />
                </span>
                {servicio.destacado && (
                  <span className="rounded-full bg-[#FFF7ED] px-2.5 py-1 text-xs font-semibold text-[#B45309]">
                    {servicio.destacado}
                  </span>
                )}
              </div>
              <h3 className="mb-2 text-lg font-bold text-[#0F172A]">{servicio.nombre}</h3>
              <p className="mb-5 flex-1 text-sm leading-6 text-[#475569]">{servicio.descripcion}</p>
              <button
                type="button"
                onClick={() => onSelectService(servicio.nombre)}
                className="inline-flex items-center gap-1.5 self-start text-sm font-semibold text-[#1D4ED8] hover:underline"
              >
                Calcular presupuesto <ArrowUpRight className="h-4 w-4" />
              </button>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}