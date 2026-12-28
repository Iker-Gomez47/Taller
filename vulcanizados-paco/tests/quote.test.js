import test from 'node:test'
import assert from 'node:assert/strict'
import { pricing } from '../src/data/pricing.js'
import {
  calculateQuote,
  createWhatsappQuoteUrl,
  findService,
} from '../src/data/quote.js'

test('finds a service by alias and falls back to the first service', () => {
  assert.equal(findService('neumáticos').id, 'neumaticos')
  assert.equal(findService('servicio desconocido').id, pricing.services[0].id)
})

test('calculates the existing per-wheel price range and vehicle supplement', () => {
  const quote = calculateQuote({
    serviceId: 'neumaticos',
    vehicle: 'Turismo',
    wheelCount: 4,
    rimSize: '16" - 17"',
  })
  assert.deepEqual([quote.minPrice, quote.maxPrice], [300, 540])
  assert.match(quote.priceRange, /300\s€ - 540\s€/)

  const suvQuote = calculateQuote({
    serviceId: 'neumaticos',
    vehicle: 'SUV / 4x4',
    wheelCount: 4,
    rimSize: '16" - 17"',
  })
  assert.deepEqual([suvQuote.minPrice, suvQuote.maxPrice], [350, 620])
})

test('builds a WhatsApp URL with encoded quote details', () => {
  const quote = calculateQuote({
    serviceId: 'pinchazo',
    vehicle: 'Turismo',
    wheelCount: 4,
    rimSize: '15" o menos',
  })
  const url = new URL(createWhatsappQuoteUrl({
    quote,
    vehicle: 'Turismo',
    vehicleDetails: 'Seat León',
    wheelCount: 4,
    rimSize: '15" o menos',
  }))

  assert.equal(url.origin, 'https://wa.me')
  assert.equal(url.pathname, '/34600123456')
  assert.match(url.searchParams.get('text'), /Seat León/)
  assert.match(url.searchParams.get('text'), /30\s€ - 40\s€/)
})
