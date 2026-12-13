import Navbar from './components/Navbar'
import Hero from './components/Hero'
import { tallerData } from './data/taller'
import { Wrench, MapPin, Phone, Clock, ExternalLink, MessageCircle, ShieldCheck } from 'lucide-react'

export default function App() {
  return (
    <div className="min-h-screen bg-[#0F1115] text-[#F8FAFC] font-sans selection:bg-[#E11D48] selection:text-white">
      <Navbar />
      <Hero />

      {/* Servicios */}
      <section id="servicios" className="py-20 bg-[#0F1115]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <span className="text-xs font-bold uppercase tracking-widest text-[#E11D48] bg-[#E11D48]/10 px-3 py-1.5 rounded-full">
              Nuestra Especialidad
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight mt-4 mb-4">
              Servicios de Neumáticos y Mecánica Rápida
            </h2>
            <p className="text-slate-400 text-base sm:text-lg">
              Soluciones profesionales para tu vehículo con maquinaria avanzada y la garantía de Vulcanizados Paco.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {tallerData.servicios.map((servicio) => (
              <div
                key={servicio.id}
                className="bg-[#1A1D24] border border-slate-800/80 rounded-2xl p-6 hover:border-[#E11D48]/50 transition-all flex flex-col justify-between group"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-11 h-11 rounded-xl bg-[#0F1115] border border-slate-800 flex items-center justify-center text-[#E11D48]">
                      <Wrench className="w-5 h-5" />
                    </div>
                    {servicio.destacado && (
                      <span className="text-[11px] font-semibold bg-[#E11D48]/10 text-[#E11D48] px-2.5 py-1 rounded-full border border-[#E11D48]/20">
                        {servicio.destacado}
                      </span>
                    )}
                  </div>
                  <h3 className="text-lg font-bold text-[#F8FAFC] mb-2 group-hover:text-[#E11D48] transition-colors">
                    {servicio.nombre}
                  </h3>
                  <p className="text-sm text-slate-400 leading-relaxed mb-5">
                    {servicio.descripcion}
                  </p>
                </div>
                <div className="pt-4 border-t border-slate-800/80 flex items-center justify-between">
                  <a
                    href={tallerData.contacto.whatsappEnlace}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs font-semibold text-[#E11D48] hover:text-red-400 flex items-center gap-1.5 transition-colors"
                  >
                    <span>Consultar servicio</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                  <span className="text-xs text-slate-500 font-medium">Garantía taller</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Por qué elegirnos */}
      <section id="por-que-elegirnos" className="py-20 bg-[#14171E] border-t border-b border-[#1A1D24]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <span className="text-xs font-bold uppercase tracking-widest text-[#E11D48] bg-[#E11D48]/10 px-3 py-1.5 rounded-full">
              Confianza y Experiencia
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight mt-4 mb-4">
              ¿Por qué elegir Vulcanizados Paco?
            </h2>
            <p className="text-slate-400 text-base sm:text-lg">
              Somos el taller de referencia en el barrio de La Rochapea, Pamplona, por nuestro compromiso y honestidad.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {tallerData.ventajas.map((ventaja, idx) => (
              <div
                key={ventaja.titulo}
                className="bg-[#1A1D24] border border-slate-800/80 rounded-2xl p-6 hover:border-[#E11D48]/40 transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="w-10 h-10 rounded-lg bg-[#E11D48]/10 text-[#E11D48] flex items-center justify-center font-bold mb-4 border border-[#E11D48]/20">
                    0{idx + 1}
                  </div>
                  <h3 className="text-lg font-bold text-[#F8FAFC] mb-2">{ventaja.titulo}</h3>
                  <p className="text-sm text-slate-400 leading-relaxed">{ventaja.descripcion}</p>
                </div>
                <div className="mt-6 pt-4 border-t border-slate-800/60 flex items-center gap-2 text-xs text-slate-400">
                  <ShieldCheck className="w-4 h-4 text-[#E11D48]" />
                  <span>Garantía asegurada</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      {/* Ubicación y Horarios */}
      <section id="ubicacion" className="py-20 bg-[#0F1115]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <span className="text-xs font-bold uppercase tracking-widest text-[#E11D48] bg-[#E11D48]/10 px-3 py-1.5 rounded-full">
              Visítanos en Pamplona
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight mt-4 mb-4">
              Ubicación y Horarios
            </h2>
            <p className="text-slate-400 text-base sm:text-lg">
              Estamos situados en el barrio de La Rochapea con fácil acceso y aparcamiento.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
            <div className="bg-[#1A1D24] border border-slate-800 rounded-2xl p-8 flex flex-col justify-between">
              <div className="space-y-5">
                <h3 className="text-2xl font-bold text-[#F8FAFC] flex items-center gap-3">
                  <span className="p-2 rounded-lg bg-[#0F1115] text-[#E11D48]">
                    <MapPin className="w-6 h-6" />
                  </span>
                  {tallerData.nombre}
                </h3>
                <div className="flex items-start gap-4">
                  <div className="p-2.5 rounded-xl bg-[#0F1115] text-[#E11D48] shrink-0 border border-slate-800">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-1">Dirección</h4>
                    <p className="text-sm font-semibold text-[#F8FAFC]">{tallerData.contacto.direccion}</p>
                    <a
                      href={tallerData.contacto.googleMapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs text-[#E11D48] hover:underline inline-flex items-center gap-1 mt-1 font-medium"
                    >
                      Ver en Google Maps <ExternalLink className="w-3 h-3" />
                    </a>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="p-2.5 rounded-xl bg-[#0F1115] text-[#E11D48] shrink-0 border border-slate-800">
                    <Clock className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-1">Horario</h4>
                    <p className="text-sm font-semibold text-[#F8FAFC]">Lunes a Viernes: {tallerData.horarios.lunesAViernes}</p>
                    <p className="text-sm font-semibold text-[#F8FAFC] mt-1">Sábados: {tallerData.horarios.sabados}</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="p-2.5 rounded-xl bg-[#0F1115] text-[#E11D48] shrink-0 border border-slate-800">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-1">Teléfono y WhatsApp</h4>
                    <p className="text-sm font-semibold text-[#F8FAFC]">{tallerData.contacto.telefono}</p>
                    <p className="text-xs text-slate-400 mt-0.5">WhatsApp: {tallerData.contacto.whatsapp}</p>
                  </div>
                </div>
              </div>
              <div className="mt-8 pt-6 border-t border-slate-800 flex flex-col sm:flex-row gap-3">
                <a
                  href={tallerData.contacto.telefonoLlamada}
                  className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#0F1115] hover:bg-slate-900 text-[#F8FAFC] font-semibold text-sm border border-slate-700/80 transition-all"
                >
                  <Phone className="w-4 h-4 text-[#E11D48]" />
                  <span>Llamar Ahora</span>
                </a>
                <a
                  href={tallerData.contacto.whatsappEnlace}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#E11D48] hover:bg-[#be123c] text-[#F8FAFC] font-bold text-sm shadow-lg shadow-[#E11D48]/30 transition-all"
                >
                  <MessageCircle className="w-4 h-4 fill-current" />
                  <span>Pedir Cita WhatsApp</span>
                </a>
              </div>
            </div>

            <div className="bg-[#1A1D24] border border-slate-800 rounded-2xl overflow-hidden flex flex-col items-center justify-center p-8 text-center min-h-[320px]">
              <div className="w-14 h-14 rounded-2xl bg-[#E11D48]/10 border border-[#E11D48]/30 flex items-center justify-center text-[#E11D48] mb-4">
                <MapPin className="w-7 h-7" />
              </div>
              <h4 className="text-xl font-bold text-[#F8FAFC] mb-2">{tallerData.contacto.zona}</h4>
              <p className="text-sm text-slate-400 max-w-sm mb-6">{tallerData.contacto.direccion}</p>
              <a
                href={tallerData.contacto.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#E11D48] text-[#F8FAFC] font-semibold text-sm hover:bg-[#be123c] transition-all shadow-md shadow-[#E11D48]/20"
              >
                <span>Abrir en Google Maps</span>
                <ExternalLink className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      </section>

      <footer className="bg-[#0A0C0F] border-t border-[#1A1D24] text-slate-400 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-xs text-slate-500">
          © {new Date().getFullYear()} Vulcanizados Paco. La Rochapea, Pamplona.
        </div>
      </footer>
    </div>
  )
}

