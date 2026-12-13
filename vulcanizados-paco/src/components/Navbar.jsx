import { useState } from 'react'
import { Phone, Calendar, Menu, X } from 'lucide-react'
import { tallerData } from '../data/taller'

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)

  const navLinks = [
    { name: 'Servicios', href: '#servicios' },
    { name: 'Por qué elegirnos', href: '#por-que-elegirnos' },
    { name: 'Ubicación', href: '#ubicacion' },
  ]

  return (
    <header className="sticky top-0 z-50 w-full border-b border-[#1A1D24] bg-[#0F1115]/95 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo Tipográfico */}
          <a href="#" className="flex items-center gap-3 group">
            <div className="w-10 h-10 rounded-lg bg-[#E11D48] flex items-center justify-center font-black text-xl text-white shadow-lg shadow-[#E11D48]/30 group-hover:scale-105 transition-transform">
              P
            </div>
            <div className="flex flex-col">
              <span className="text-xl sm:text-2xl font-black tracking-tight text-[#F8FAFC]">
                VULCANIZADOS <span className="text-[#E11D48]">PACO</span>
              </span>
              <span className="text-[11px] font-medium uppercase tracking-wider text-slate-400">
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
                className="text-sm font-medium text-slate-300 hover:text-[#E11D48] transition-colors"
              >
                {link.name}
              </a>
            ))}
          </nav>

          {/* Botón Pedir Cita Desktop */}
          <div className="hidden md:flex items-center gap-4">
            <a
              href={tallerData.contacto.telefonoLlamada}
              className="text-xs font-semibold text-slate-300 hover:text-white flex items-center gap-1.5 transition-colors"
            >
              <Phone className="w-3.5 h-3.5 text-[#E11D48]" />
              {tallerData.contacto.telefono}
            </a>

            <a
              href={tallerData.contacto.whatsappEnlace}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#E11D48] text-[#F8FAFC] font-semibold text-sm hover:bg-[#be123c] active:scale-95 transition-all shadow-md shadow-[#E11D48]/25"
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
              className="p-2 rounded-lg text-slate-300 hover:text-white hover:bg-[#1A1D24] transition-colors"
              aria-label="Abrir menú"
            >
              {isOpen ? <X className="w-6 h-6 text-[#E11D48]" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Menú Móvil */}
      {isOpen && (
        <div className="md:hidden border-t border-[#1A1D24] bg-[#0F1115] px-4 pt-4 pb-6 space-y-4">
          <nav className="flex flex-col space-y-3">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="text-base font-medium text-slate-200 hover:text-[#E11D48] px-3 py-2 rounded-md hover:bg-[#1A1D24] transition-colors"
              >
                {link.name}
              </a>
            ))}
          </nav>

          <div className="pt-2 flex flex-col gap-3">
            <a
              href={tallerData.contacto.telefonoLlamada}
              className="flex items-center justify-center gap-2 py-2.5 rounded-lg bg-[#1A1D24] text-slate-200 text-sm font-semibold border border-slate-700/50"
            >
              <Phone className="w-4 h-4 text-[#E11D48]" />
              Llamar al {tallerData.contacto.telefono}
            </a>

            <a
              href={tallerData.contacto.whatsappEnlace}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setIsOpen(false)}
              className="flex items-center justify-center gap-2 py-3 rounded-lg bg-[#E11D48] text-[#F8FAFC] text-sm font-bold shadow-lg shadow-[#E11D48]/30 hover:bg-[#be123c] transition-colors"
            >
              <Calendar className="w-4 h-4" />
              Pedir Cita
            </a>
          </div>
        </div>
      )}
    </header>
  )
}
