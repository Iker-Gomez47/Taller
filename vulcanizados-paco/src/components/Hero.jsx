import { MessageCircle, ArrowRight, ShieldCheck, Clock, MapPin } from 'lucide-react'
import { tallerData } from '../data/taller'

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-[#0F1115] text-[#F8FAFC] py-16 sm:py-24 lg:py-28 border-b border-[#1A1D24]">
      {/* Elementos decorativos de fondo */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[350px] bg-[#E11D48]/10 blur-[130px] rounded-full pointer-events-none" />
      <div className="absolute top-0 right-0 w-80 h-80 bg-red-950/20 blur-[100px] rounded-full pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          {/* Badge superior */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#1A1D24] border border-slate-700/60 text-xs sm:text-sm font-medium text-slate-300 mb-8 shadow-inner">
            <span className="w-2 h-2 rounded-full bg-[#E11D48] animate-pulse"></span>
            <span>Taller de confianza en Pamplona · Barrio de La Rochapea</span>
          </div>

          {/* Titular Potente */}
          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-[#F8FAFC] leading-[1.15] mb-6">
            Especialistas en{' '}
            <span className="text-[#E11D48] underline decoration-[#E11D48]/30 decoration-wavy decoration-1 underline-offset-8">
              Vulcanizados
            </span>{' '}
            y Cambio de Neumáticos en La Rochapea
          </h1>

          {/* Subtítulo */}
          <p className="text-base sm:text-xl text-slate-300 max-w-2xl mx-auto mb-10 leading-relaxed font-normal">
            En <strong className="text-white font-semibold">Vulcanizados Paco</strong> ofrecemos
            reparación térmica de neumáticos, cambio y equilibrado inmediato y mecánica rápida con
            más de 25 años de experiencia. Trato cercano, profesional y precios sin sorpresas.
          </p>

          {/* Botones de acción */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-5 mb-14">
            {/* Botón Principal WhatsApp */}
            <a
              href={tallerData.contacto.whatsappEnlace}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-3 px-8 py-4 rounded-xl bg-[#E11D48] hover:bg-[#be123c] text-[#F8FAFC] font-bold text-base shadow-xl shadow-[#E11D48]/25 hover:shadow-[#E11D48]/40 hover:-translate-y-0.5 active:translate-y-0 transition-all duration-150"
            >
              <MessageCircle className="w-5 h-5 fill-current" />
              <span>Contactar por WhatsApp</span>
            </a>

            {/* Botón Secundario a Servicios */}
            <a
              href="#servicios"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl bg-[#1A1D24] hover:bg-[#232731] text-[#F8FAFC] font-semibold text-base border border-slate-700/60 hover:border-slate-500/80 transition-all duration-150"
            >
              <span>Ver Servicios</span>
              <ArrowRight className="w-4 h-4 text-[#E11D48]" />
            </a>
          </div>

          {/* Tarjetas rápidas de información clave (#1A1D24) */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-left pt-6 border-t border-[#1A1D24]/80">
            <div className="p-4 rounded-xl bg-[#1A1D24] border border-slate-800/80 hover:border-slate-700 transition-colors">
              <div className="flex items-center gap-3 mb-2">
                <div className="p-2 rounded-lg bg-[#0F1115] text-[#E11D48]">
                  <MapPin className="w-4 h-4" />
                </div>
                <h3 className="font-semibold text-sm text-[#F8FAFC]">Ubicación Directa</h3>
              </div>
              <p className="text-xs text-slate-400">
                {tallerData.contacto.direccionCorta || 'C/ Marcelo Celayeta, 45'} (La Rochapea)
              </p>
            </div>

            <div className="p-4 rounded-xl bg-[#1A1D24] border border-slate-800/80 hover:border-slate-700 transition-colors">
              <div className="flex items-center gap-3 mb-2">
                <div className="p-2 rounded-lg bg-[#0F1115] text-[#E11D48]">
                  <Clock className="w-4 h-4" />
                </div>
                <h3 className="font-semibold text-sm text-[#F8FAFC]">Horario Amplio</h3>
              </div>
              <p className="text-xs text-slate-400">
                Lunes a Viernes y Sábados mañana ({tallerData.horarios.sabados})
              </p>
            </div>

            <div className="p-4 rounded-xl bg-[#1A1D24] border border-slate-800/80 hover:border-slate-700 transition-colors">
              <div className="flex items-center gap-3 mb-2">
                <div className="p-2 rounded-lg bg-[#0F1115] text-[#E11D48]">
                  <ShieldCheck className="w-4 h-4" />
                </div>
                <h3 className="font-semibold text-sm text-[#F8FAFC]">Sin esperas</h3>
              </div>
              <p className="text-xs text-slate-400">
                Atención rápida para pinchazos urgentes y cambio de ruedas
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
