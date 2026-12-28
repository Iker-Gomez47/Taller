import { ArrowDown, MessageCircle } from 'lucide-react'
import { tallerData } from '../data/taller'

export default function Hero() {
  const heroFallback = 'https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?auto=format&fit=crop&w=2200&q=85'

  return (
    <section className="relative flex min-h-[75vh] scroll-mt-16 items-center overflow-hidden bg-[#0F172A] text-white">
      <img
        aria-hidden="true"
        alt=""
        src="/images/hero.jpg"
        width="1024"
        height="498"
        fetchPriority="high"
        onError={(event) => {
          event.currentTarget.onerror = null
          event.currentTarget.src = heroFallback
        }}
        className="absolute inset-0 h-full w-full object-cover object-center"
      />
      <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-r from-[#0F172A]/90 via-[#0F172A]/80 to-[#0F172A]/60" />

      <div className="relative mx-auto w-full max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <p className="mb-4 text-sm font-bold uppercase tracking-wider text-amber-300">
            Taller de neumáticos · La Rochapea, Pamplona
          </p>
          <h1 className="max-w-3xl text-4xl font-black leading-tight text-white sm:text-5xl lg:text-6xl">
            Taller mecánico en la Rochapea
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-7 text-slate-100 sm:text-lg">
            {tallerData.nombre}: neumáticos y mecánica rápida en Pamplona, con vulcanizado, cambio de ruedas y atención cercana en tu barrio.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a
              href={tallerData.contacto.whatsappEnlace}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-md bg-[#B45309] px-5 py-3.5 text-sm font-bold text-white transition-colors hover:bg-[#92400E] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              <MessageCircle className="h-5 w-5" /> Pedir cita por WhatsApp
            </a>
            <a
              href="#servicios"
              className="inline-flex items-center justify-center gap-2 rounded-md border border-white/50 bg-white/10 px-5 py-3.5 text-sm font-bold text-white transition-colors hover:bg-white/20"
            >
              Ver servicios <ArrowDown className="h-4 w-4" />
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}