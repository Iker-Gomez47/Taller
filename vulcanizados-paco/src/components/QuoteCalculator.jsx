import { useState } from 'react'
import { MessageCircle } from 'lucide-react'
import { calculateQuote, createWhatsappQuoteUrl, findService } from '../data/quote'
import { pricing } from '../data/pricing'

const sectionHeading = 'text-3xl font-extrabold tracking-tight text-[#0F172A] sm:text-4xl'

export default function QuoteCalculator({ preselectedService }) {
  const [serviceSelection, setServiceSelection] = useState(() => ({
    preselectedService,
    serviceId: findService(preselectedService).id,
  }))
  const [vehicle, setVehicle] = useState('Turismo')
  const [wheelCount, setWheelCount] = useState(4)
  const [rimSize, setRimSize] = useState('15" o menos')
  const [vehicleDetails, setVehicleDetails] = useState('')

  if (serviceSelection.preselectedService !== preselectedService) {
    setServiceSelection({
      preselectedService,
      serviceId: preselectedService
        ? findService(preselectedService).id
        : serviceSelection.serviceId,
    })
  }

  const { serviceId } = serviceSelection
  const quote = calculateQuote({ serviceId, vehicle, wheelCount, rimSize })
  const { service, priceRange } = quote
  const whatsappUrl = createWhatsappQuoteUrl({
    quote,
    vehicle,
    vehicleDetails,
    wheelCount,
    rimSize,
  })

  return (
    <section id="presupuesto" className="scroll-mt-24 py-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <p className="mb-2 text-sm font-bold uppercase tracking-wider text-[#1D4ED8]">Calculadora de presupuesto</p>
          <h2 className={sectionHeading}>Calcula un precio orientativo</h2>
        </div>

        <div className="grid overflow-hidden rounded-lg border border-[#E2E8F0] bg-white lg:grid-cols-2">
          <div className="space-y-5 p-5 sm:p-7">
            <div>
              <label htmlFor="quote-vehicle" className="mb-2 block text-sm font-semibold text-[#0F172A]">Tipo de vehículo</label>
              <select id="quote-vehicle" value={vehicle} onChange={(event) => setVehicle(event.target.value)} className="w-full rounded-md border border-[#E2E8F0] bg-white px-3 py-2.5 text-sm text-[#0F172A] outline-none focus:border-[#1D4ED8] focus:ring-2 focus:ring-[#1D4ED8]/20">
                {Object.keys(pricing.vehicles).map((type) => <option key={type}>{type}</option>)}
              </select>
            </div>

            <div>
              <label htmlFor="quote-service" className="mb-2 block text-sm font-semibold text-[#0F172A]">Servicio</label>
              <select id="quote-service" value={serviceId} onChange={(event) => setServiceSelection({ preselectedService, serviceId: event.target.value })} className="w-full rounded-md border border-[#E2E8F0] bg-white px-3 py-2.5 text-sm text-[#0F172A] outline-none focus:border-[#1D4ED8] focus:ring-2 focus:ring-[#1D4ED8]/20">
                {pricing.services.map((item) => <option key={item.id} value={item.id}>{item.title}</option>)}
              </select>
            </div>

            {service.perWheel && (
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="quote-wheels" className="mb-2 block text-sm font-semibold text-[#0F172A]">Cantidad de ruedas</label>
                  <select id="quote-wheels" value={wheelCount} onChange={(event) => setWheelCount(Number(event.target.value))} className="w-full rounded-md border border-[#E2E8F0] bg-white px-3 py-2.5 text-sm text-[#0F172A] outline-none focus:border-[#1D4ED8] focus:ring-2 focus:ring-[#1D4ED8]/20">
                    {pricing.wheelCounts.map((count) => <option key={count} value={count}>{count} ruedas</option>)}
                  </select>
                </div>
                <div>
                  <label htmlFor="quote-rim" className="mb-2 block text-sm font-semibold text-[#0F172A]">Tamaño de llanta</label>
                  <select id="quote-rim" value={rimSize} onChange={(event) => setRimSize(event.target.value)} className="w-full rounded-md border border-[#E2E8F0] bg-white px-3 py-2.5 text-sm text-[#0F172A] outline-none focus:border-[#1D4ED8] focus:ring-2 focus:ring-[#1D4ED8]/20">
                    {Object.keys(pricing.rims).map((size) => <option key={size}>{size}</option>)}
                  </select>
                </div>
              </div>
            )}

            <div>
              <label htmlFor="quote-details" className="mb-2 block text-sm font-semibold text-[#0F172A]">Modelo o matrícula <span className="font-normal text-[#475569]">(opcional)</span></label>
              <input id="quote-details" type="text" value={vehicleDetails} onChange={(event) => setVehicleDetails(event.target.value)} placeholder="Ej. Seat León o 1234 ABC" className="w-full rounded-md border border-[#E2E8F0] bg-white px-3 py-2.5 text-sm text-[#0F172A] outline-none placeholder:text-[#64748B] focus:border-[#1D4ED8] focus:ring-2 focus:ring-[#1D4ED8]/20" />
            </div>
          </div>

          <aside className="flex flex-col justify-center border-t border-[#E2E8F0] bg-[#F8FAFC] p-5 sm:p-7 lg:border-l lg:border-t-0">
            <p className="text-sm font-bold uppercase tracking-wider text-[#475569]">Rango de precio orientativo</p>
            <p aria-live="polite" className="mt-3 text-3xl font-extrabold text-[#0F172A] sm:text-4xl">{priceRange}</p>
            <p className="mt-4 max-w-md text-sm leading-6 text-[#475569]">Presupuesto orientativo sin compromiso; el precio final se confirma en taller.</p>
            <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="mt-6 inline-flex min-h-12 items-center justify-center gap-2 rounded-md bg-[#B45309] px-5 py-3 text-center text-sm font-bold text-white transition-colors hover:bg-[#92400E] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8]">
              <MessageCircle className="h-5 w-5" /> Enviar presupuesto por WhatsApp
            </a>
          </aside>
        </div>
      </div>
    </section>
  )
}