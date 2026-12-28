import { useState } from 'react'
import { Phone, Calendar, Menu, X } from 'lucide-react'
import { tallerData } from '../data/taller'

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)

  const navLinks = [
    { name: 'Servicios', href: '#servicios' },
    { name: 'Confianza', href: '#por-que-elegirnos' },
    { name: 'Preguntas frecuentes', href: '#preguntas-frecuentes' },
    { name: 'Ubicación', href: '#ubicacion' },
  ]

  return (
    <header className="sticky top-0 z-50 w-full border-b border-[#E2E8F0]/80 bg-white/90 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          {/* Logo Tipográfico */}
          <a href="#" className="flex items-center gap-3 group">
            <div className="flex h-10 w-10 items-center justify-center rounded-md bg-[#1D4ED8] text-xl font-black text-white transition-transform group-hover:scale-105">
              J
            </div>
            <div className="flex flex-col">
              <span className="text-base font-black tracking-tight text-[#0F172A] sm:text-lg">
                VULCANIZADOS <span className="text-[#1D4ED8]">JUAN</span>
              </span>
              <span className="text-[10px] font-medium uppercase tracking-wider text-[#475569]">
                La Rochapea · Pamplona
              </span>
            </div>
          </a>

          {/* Navegación Desktop */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-sm font-medium text-[#475569] transition-colors hover:text-[#1D4ED8]"
              >
                {link.name}
              </a>
            ))}
          </nav>

          {/* Botón Pedir Cita Desktop */}
          <div className="hidden md:flex items-center gap-4">
            <a
              href={tallerData.contacto.telefonoLlamada}
              className="flex items-center gap-1.5 text-xs font-semibold text-[#475569] transition-colors hover:text-[#0F172A]"
            >
              <Phone className="h-3.5 w-3.5 text-[#1D4ED8]" />
              {tallerData.contacto.telefono}
            </a>

            <a
              href={tallerData.contacto.whatsappEnlace}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-md bg-[#B45309] px-4 py-2.5 text-sm font-bold text-white transition-colors hover:bg-[#92400E] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8]"
            >
              <Calendar className="w-4 h-4" />
              <span>Pedir Cita</span>
            </a>
          </div>

          {/* Botón Hamburguesa Móvil */}
          <div className="flex md:hidden">
            <button
              type="button"
              onClick={() => setIsOpen(!isOpen)}
              className="rounded-md p-2 text-[#475569] transition-colors hover:bg-[#F1F5F9] hover:text-[#0F172A]"
              aria-label={isOpen ? 'Cerrar menú de navegación' : 'Abrir menú de navegación'}
              aria-expanded={isOpen}
              aria-controls="navegacion-movil"
            >
              {isOpen ? <X className="h-6 w-6 text-[#1D4ED8]" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Menú Móvil */}
      <div
        id="navegacion-movil"
        hidden={!isOpen}
        className="space-y-4 border-t border-[#E2E8F0] bg-white px-4 pb-6 pt-4 md:hidden"
      >
        <nav className="flex flex-col space-y-3">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => setIsOpen(false)}
              className="rounded-md px-3 py-2 text-base font-medium text-[#475569] transition-colors hover:bg-[#F8FAFC] hover:text-[#1D4ED8]"
            >
              {link.name}
            </a>
          ))}
        </nav>

        <div className="pt-2 flex flex-col gap-3">
          <a
            href={tallerData.contacto.telefonoLlamada}
            className="flex items-center justify-center gap-2 rounded-md border border-[#E2E8F0] py-2.5 text-sm font-semibold text-[#0F172A]"
          >
            <Phone className="h-4 w-4 text-[#1D4ED8]" />
            Llamar al {tallerData.contacto.telefono}
          </a>

          <a
            href={tallerData.contacto.whatsappEnlace}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setIsOpen(false)}
            className="flex items-center justify-center gap-2 rounded-md bg-[#B45309] py-3 text-sm font-bold text-white transition-colors hover:bg-[#92400E] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8]"
          >
            <Calendar className="w-4 h-4" />
            Pedir Cita
          </a>
        </div>
      </div>
    </header>
  )
}
