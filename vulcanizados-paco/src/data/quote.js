import { pricing } from './pricing.js'
import { tallerData } from './taller.js'

export function findService(preselectedService) {
  const search = (preselectedService || '').toLocaleLowerCase('es')
  return pricing.services.find((service) => service.aliases.some((alias) => search.includes(alias))) || pricing.services[0]
}

function roundToTen(value) {
  return Math.round(value / 10) * 10
}

function formatPrice(value) {
  return `${value.toLocaleString('es-ES')} €`
}

export function calculateQuote({ serviceId, vehicle, wheelCount, rimSize }) {
  const service = pricing.services.find((item) => item.id === serviceId) || pricing.services[0]
  const vehicleMultiplier = pricing.vehicles[vehicle]
  const quantity = service.perWheel ? wheelCount : 1
  const rimSupplement = service.perWheel ? pricing.rims[rimSize] * wheelCount : 0
  const minPrice = roundToTen((service.min * quantity + rimSupplement) * vehicleMultiplier)
  const maxPrice = roundToTen((service.max * quantity + rimSupplement) * vehicleMultiplier)

  return {
    service,
    minPrice,
    maxPrice,
    priceRange: `${formatPrice(minPrice)} - ${formatPrice(maxPrice)}`,
  }
}

export function createWhatsappQuoteUrl({ quote, vehicle, vehicleDetails, wheelCount, rimSize }) {
  const { service, priceRange } = quote
  const whatsappText = [
    'Hola, quisiera consultar este presupuesto orientativo para Vulcanizados Juan:',
    `Vehículo: ${vehicle}${vehicleDetails.trim() ? ` (${vehicleDetails.trim()})` : ''}`,
    `Servicio: ${service.title}`,
    ...(service.perWheel ? [`Cantidad: ${wheelCount} ruedas`, `Tamaño de llanta: ${rimSize}`] : []),
    `Rango estimado: ${priceRange}`,
  ].join('\n')

  return `https://wa.me/${tallerData.contacto.whatsappNumero}?text=${encodeURIComponent(whatsappText)}`
}
