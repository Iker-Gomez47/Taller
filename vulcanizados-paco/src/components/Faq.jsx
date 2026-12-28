import { useState } from 'react'
import { ChevronDown } from 'lucide-react'

const faqs = [
  {
    question: '¿Qué servicios ofrece Vulcanizados Juan en La Rochapea?',
    answer:
      'Realizamos reparación y cambio de neumáticos, vulcanizado de pinchazos, alineación y paralelo, frenos, cambio de aceite y filtros, baterías y diagnosis eléctrica, y revisión Pre-ITV.',
  },
  {
    question: '¿Dónde está el taller?',
    answer:
      'Estamos en C. Errotazar, 36, 31014 Rochapea, Pamplona, Navarra.',
  },
  {
    question: '¿Cuál es el horario de apertura?',
    answer:
      'Abrimos de lunes a viernes de 8:00 a 13:00. El taller permanece cerrado sábados y domingos; el horario puede variar en festivos.',
  },
  {
    question: '¿Reparáis pinchazos y cambiáis neumáticos?',
    answer:
      'Sí. Reparamos pinchazos mediante vulcanizado y hacemos montaje y cambio de neumáticos, además de equilibrado dinámico.',
  },
  {
    question: '¿Puedo consultar el precio antes de ir?',
    answer:
      'Sí. Puedes calcular un presupuesto orientativo en la web y enviarlo por WhatsApp. El precio final se confirma en el taller.',
  },
  {
    question: '¿Cómo puedo pedir cita o consultar disponibilidad?',
    answer:
      'Llámanos al 948 21 00 99 o escríbenos por WhatsApp para pedir cita y consultar disponibilidad antes de venir.',
  },
]

const sectionHeading = 'text-3xl font-extrabold tracking-tight text-[#0F172A] sm:text-4xl'

export default function Faq() {
  const [openIndex, setOpenIndex] = useState(0)

  return (
    <section id="preguntas-frecuentes" className="scroll-mt-24 border-y border-[#E2E8F0] bg-white py-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8 max-w-2xl">
          <p className="mb-2 text-sm font-bold uppercase tracking-wider text-[#1D4ED8]">Resolvemos tus dudas</p>
          <h2 className={sectionHeading}>Preguntas frecuentes sobre el taller</h2>
        </div>

        <div className="max-w-3xl divide-y divide-[#E2E8F0] rounded-lg border border-[#E2E8F0] bg-white px-5 sm:px-6">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index
            const questionId = `faq-pregunta-${index + 1}`
            const answerId = `faq-respuesta-${index + 1}`

            return (
              <article key={faq.question}>
                <h3>
                  <button
                    id={questionId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={answerId}
                    onClick={() => setOpenIndex(isOpen ? -1 : index)}
                    className="flex min-h-16 w-full items-center justify-between gap-4 py-4 text-left text-base font-bold text-[#0F172A] transition-colors hover:text-[#1D4ED8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8] sm:text-lg"
                  >
                    {faq.question}
                    <ChevronDown
                      aria-hidden="true"
                      className={`h-5 w-5 shrink-0 text-[#B45309] transition-transform duration-300 motion-reduce:transition-none ${isOpen ? 'rotate-180' : ''}`}
                    />
                  </button>
                </h3>
                <div
                  id={answerId}
                  role="region"
                  aria-labelledby={questionId}
                  aria-hidden={!isOpen}
                  className={`grid transition-[grid-template-rows] duration-300 ease-out motion-reduce:transition-none ${isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}
                >
                  <div className="overflow-hidden">
                    <p className="pb-5 pr-8 text-sm leading-6 text-[#475569] sm:text-base">
                      {faq.answer}
                    </p>
                  </div>
                </div>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
