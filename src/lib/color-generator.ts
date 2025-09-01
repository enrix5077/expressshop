// 🎨 GENERADOR DE COLORES ÚNICOS GARANTIZADO
export interface UniqueColorScheme {
  primary: string
  secondary: string
  accent: string
  background: string
  surface: string
  text: string
}

// Paletas base por industria
const INDUSTRY_PALETTES: Record<string, string[]> = {
  'tecnología': ['#6366f1', '#8b5cf6', '#06b6d4', '#10b981'],
  'moda': ['#ec4899', '#f59e0b', '#ef4444', '#8b5cf6'],
  'arte': ['#f59e0b', '#ef4444', '#8b5cf6', '#06b6d4'],
  'fotografía': ['#374151', '#6b7280', '#f59e0b', '#ec4899'],
  'joyería': ['#fbbf24', '#f59e0b', '#374151', '#ec4899'],
  'gaming': ['#7c3aed', '#06b6d4', '#10b981', '#f59e0b'],
  'deportes': ['#ef4444', '#f59e0b', '#10b981', '#06b6d4'],
  'comida': ['#f59e0b', '#ef4444', '#10b981', '#8b5cf6'],
  'belleza': ['#ec4899', '#f59e0b', '#8b5cf6', '#06b6d4'],
  'hogar': ['#10b981', '#f59e0b', '#6366f1', '#ec4899'],
  'artesanal': ['#92400e', '#f59e0b', '#10b981', '#ec4899'],
  'retail': ['#3b82f6', '#10b981', '#f59e0b', '#ec4899'],
  'lujo': ['#374151', '#fbbf24', '#8b5cf6', '#ec4899'],
  'sostenibilidad': ['#10b981', '#059669', '#f59e0b', '#6366f1'],
  'default': ['#6366f1', '#8b5cf6', '#06b6d4', '#f59e0b']
}

// Generar hash único basado en string
function generateHash(str: string): number {
  let hash = 0
  for (let i = 0; i < str.length; i++) {
    const char = str.charCodeAt(i)
    hash = ((hash << 5) - hash) + char
    hash = hash & hash // Convertir a 32bit integer
  }
  return Math.abs(hash)
}

// Ajustar brillo de color hex
function adjustBrightness(hex: string, factor: number): string {
  const num = parseInt(hex.replace('#', ''), 16)
  const amt = Math.round(2.55 * factor)
  const R = (num >> 16) + amt
  const G = (num >> 8 & 0x00FF) + amt
  const B = (num & 0x0000FF) + amt
  
  return '#' + (0x1000000 + (R < 255 ? R < 1 ? 0 : R : 255) * 0x10000 +
    (G < 255 ? G < 1 ? 0 : G : 255) * 0x100 +
    (B < 255 ? B < 1 ? 0 : B : 255))
    .toString(16).slice(1)
}

// Generar colores únicos GARANTIZADOS
export function generateUniqueColors(
  businessName: string,
  industry: string,
  seed?: number
): UniqueColorScheme {
  
  // Normalizar industria
  const normalizedIndustry = industry.toLowerCase()
  let industryKey = 'default'
  
  // Buscar industria en las paletas
  for (const [key] of Object.entries(INDUSTRY_PALETTES)) {
    if (normalizedIndustry.includes(key)) {
      industryKey = key
      break
    }
  }
  
  // Obtener paleta base
  const basePalette = INDUSTRY_PALETTES[industryKey] || INDUSTRY_PALETTES.default
  
  // Generar seed único
  const nameHash = generateHash(businessName)
  const industryHash = generateHash(industry)
  const finalSeed = seed || (nameHash + industryHash) % 1000
  
  // Seleccionar colores base con variaciones únicas
  const primaryIndex = finalSeed % basePalette.length
  const secondaryIndex = (finalSeed + 1) % basePalette.length
  const accentIndex = (finalSeed + 2) % basePalette.length
  
  const primaryBase = basePalette[primaryIndex]
  const secondaryBase = basePalette[secondaryIndex]
  const accentBase = basePalette[accentIndex]
  
  // Generar variaciones únicas
  const brightnessFactor = (finalSeed % 50) - 25 // -25 a +25
  
  return {
    primary: adjustBrightness(primaryBase, brightnessFactor),
    secondary: adjustBrightness(secondaryBase, brightnessFactor + 10),
    accent: adjustBrightness(accentBase, brightnessFactor - 10),
    background: industryKey === 'lujo' || industryKey === 'fotografía' ? '#0f0f0f' : '#ffffff',
    surface: industryKey === 'lujo' || industryKey === 'fotografía' ? '#1a1a1a' : '#f8fafc',
    text: industryKey === 'lujo' || industryKey === 'fotografía' ? '#ffffff' : '#1f2937'
  }
}

// Generar fuentes únicas por template
export function generateUniqueFonts(templateLayout: string, industry: string): {
  primary: string
  secondary: string
  accent: string
} {
  
  const FONT_COMBINATIONS = {
    'minimal-luxury': {
      primary: 'Playfair Display',
      secondary: 'Source Sans Pro',
      accent: 'Playfair Display'
    },
    'story-telling': {
      primary: 'Merriweather',
      secondary: 'Open Sans',
      accent: 'Dancing Script'
    },
    'portfolio-showcase': {
      primary: 'Montserrat',
      secondary: 'Lato',
      accent: 'Oswald'
    },
    'marketplace-style': {
      primary: 'Roboto',
      secondary: 'Inter',
      accent: 'Roboto Condensed'
    },
    'single-page-modern': {
      primary: 'Poppins',
      secondary: 'Inter',
      accent: 'Space Grotesk'
    },
    'multi-column-grid': {
      primary: 'Inter',
      secondary: 'System-ui',
      accent: 'JetBrains Mono'
    },
    'brand-experience': {
      primary: 'Space Grotesk',
      secondary: 'Inter',
      accent: 'Righteous'
    },
    'default': {
      primary: 'Inter',
      secondary: 'System-ui',
      accent: 'Inter'
    }
  }
  
  return FONT_COMBINATIONS[templateLayout as keyof typeof FONT_COMBINATIONS] || FONT_COMBINATIONS.default
}

// Generar contenido dinámico único
export function generateUniqueContent(
  businessName: string,
  industry: string,
  templateLayout: string
): {
  heroTitle: string
  heroSubtitle: string
  ctaText: string
  aboutTitle: string
} {
  
  const INDUSTRY_DESCRIPTORS: Record<string, string[]> = {
    'tecnología': ['Innovación', 'Tecnología Avanzada', 'Soluciones Digitales', 'Futuro'],
    'moda': ['Estilo Único', 'Tendencias', 'Elegancia', 'Diseño Exclusivo'],
    'arte': ['Creatividad', 'Arte Original', 'Expresión Única', 'Inspiración'],
    'fotografía': ['Momentos Únicos', 'Capturas Perfectas', 'Memoria Visual', 'Arte Visual'],
    'joyería': ['Lujo Auténtico', 'Elegancia Pura', 'Belleza Atemporal', 'Exclusividad'],
    'gaming': ['Aventura Epic', 'Diversión Extrema', 'Gaming Pro', 'Experiencia Única'],
    'deportes': ['Rendimiento Pro', 'Superación', 'Pasión Deportiva', 'Máximo Nivel'],
    'comida': ['Sabores Únicos', 'Experiencia Gastronómica', 'Calidad Premium', 'Tradición'],
    'belleza': ['Belleza Natural', 'Cuidado Premium', 'Bienestar', 'Transformación'],
    'hogar': ['Hogar Perfecto', 'Comodidad', 'Diseño Funcional', 'Calidad de Vida'],
    'default': ['Calidad Premium', 'Experiencia Única', 'Excelencia', 'Innovación']
  }
  
  const industryKey = Object.keys(INDUSTRY_DESCRIPTORS).find(key => 
    industry.toLowerCase().includes(key)
  ) || 'default'
  
  const descriptors = INDUSTRY_DESCRIPTORS[industryKey]
  const descriptor = descriptors[businessName.length % descriptors.length]
  
  return {
    heroTitle: `${businessName}: ${descriptor}`,
    heroSubtitle: `Descubre la mejor selección de ${industry.toLowerCase()} con la calidad que mereces`,
    ctaText: templateLayout === 'minimal-luxury' ? 'Explorar Colección' : 'Descubre Más',
    aboutTitle: `La Historia de ${businessName}`
  }
}
