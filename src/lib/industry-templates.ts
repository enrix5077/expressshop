export interface IndustryTemplate {
  id: string
  name: string
  industry: string
  colors: {
    primary: string
    secondary: string
    accent: string
    background: string
    text: string
  }
  typography: string
  heroSection: {
    titlePattern: string
    subtitlePattern: string
    ctaText: string
  }
  sections: string[]
  brandPersonality: string[]
  communicationTone: string
  sampleProducts: Array<{
    name: string
    priceRange: string
    description: string
  }>
  specificPrompts: {
    businessAnalysis: string
    productEnrichment: string
    copywriting: string
  }
}

export const INDUSTRY_TEMPLATES: Record<string, IndustryTemplate> = {
  panaderia: {
    id: 'panaderia',
    name: 'Panadería y Repostería',
    industry: 'Alimentos y Bebidas',
    colors: {
      primary: '#D97706', // Warm orange
      secondary: '#92400E', // Deep brown
      accent: '#F59E0B', // Golden yellow
      background: '#FEF3C7', // Light cream
      text: '#451A03' // Dark brown
    },
    typography: 'Georgia', // Serif para elegancia tradicional
    heroSection: {
      titlePattern: 'Pan Artesanal y Repostería Casera',
      subtitlePattern: 'Horneado fresco todos los días con ingredientes premium',
      ctaText: 'Ver Productos del Día'
    },
    sections: ['hero', 'productos-destacados', 'proceso-artesanal', 'horarios', 'contacto'],
    brandPersonality: ['Artesanal', 'Familiar', 'Tradicional', 'Fresco', 'Casero'],
    communicationTone: 'Cálido, familiar y tradicional. Enfatiza la calidad artesanal y el proceso tradicional.',
    sampleProducts: [
      { name: 'Pan de Casa', priceRange: '$2-5', description: 'Pan artesanal horneado diariamente' },
      { name: 'Tortas Personalizadas', priceRange: '$25-80', description: 'Tortas para ocasiones especiales' },
      { name: 'Empanadas Caseras', priceRange: '$1.50-3', description: 'Empanadas con rellenos tradicionales' }
    ],
    specificPrompts: {
      businessAnalysis: 'Enfócate en la tradición familiar, ingredientes frescos, proceso artesanal y horarios de horneado.',
      productEnrichment: 'Resalta ingredientes naturales, proceso de elaboración, frescura y sabores tradicionales latinos.',
      copywriting: 'Usa lenguaje cálido y familiar. Menciona "receta de la abuela", "horneado fresco", "ingredientes premium".'
    }
  },

  barberia: {
    id: 'barberia',
    name: 'Barbería y Salón',
    industry: 'Belleza y Cuidado Personal',
    colors: {
      primary: '#1F2937', // Dark charcoal
      secondary: '#B91C1C', // Classic red
      accent: '#F59E0B', // Gold accent
      background: '#F3F4F6', // Light gray
      text: '#111827' // Almost black
    },
    typography: 'Oswald', // Strong, masculine font
    heroSection: {
      titlePattern: 'Estilo Clásico, Cortes Modernos',
      subtitlePattern: 'Barbería tradicional con técnicas contemporáneas',
      ctaText: 'Reservar Cita'
    },
    sections: ['hero', 'servicios', 'barberos', 'galeria', 'reservas', 'ubicacion'],
    brandPersonality: ['Clásico', 'Profesional', 'Masculino', 'Prestigioso', 'Experto'],
    communicationTone: 'Profesional pero relajado. Combina tradición barbera con modernidad.',
    sampleProducts: [
      { name: 'Corte Clásico', priceRange: '$15-25', description: 'Corte tradicional con acabado profesional' },
      { name: 'Barba y Bigote', priceRange: '$10-20', description: 'Arreglo y diseño de barba' },
      { name: 'Corte + Barba', priceRange: '$20-35', description: 'Servicio completo de imagen masculina' }
    ],
    specificPrompts: {
      businessAnalysis: 'Enfócate en profesionalismo, tradición barbera, ambiente masculino y calidad del servicio.',
      productEnrichment: 'Destaca técnicas profesionales, productos premium, experiencia relajante y atención personalizada.',
      copywriting: 'Usa lenguaje directo y profesional. Menciona "maestros barberos", "tradición", "estilo único".'
    }
  },

  boutique: {
    id: 'boutique',
    name: 'Boutique de Moda',
    industry: 'Moda y Accesorios',
    colors: {
      primary: '#EC4899', // Hot pink
      secondary: '#8B5CF6', // Purple
      accent: '#F59E0B', // Gold
      background: '#FDF2F8', // Very light pink
      text: '#831843' // Dark pink
    },
    typography: 'Playfair Display', // Elegant serif
    heroSection: {
      titlePattern: 'Moda Exclusiva y Tendencias Únicas',
      subtitlePattern: 'Descubre tu estilo personal con nuestras colecciones curadas',
      ctaText: 'Explorar Colección'
    },
    sections: ['hero', 'nuevas-llegadas', 'colecciones', 'lookbook', 'tallas', 'envios'],
    brandPersonality: ['Elegante', 'Exclusivo', 'Trendy', 'Femenino', 'Sofisticado'],
    communicationTone: 'Elegante y aspiracional. Enfatiza exclusividad y tendencias de moda.',
    sampleProducts: [
      { name: 'Vestidos de Noche', priceRange: '$80-200', description: 'Vestidos elegantes para ocasiones especiales' },
      { name: 'Accesorios Únicos', priceRange: '$25-75', description: 'Joyería y accesorios exclusivos' },
      { name: 'Ropa Casual Chic', priceRange: '$40-120', description: 'Piezas versátiles para el día a día' }
    ],
    specificPrompts: {
      businessAnalysis: 'Enfócate en exclusividad, tendencias actuales, calidad de materiales y estilo personal.',
      productEnrichment: 'Resalta diseño único, materiales premium, versatilidad y cómo realza la figura.',
      copywriting: 'Usa lenguaje aspiracional y elegante. Menciona "colección exclusiva", "tendencias", "estilo único".'
    }
  },

  farmacia: {
    id: 'farmacia',
    name: 'Farmacia y Cuidado de Salud',
    industry: 'Salud y Bienestar',
    colors: {
      primary: '#059669', // Medical green
      secondary: '#3B82F6', // Trust blue
      accent: '#F59E0B', // Attention yellow
      background: '#F0FDF4', // Very light green
      text: '#064E3B' // Dark green
    },
    typography: 'Inter', // Clean, trustworthy
    heroSection: {
      titlePattern: 'Tu Salud es Nuestra Prioridad',
      subtitlePattern: 'Medicamentos, cuidado personal y asesoría farmacéutica profesional',
      ctaText: 'Consultar Productos'
    },
    sections: ['hero', 'medicamentos', 'cuidado-personal', 'servicios', 'delivery', 'contacto'],
    brandPersonality: ['Confiable', 'Profesional', 'Cuidadoso', 'Accesible', 'Responsable'],
    communicationTone: 'Profesional y confiable. Enfatiza seguridad, calidad y cuidado de la salud.',
    sampleProducts: [
      { name: 'Medicamentos Genéricos', priceRange: '$5-25', description: 'Medicamentos de calidad a precios accesibles' },
      { name: 'Cuidado Personal', priceRange: '$8-35', description: 'Productos para higiene y cuidado diario' },
      { name: 'Vitaminas y Suplementos', priceRange: '$12-45', description: 'Complementos nutricionales certificados' }
    ],
    specificPrompts: {
      businessAnalysis: 'Enfócate en profesionalismo médico, confianza, accesibilidad y servicio responsable.',
      productEnrichment: 'Destaca calidad farmacéutica, certificaciones, beneficios para la salud y uso seguro.',
      copywriting: 'Usa lenguaje claro y profesional. Menciona "calidad farmacéutica", "asesoría profesional", "tu bienestar".'
    }
  },

  restaurante: {
    id: 'restaurante',
    name: 'Restaurante y Comida',
    industry: 'Gastronomía',
    colors: {
      primary: '#DC2626', // Appetite red
      secondary: '#D97706', // Warm orange
      accent: '#059669', // Fresh green
      background: '#FEF2F2', // Light red tint
      text: '#7F1D1D' // Dark red
    },
    typography: 'Poppins', // Friendly and appetizing
    heroSection: {
      titlePattern: 'Sabores Auténticos, Experiencia Única',
      subtitlePattern: 'Cocina tradicional con ingredientes frescos y sazón casero',
      ctaText: 'Ver Menú'
    },
    sections: ['hero', 'menu-especial', 'platos-populares', 'chef', 'reservas', 'delivery'],
    brandPersonality: ['Sabroso', 'Auténtico', 'Familiar', 'Fresco', 'Acogedor'],
    communicationTone: 'Cálido y apetitoso. Enfatiza sabor, tradición culinaria y experiencia gastronómica.',
    sampleProducts: [
      { name: 'Platos Principales', priceRange: '$12-25', description: 'Especialidades de la casa con sazón tradicional' },
      { name: 'Menú Ejecutivo', priceRange: '$8-15', description: 'Opciones completas para el almuerzo' },
      { name: 'Postres Caseros', priceRange: '$4-8', description: 'Dulces tradicionales hechos en casa' }
    ],
    specificPrompts: {
      businessAnalysis: 'Enfócate en calidad culinaria, ingredientes frescos, tradición familiar y experiencia gastronómica.',
      productEnrichment: 'Resalta sabores únicos, ingredientes frescos, preparación tradicional y presentación atractiva.',
      copywriting: 'Usa lenguaje apetitoso y cálido. Menciona "recetas tradicionales", "ingredientes frescos", "sazón casero".'
    }
  }
}

export function getIndustryTemplate(industry: string): IndustryTemplate | null {
  // Buscar template exacto primero
  const exactMatch = Object.values(INDUSTRY_TEMPLATES).find(
    template => template.industry.toLowerCase() === industry.toLowerCase()
  )
  
  if (exactMatch) return exactMatch

  // Buscar por coincidencias parciales
  const partialMatch = Object.values(INDUSTRY_TEMPLATES).find(
    template => 
      industry.toLowerCase().includes(template.id) ||
      template.industry.toLowerCase().includes(industry.toLowerCase()) ||
      template.name.toLowerCase().includes(industry.toLowerCase())
  )

  return partialMatch || null
}

export function getTemplateById(id: string): IndustryTemplate | null {
  return INDUSTRY_TEMPLATES[id] || null
}
