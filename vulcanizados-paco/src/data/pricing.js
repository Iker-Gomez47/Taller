export const pricing = {
  services: [
    { id: 'pinchazo', title: 'Reparación de pinchazo', min: 25, max: 40, aliases: ['pinchazo', 'vulcanizado'] },
    { id: 'neumaticos', title: 'Cambio de neumáticos', min: 65, max: 125, perWheel: true, aliases: ['neumático', 'neumatico', 'rueda'] },
    { id: 'alineacion', title: 'Alineación / paralelo', min: 40, max: 65, aliases: ['alineación', 'alineacion', 'paralelo', 'dirección', 'direccion'] },
    { id: 'equilibrado', title: 'Equilibrado', min: 20, max: 36, aliases: ['equilibrado'] },
    { id: 'pastillas', title: 'Pastillas de freno', min: 95, max: 180, aliases: ['freno', 'pastillas'] },
    { id: 'aceite', title: 'Cambio de aceite y filtros', min: 90, max: 170, aliases: ['aceite', 'filtros'] },
    { id: 'pre-itv', title: 'Revisión Pre-ITV', min: 35, max: 65, aliases: ['pre-itv', 'itv', 'amortiguadores'] },
    { id: 'bateria', title: 'Baterías y diagnosis eléctrica', min: 25, max: 220, aliases: ['batería', 'bateria', 'diagnosis', 'eléctrica', 'electrica'] },
  ],
  vehicles: {
    Turismo: 1,
    'SUV / 4x4': 1.15,
    Furgoneta: 1.25,
  },
  rims: {
    '15" o menos': 0,
    '16" - 17"': 10,
    '18" o más': 20,
  },
  wheelCounts: [2, 4],
}