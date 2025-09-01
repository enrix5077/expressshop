// 🎯 GENERADOR PROCEDURAL REVOLUCIONARIO - Cada tienda 100% ÚNICA
import { 
  ShoppingBag, Smartphone, Laptop, Watch, Shirt, Palette, Camera, Gem, 
  Gamepad2, Dumbbell, Coffee, Sparkles, Heart, Car, Home, Book, Music, 
  Flower2, Shield, Zap, Star, Crown, Diamond, Leaf, Sun, Moon, Waves,
  Search, Filter, Menu, User, Plus, Minus, Edit, ArrowRight, ChevronDown,
  Grid, List, Eye, ShoppingCart, Play, Pause, RotateCcw, Settings
} from 'lucide-react'

export interface ProceduralStore {
  layout: ProceduralLayout
  components: ProceduralComponent[]
  styling: ProceduralStyling
  interactions: ProceduralInteraction[]
  content: ProceduralContent
  assets: ProceduralAssets
}

export interface ProceduralLayout {
  structure: 'masonry' | 'grid' | 'carousel' | 'split-screen' | 'magazine' | 'minimal' | 'immersive'
  sections: ProceduralSection[]
  navigation: 'top-bar' | 'sidebar' | 'floating' | 'bottom-bar' | 'hidden'
  headerStyle: 'minimal' | 'bold' | 'transparent' | 'split' | 'centered'
  footerStyle: 'minimal' | 'detailed' | 'hidden' | 'social-focused'
}

export interface ProceduralSection {
  type: 'hero' | 'products' | 'about' | 'features' | 'testimonials' | 'gallery' | 'contact'
  layout: string
  positioning: 'full-width' | 'centered' | 'offset-left' | 'offset-right' | 'floating'
  animations: string[]
  content: any
}

export interface ProceduralComponent {
  type: 'product-card' | 'hero-banner' | 'feature-list' | 'gallery' | 'contact-form'
  variant: string
  customizations: Record<string, any>
  responsive: Record<string, any>
}

export interface ProceduralStyling {
  colorScheme: ProceduralColors
  typography: ProceduralTypography
  spacing: ProceduralSpacing
  effects: ProceduralEffects
  customCSS: string
}

export interface ProceduralColors {
  primary: string
  secondary: string
  accent: string
  neutral: string[]
  gradients: string[]
  overlays: string[]
}

export interface ProceduralTypography {
  headingFont: string
  bodyFont: string
  accentFont: string
  fontSizes: Record<string, string>
  fontWeights: Record<string, number>
  lineHeights: Record<string, number>
}

export interface ProceduralSpacing {
  scale: 'tight' | 'normal' | 'relaxed' | 'spacious'
  rhythm: number
  containers: Record<string, string>
  gutters: Record<string, string>
}

export interface ProceduralEffects {
  shadows: string[]
  borders: string[]
  animations: string[]
  transitions: string[]
  filters: string[]
}

export interface ProceduralInteraction {
  type: 'hover' | 'click' | 'scroll' | 'load' | 'focus'
  trigger: string
  effect: string
  duration: number
}

export interface ProceduralContent {
  headlines: string[]
  descriptions: string[]
  callToActions: string[]
  microcopy: Record<string, string>
  placeholders: Record<string, string>
}

export interface ProceduralAssets {
  logos: string[]
  icons: any[]
  images: string[]
  backgrounds: string[]
  patterns: string[]
  overlays: string[]
}

// 🎨 GENERADORES PROCEDURALES POR INDUSTRIA
const INDUSTRY_GENERATORS = {
  'tecnología': {
    layouts: ['grid', 'minimal', 'immersive'],
    components: ['product-showcase', 'spec-comparison', 'tech-hero'],
    colors: ['#0061ff', '#6366f1', '#8b5cf6', '#06b6d4'],
    fonts: ['Inter', 'SF Pro Display', 'Roboto', 'Space Grotesk'],
    effects: ['glow', 'holographic', 'neon', 'matrix'],
    icons: [Smartphone, Laptop, Zap, Shield, Settings],
  },
  'moda': {
    layouts: ['magazine', 'masonry', 'carousel'],
    components: ['lookbook', 'style-grid', 'fashion-hero'],
    colors: ['#ec4899', '#f97316', '#eab308', '#84cc16'],
    fonts: ['Playfair Display', 'Montserrat', 'Poppins', 'Dancing Script'],
    effects: ['parallax', 'fade', 'slide', 'zoom'],
    icons: [Shirt, Heart, Star, Crown, Sparkles],
  },
  'arte': {
    layouts: ['masonry', 'gallery', 'immersive'],
    components: ['artwork-grid', 'artist-story', 'exhibition'],
    colors: ['#7c3aed', '#db2777', '#059669', '#dc2626'],
    fonts: ['Crimson Text', 'Libre Baskerville', 'Merriweather', 'Cormorant'],
    effects: ['brush-stroke', 'watercolor', 'sketch', 'paint-drip'],
    icons: [Palette, Camera, Star, Flower2, Sun],
  },
  'joyería': {
    layouts: ['minimal', 'split-screen', 'immersive'],
    components: ['jewelry-showcase', 'luxury-hero', 'craftsmanship'],
    colors: ['#fbbf24', '#f59e0b', '#78716c', '#374151'],
    fonts: ['Cormorant Garamond', 'Cinzel', 'Great Vibes', 'Lora'],
    effects: ['shine', 'sparkle', 'reflection', 'gold-foil'],
    icons: [Gem, Diamond, Crown, Sparkles, Moon],
  },
  'gaming': {
    layouts: ['immersive', 'grid', 'split-screen'],
    components: ['game-showcase', 'leaderboard', 'gaming-hero'],
    colors: ['#10b981', '#3b82f6', '#8b5cf6', '#f59e0b'],
    fonts: ['Orbitron', 'Rajdhani', 'Exo 2', 'Audiowide'],
    effects: ['glitch', 'neon', 'pixel', 'cyberpunk'],
    icons: [Gamepad2, Zap, Sparkles, Star, Shield],
  },
  'deportes': {
    layouts: ['split-screen', 'grid', 'immersive'],
    components: ['athlete-hero', 'performance-stats', 'equipment-grid'],
    colors: ['#ef4444', '#f97316', '#eab308', '#22c55e'],
    fonts: ['Bebas Neue', 'Oswald', 'Anton', 'Russo One'],
    effects: ['motion-blur', 'speed-lines', 'impact', 'energy'],
    icons: [Dumbbell, Sparkles, Zap, Star, Shield],
  },
  'comida': {
    layouts: ['magazine', 'masonry', 'carousel'],
    components: ['menu-showcase', 'chef-story', 'food-gallery'],
    colors: ['#f97316', '#eab308', '#84cc16', '#dc2626'],
    fonts: ['Pacifico', 'Lobster', 'Dancing Script', 'Kaushan Script'],
    effects: ['sizzle', 'steam', 'drip', 'fresh'],
    icons: [Coffee, Heart, Leaf, Sun, Sparkles],
  },
  'belleza': {
    layouts: ['minimal', 'magazine', 'carousel'],
    components: ['beauty-hero', 'product-benefits', 'transformation'],
    colors: ['#ec4899', '#f472b6', '#fbbf24', '#a78bfa'],
    fonts: ['Poppins', 'Montserrat', 'Dancing Script', 'Great Vibes'],
    effects: ['glow', 'shimmer', 'soft-focus', 'pearl'],
    icons: [Sparkles, Heart, Flower2, Sun, Moon],
  },
  'hogar': {
    layouts: ['grid', 'magazine', 'minimal'],
    components: ['room-showcase', 'lifestyle-hero', 'product-categories'],
    colors: ['#6b7280', '#84cc16', '#f59e0b', '#06b6d4'],
    fonts: ['Inter', 'Poppins', 'Lora', 'Source Sans Pro'],
    effects: ['cozy', 'warm', 'natural', 'clean'],
    icons: [Home, Leaf, Sun, Heart, Star],
  }
}

// 🔄 GENERADOR PRINCIPAL PROCEDURAL
export function generateProceduralStore(
  businessName: string,
  industry: string,
  products: any[],
  description: string
): ProceduralStore {
  
  const seed = hashString(`${businessName}-${industry}`)
  const industryConfig = INDUSTRY_GENERATORS[industry as keyof typeof INDUSTRY_GENERATORS] || INDUSTRY_GENERATORS['tecnología']
  
  // LAYOUT PROCEDURAL basado en cantidad de productos
  const layout = generateProceduralLayout(products.length, industryConfig, seed)
  
  // COMPONENTES PROCEDURALES únicos
  const components = generateProceduralComponents(products, industryConfig, seed)
  
  // STYLING PROCEDURAL completamente único
  const styling = generateProceduralStyling(businessName, industryConfig, seed)
  
  // INTERACCIONES PROCEDURALES
  const interactions = generateProceduralInteractions(layout, industryConfig, seed)
  
  // CONTENIDO PROCEDURAL personalizado
  const content = generateProceduralContent(businessName, industry, products, seed)
  
  // ASSETS PROCEDURALES
  const assets = generateProceduralAssets(businessName, industry, products, styling.colorScheme)
  
  return {
    layout,
    components,
    styling,
    interactions,
    content,
    assets
  }
}

// 🎯 GENERADOR DE LAYOUT PROCEDURAL
function generateProceduralLayout(productCount: number, config: any, seed: number): ProceduralLayout {
  const layoutOptions = config.layouts
  const selectedLayout = layoutOptions[seed % layoutOptions.length]
  
  let structure: any = selectedLayout
  
  // Adaptar estructura según cantidad de productos
  if (productCount <= 3) {
    structure = productCount === 1 ? 'minimal' : 'split-screen'
  } else if (productCount <= 10) {
    structure = ['grid', 'masonry'][seed % 2]
  } else {
    structure = ['magazine', 'immersive', 'carousel'][seed % 3]
  }
  
  return {
    structure,
    sections: generateSections(productCount, structure, seed),
    navigation: (['top-bar', 'floating', 'sidebar'] as const)[seed % 3],
    headerStyle: (['minimal', 'bold', 'transparent'] as const)[seed % 3],
    footerStyle: (['minimal', 'detailed', 'social-focused'] as const)[seed % 3]
  }
}

// 🎨 GENERADOR DE COMPONENTES PROCEDURALES
function generateProceduralComponents(products: any[], config: any, seed: number): ProceduralComponent[] {
  const components: ProceduralComponent[] = []
  
  // Hero component procedural
  components.push({
    type: 'hero-banner',
    variant: `${config.effects[seed % config.effects.length]}-hero`,
    customizations: {
      height: products.length <= 3 ? 'full-screen' : 'large',
      overlay: config.effects[(seed + 1) % config.effects.length],
      animation: config.effects[(seed + 2) % config.effects.length]
    },
    responsive: {
      mobile: 'stacked',
      tablet: 'side-by-side',
      desktop: 'immersive'
    }
  })
  
  // Product cards procedurales
  const cardVariants = [
    'minimal-card', 'detailed-card', 'hover-card', 'flip-card', 
    'overlay-card', 'gradient-card', 'shadow-card', 'border-card'
  ]
  
  components.push({
    type: 'product-card',
    variant: cardVariants[seed % cardVariants.length],
    customizations: {
      imageRatio: products.length <= 5 ? 'square' : 'portrait',
      hoverEffect: config.effects[seed % config.effects.length],
      priceStyle: ['prominent', 'subtle', 'badge'][(seed + 1) % 3],
      buttonStyle: ['filled', 'outline', 'ghost'][(seed + 2) % 3]
    },
    responsive: {
      mobile: 'full-width',
      tablet: 'two-column',
      desktop: products.length <= 6 ? 'three-column' : 'four-column'
    }
  })
  
  return components
}

// 🌈 GENERADOR DE STYLING PROCEDURAL
function generateProceduralStyling(businessName: string, config: any, seed: number): ProceduralStyling {
  const colors = config.colors
  const fonts = config.fonts
  
  // Colores procedurales únicos
  const primaryColor = colors[seed % colors.length]
  const secondaryColor = colors[(seed + 1) % colors.length]
  const accentColor = colors[(seed + 2) % colors.length]
  
  // Generar gradientes únicos
  const gradients = [
    `linear-gradient(135deg, ${primaryColor}15, ${secondaryColor}20)`,
    `radial-gradient(circle, ${accentColor}10, transparent 70%)`,
    `conic-gradient(from ${seed % 360}deg, ${primaryColor}20, ${secondaryColor}15, ${accentColor}25)`
  ]
  
  return {
    colorScheme: {
      primary: primaryColor,
      secondary: secondaryColor,
      accent: accentColor,
      neutral: ['#f8fafc', '#f1f5f9', '#e2e8f0', '#cbd5e1'],
      gradients,
      overlays: [`${primaryColor}15`, `${secondaryColor}10`, `${accentColor}08`]
    },
    typography: {
      headingFont: fonts[seed % fonts.length],
      bodyFont: fonts[(seed + 1) % fonts.length],
      accentFont: fonts[(seed + 2) % fonts.length],
      fontSizes: {
        xs: '0.75rem',
        sm: '0.875rem',
        base: '1rem',
        lg: '1.125rem',
        xl: '1.25rem',
        '2xl': '1.5rem',
        '3xl': '1.875rem',
        '4xl': '2.25rem',
        '5xl': '3rem'
      },
      fontWeights: {
        light: 300,
        normal: 400,
        medium: 500,
        semibold: 600,
        bold: 700
      },
      lineHeights: {
        tight: 1.25,
        normal: 1.5,
        relaxed: 1.75
      }
    },
    spacing: {
      scale: (['tight', 'normal', 'relaxed', 'spacious'] as const)[seed % 4],
      rhythm: 1.5,
      containers: {
        sm: '640px',
        md: '768px',
        lg: '1024px',
        xl: '1280px'
      },
      gutters: {
        sm: '1rem',
        md: '1.5rem',
        lg: '2rem',
        xl: '3rem'
      }
    },
    effects: {
      shadows: [
        '0 1px 3px rgba(0,0,0,0.12)',
        '0 4px 6px rgba(0,0,0,0.07)',
        '0 10px 15px rgba(0,0,0,0.1)',
        '0 20px 25px rgba(0,0,0,0.15)'
      ],
      borders: [
        '1px solid #e2e8f0',
        '2px solid #cbd5e1',
        `1px solid ${primaryColor}30`,
        `2px solid ${accentColor}50`
      ],
      animations: config.effects,
      transitions: [
        'all 0.2s ease',
        'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
        'all 0.5s ease-in-out'
      ],
      filters: [
        'blur(0px)',
        'brightness(1.1)',
        'contrast(1.1)',
        'saturate(1.2)'
      ]
    },
    customCSS: generateCustomCSS(businessName, primaryColor, config.effects[seed % config.effects.length])
  }
}

// ⚡ GENERADORES DE UTILIDAD
function generateSections(productCount: number, structure: string, seed: number): ProceduralSection[] {
  const sections: ProceduralSection[] = []
  
  // Hero siempre
  sections.push({
    type: 'hero',
    layout: structure === 'minimal' ? 'centered' : 'split',
    positioning: 'full-width',
    animations: [(['fade-in', 'slide-up', 'scale-in'] as const)[seed % 3]],
    content: {}
  })
  
  // Products section
  sections.push({
    type: 'products',
    layout: productCount <= 6 ? 'grid' : 'masonry',
    positioning: 'centered',
    animations: [(['stagger', 'cascade', 'wave'] as const)[(seed + 1) % 3]],
    content: {}
  })
  
  // Sections adicionales basadas en cantidad
  if (productCount > 5) {
    sections.push({
      type: 'features',
      layout: 'three-column',
      positioning: 'centered',
      animations: [(['parallax', 'scroll-reveal'] as const)[seed % 2]],
      content: {}
    })
  }
  
  return sections
}

function generateProceduralInteractions(layout: ProceduralLayout, config: any, seed: number): ProceduralInteraction[] {
  return [
    {
      type: 'hover',
      trigger: '.product-card',
      effect: config.effects[seed % config.effects.length],
      duration: 300
    },
    {
      type: 'scroll',
      trigger: '.hero-section',
      effect: 'parallax',
      duration: 0
    },
    {
      type: 'click',
      trigger: '.cta-button',
      effect: 'pulse',
      duration: 200
    }
  ]
}

function generateProceduralContent(businessName: string, industry: string, products: any[], seed: number): ProceduralContent {
  const industryHeadlines = {
    'tecnología': ['Innovación que Transforma', 'El Futuro es Ahora', 'Tecnología Premium'],
    'moda': ['Estilo que Inspira', 'Elegancia Redefined', 'Fashion Forward'],
    'arte': ['Creatividad Sin Límites', 'Arte que Emociona', 'Expresión Única'],
    'joyería': ['Lujo Excepcional', 'Brillos Eternos', 'Elegancia Refinada'],
    'gaming': ['Gaming Revolution', 'Level Up Experience', 'Epic Gaming Gear'],
    'deportes': ['Performance Extremo', 'Supera tus Límites', 'Gear Profesional'],
    'comida': ['Sabores Auténticos', 'Tradición y Calidad', 'Experiencia Gourmet'],
    'belleza': ['Belleza Natural', 'Radiante y Única', 'Beauty Revolution'],
    'hogar': ['Hogar Perfecto', 'Comfort & Style', 'Living Better']
  }
  
  const headlines = industryHeadlines[industry as keyof typeof industryHeadlines] || industryHeadlines['tecnología']
  
  return {
    headlines: headlines.map(h => `${h} en ${businessName}`),
    descriptions: [
      `Descubre la colección premium de ${businessName}`,
      `${businessName}: donde la calidad se encuentra con el estilo`,
      `Experimenta la diferencia ${businessName}`
    ],
    callToActions: ['Explorar Colección', 'Ver Productos', 'Comprar Ahora', 'Descubrir Más'],
    microcopy: {
      addToCart: 'Agregar',
      viewDetails: 'Ver Detalles',
      backToProducts: 'Volver',
      loading: 'Cargando...'
    },
    placeholders: {
      search: `Buscar en ${businessName}...`,
      email: 'tu@email.com',
      name: 'Tu nombre'
    }
  }
}

function generateProceduralAssets(businessName: string, industry: string, products: any[], colors: ProceduralColors): ProceduralAssets {
  // Generar URLs de imágenes reales
  const getImageUrl = (keyword: string, width = 800, height = 600) => {
    return `https://images.unsplash.com/photo-1581090019762?w=${width}&h=${height}&fit=crop&q=80&auto=format&fm=webp&ixlib=rb-4.0.3&ixid=${keyword}`
  }
  
  return {
    logos: [
      `https://ui-avatars.com/api/?name=${encodeURIComponent(businessName)}&size=200&background=${colors.primary.replace('#', '')}&color=fff&bold=true`,
    ],
    icons: INDUSTRY_GENERATORS[industry as keyof typeof INDUSTRY_GENERATORS]?.icons || [ShoppingBag],
    images: products.map(p => getImageUrl(p.name.toLowerCase().replace(/\s+/g, '-'))),
    backgrounds: [
      colors.gradients[0],
      colors.gradients[1],
      colors.gradients[2]
    ],
    patterns: [
      `data:image/svg+xml,${encodeURIComponent(`<svg width="60" height="60" viewBox="0 0 60 60" xmlns="http://www.w3.org/2000/svg"><g fill="${colors.primary}15"><circle cx="30" cy="30" r="1.5"/></g></svg>`)}`,
    ],
    overlays: colors.overlays
  }
}

function generateCustomCSS(businessName: string, primaryColor: string, effect: string): string {
  return `
    .${businessName.toLowerCase().replace(/\s+/g, '-')}-theme {
      --primary-color: ${primaryColor};
      --effect-primary: ${effect};
    }
    
    .custom-${effect} {
      transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
    }
    
    .custom-${effect}:hover {
      transform: translateY(-2px);
      box-shadow: 0 10px 25px ${primaryColor}20;
    }
  `
}

function hashString(str: string): number {
  let hash = 0
  for (let i = 0; i < str.length; i++) {
    const char = str.charCodeAt(i)
    hash = ((hash << 5) - hash) + char
    hash = hash & hash // Convert to 32-bit integer
  }
  return Math.abs(hash)
}

