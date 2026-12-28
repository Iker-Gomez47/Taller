export const tallerData = {
  nombre: "Vulcanizados Juan",
  lema: "Tu taller mecánico especialista en neumáticos y mecánica rápida en la Rochapea",
  descripcion:
    "Más de 25 años al servicio del conductor en Pamplona. Somos tu taller mecánico en la Rochapea, con mecánicos especializados en neumáticos en Pamplona, reparación de pinchazos, alineación y mecánica rápida con total garantía.",
  contacto: {
    direccion: "C. Errotazar, 36, 31014 Rochapea, Pamplona, Navarra",
    zona: "Barrio de La Rochapea, Pamplona",
    telefono: "948 21 00 99",
    telefonoLlamada: "tel:+34948210099",
    whatsapp: "+34 600 12 34 56",
    whatsappNumero: "34600123456",
    whatsappEnlace:
      "https://wa.me/34600123456?text=Hola%20Vulcanizados%20Juan%2C%20quisiera%20pedir%20cita%20o%20consultar%20un%20presupuesto.",
    email: "contacto@vulcanizadospaco.es",
    googleMapsQuery: "Vulcanizados Juan, C. Errotazar, 36, 31014 Rochapea, Pamplona, Navarra",
    googleMapsUrl: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent("Vulcanizados Juan, C. Errotazar, 36, 31014 Rochapea, Pamplona, Navarra")}`
  },
  horarios: {
    lunesAViernes: "8:00 – 13:00",
    sabados: "Cerrado",
    domingos: "Cerrado",
    nota: "El horario puede variar en festivos.",
    textoResumen: "Lunes a viernes: 8:00 – 13:00 | Sábado y domingo: Cerrado"
  },
  ventajas: [
    {
      titulo: "Arraigo en La Rochapea",
      descripcion: "El taller del barrio de toda la vida: atención honesta, directa y sin intermediarios."
    },
    {
      titulo: "Vulcanizado Auténtico",
      descripcion: "Reparación térmica y vulcanizado duradero, no simples parches provisionales."
    },
    {
      titulo: "Mecánica Rápida sin esperas",
      descripcion: "Intervenciones ágiles para que dispongas de tu coche el mismo día."
    },
    {
      titulo: "Precios Transparentes",
      descripcion: "Presupuesto previo claro, sin sorpresas ni costes ocultos."
    }
  ],
  servicios: [
    {
      id: "cambio-reparacion-neumaticos",
      nombre: "Reparación y Cambio de Neumáticos",
      descripcion:
        "Vulcanizado térmico de pinchazos, montaje, equilibrado dinámico de alta precisión y venta de neumáticos nuevos de primeras marcas.",
      destacado: "Servicio estrella"
    },
    {
      id: "alineacion-direccion",
      nombre: "Alineación y Paralelo de Dirección",
      descripcion:
        "Calibración precisa del eje delantero y trasero para garantizar un desgaste homogéneo de las ruedas y máxima seguridad en carretera.",
      destacado: "Mayor seguridad"
    },
    {
      id: "frenos-discos-pastillas",
      nombre: "Frenos: Pastillas y Discos",
      descripcion:
        "Sustitución y mantenimiento de discos, pastillas y líquido de frenos con recambios homologados para una frenada firme e inmediata.",
      destacado: "Revisión preventiva"
    },
    {
      id: "cambio-aceite-filtros",
      nombre: "Cambio de Aceite y Filtros",
      descripcion:
        "Mantenimiento básico y periódico con lubricantes sintéticos según especificaciones del fabricante, sustituyendo filtro de aceite, aire y polen.",
      destacado: "Mantenimiento vital"
    },
    {
      id: "baterias-diagnosis",
      nombre: "Baterías y Diagnosis Eléctrica",
      descripcion:
        "Comprobación de salud de batería y alternador con comprobador digital, e instalación inmediata de baterías con garantía oficial.",
      destacado: "Sustitución al momento"
    },
    {
      id: "pre-itv-amortiguadores",
      nombre: "Revisión Pre-ITV y Amortiguadores",
      descripcion:
        "Chequeo de seguridad integral (suspensión, holguras, luces, neumáticos y frenos) para que pases la inspección técnica sin sorpresas.",
      destacado: "Garantía de pase"
    }
  ]
}

export default tallerData
