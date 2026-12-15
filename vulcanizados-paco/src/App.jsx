import {
  ArrowUpRight,
  Clock3,
  MapPin,
  MessageCircle,
  Phone,
  ShieldCheck,
  Wrench,
} from 'lucide-react'
import Hero from './components/Hero'
import Navbar from './components/Navbar'
import Reveal from './components/Reveal'
import WhatsAppButton from './components/WhatsAppButton'
import { tallerData } from './data/taller'

const sectionHeading = 'text-3xl font-extrabold tracking-tight text-[#0F172A] sm:text-4xl'

export default function App() {
  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#0F172A] selection:bg-[#1D4ED8] selection:text-white">
      <Navbar />

      <Reveal>
        <Hero />
      </Reveal>

      <Reveal>
        <section id="servicios" className="scroll-mt-24 py-14">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="mb-2 text-sm font-bold uppercase tracking-wider text-[#1D4ED8]">Servicios del taller</p>
                <h2 className={sectionHeading}>Neumáticos y mecánica rápida</h2>
              </div>
              <p className="max-w-xl text-sm leading-6 text-[#475569]">
                Soluciones profesionales para tu vehículo, con atención cercana en La Rochapea.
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
                  <a
                    href={tallerData.contacto.whatsappEnlace}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1D4ED8] hover:underline"
                  >
                    Consultar servicio <ArrowUpRight className="h-4 w-4" />
                  </a>
                </article>
              ))}
            </div>
          </div>
        </section>
      </Reveal>

      <Reveal>
        <section id="por-que-elegirnos" className="scroll-mt-24 border-y border-[#E2E8F0] bg-white py-14">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mb-8 max-w-2xl">
              <p className="mb-2 text-sm font-bold uppercase tracking-wider text-[#1D4ED8]">Confianza y experiencia</p>
              <h2 className={sectionHeading}>Un taller de confianza en tu barrio</h2>
            </div>

            <div className="grid gap-4 md:grid-cols-3">
              {tallerData.ventajas.slice(0, 3).map((ventaja, index) => (
                <article key={ventaja.titulo} className="rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] p-5">
                  <span className="mb-4 flex h-10 w-10 items-center justify-center rounded-md bg-[#EFF6FF] text-sm font-bold text-[#1D4ED8]">
                    0{index + 1}
                  </span>
                  <h3 className="mb-2 text-lg font-bold">{ventaja.titulo}</h3>
                  <p className="text-sm leading-6 text-[#475569]">{ventaja.descripcion}</p>
                </article>
              ))}
            </div>

            <div className="mt-5 flex flex-col gap-4 rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] p-5 sm:flex-row sm:items-center">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-md bg-[#FFF7ED] text-[#B45309]">
                <ShieldCheck className="h-6 w-6" />
              </span>
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-[#B45309]">Experiencia local</p>
                <p className="mt-1 text-sm leading-6 text-[#0F172A]">{tallerData.descripcion}</p>
              </div>
            </div>
          </div>
        </section>
      </Reveal>

      <Reveal>
        <section id="ubicacion" className="scroll-mt-24 py-14">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mb-8">
              <p className="mb-2 text-sm font-bold uppercase tracking-wider text-[#1D4ED8]">Estamos cerca</p>
              <h2 className={sectionHeading}>Visítanos en La Rochapea</h2>
            </div>

            <div className="grid overflow-hidden rounded-lg border border-[#E2E8F0] bg-white lg:grid-cols-[0.85fr_1.15fr]">
              <div className="flex flex-col justify-between p-5 sm:p-7">
                <div>
                  <h3 className="mb-6 text-xl font-bold">{tallerData.nombre}</h3>
                  <div className="space-y-5">
                    <div className="flex gap-3">
                      <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#1D4ED8]" />
                      <div>
                        <p className="text-xs font-bold uppercase tracking-wide text-[#475569]">Dirección</p>
                        <p className="mt-1 text-sm font-medium leading-6">{tallerData.contacto.direccion}</p>
                        <a href={tallerData.contacto.googleMapsUrl} target="_blank" rel="noopener noreferrer" className="mt-1 inline-flex items-center gap-1 text-sm font-semibold text-[#1D4ED8] hover:underline">
                          Indicaciones <ArrowUpRight className="h-4 w-4" />
                        </a>
                      </div>
                    </div>
                    <div className="flex gap-3">
                      <Clock3 className="mt-0.5 h-5 w-5 shrink-0 text-[#1D4ED8]" />
                      <div>
                        <p className="text-xs font-bold uppercase tracking-wide text-[#475569]">Horario</p>
                        <p className="mt-1 text-sm leading-6">Lunes a viernes: {tallerData.horarios.lunesAViernes}</p>
                        <p className="text-sm leading-6">Sábados: {tallerData.horarios.sabados}</p>
                      </div>
                    </div>
                    <div className="flex gap-3">
                      <Phone className="mt-0.5 h-5 w-5 shrink-0 text-[#1D4ED8]" />
                      <div>
                        <p className="text-xs font-bold uppercase tracking-wide text-[#475569]">Teléfono</p>
                        <a href={tallerData.contacto.telefonoLlamada} className="mt-1 block text-sm font-semibold hover:text-[#1D4ED8]">{tallerData.contacto.telefono}</a>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                  <a href={tallerData.contacto.telefonoLlamada} className="inline-flex flex-1 items-center justify-center gap-2 rounded-md border border-[#E2E8F0] px-4 py-3 text-sm font-bold text-[#0F172A] transition-colors hover:bg-[#F8FAFC]">
                    <Phone className="h-4 w-4 text-[#1D4ED8]" /> Llamar
                  </a>
                  <a href={tallerData.contacto.whatsappEnlace} target="_blank" rel="noopener noreferrer" className="inline-flex flex-1 items-center justify-center gap-2 rounded-md bg-[#D97706] px-4 py-3 text-sm font-bold text-white transition-colors hover:bg-[#B45309]">
                    <MessageCircle className="h-4 w-4" /> Pedir cita
                  </a>
                </div>
              </div>

              <iframe
                title={`Mapa de ${tallerData.nombre} en ${tallerData.contacto.zona}`}
                src={`https://maps.google.com/maps?q=${encodeURIComponent(tallerData.contacto.direccion)}&output=embed`}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="min-h-72 w-full border-0 lg:min-h-full"
              />
            </div>
          </div>
        </section>
      </Reveal>

      <Reveal>
        <footer className="border-t border-[#E2E8F0] bg-white py-5">
          <div className="mx-auto flex max-w-7xl flex-col gap-1 px-4 text-xs text-[#475569] sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
            <span>© {new Date().getFullYear()} {tallerData.nombre}</span>
            <span>{tallerData.contacto.zona}</span>
          </div>
        </footer>
      </Reveal>
      <WhatsAppButton />
    </div>
  )
}