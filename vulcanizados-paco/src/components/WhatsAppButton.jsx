import { MessageCircle } from 'lucide-react'
import { tallerData } from '../data/taller'

export default function WhatsAppButton() {
  return (
    <a
      href={tallerData.contacto.whatsappEnlace}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Contactar con Vulcanizados Juan por WhatsApp"
      title="WhatsApp"
      className="fixed bottom-5 right-5 z-40 inline-flex h-14 w-14 items-center justify-center rounded-full bg-[#B45309] text-white shadow-lg transition-colors hover:bg-[#92400E] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8]"
    >
      <MessageCircle className="h-6 w-6" />
    </a>
  )
}