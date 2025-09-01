// Esquema de datos para tiendas generadas por IA
export interface StoreSchema {
  // Metadatos de la tienda
  metadata: {
    id: string
    name: string
    description: string
    industry: string
    target_audience: string
    brand_personality: string[]
    created_at: string
    updated_at: string
  }

  // Tokens de diseño
  design: {
    theme: 'cyberpunk' | 'minimal' | 'classic' | 'modern'
    colors: {
      primary: string
      secondary: string
      accent: string
      background: string
      text: string
      textSecondary: string
    }
    typography: {
      headingFont: string
      bodyFont: string
      headingSizes: {
        h1: string
        h2: string
        h3: string
      }
    }
    spacing: {
      containerMaxWidth: string
      sectionPadding: string
      elementSpacing: string
    }
    effects: {
      borderRadius: string
      shadowLevel: 'none' | 'subtle' | 'medium' | 'strong'
      gradients: boolean
      animations: boolean
    }
  }

  // Estructura de la página
  layout: {
    sections: StoreSection[]
  }

  // Contenido generado por IA
  content: {
    hero: {
      headline: string
      subheadline: string
      ctaText: string
      backgroundType: 'gradient' | 'image' | 'video'
      backgroundData?: string
    }
    about: {
      title: string
      description: string
      features: string[]
    }
    products: {
      sectionTitle: string
      sectionDescription: string
      featuredProductIds: string[]
    }
    testimonials?: {
      title: string
      testimonials: Array<{
        name: string
        role: string
        content: string
        rating: number
      }>
    }
    faq?: {
      title: string
      questions: Array<{
        question: string
        answer: string
      }>
    }
    footer: {
      description: string
      socialLinks?: Array<{
        platform: string
        url: string
      }>
      contactInfo: {
        email?: string
        phone?: string
        address?: string
        hours?: string
      }
    }
  }

  // Configuración de funcionalidades
  features: {
    cart: boolean
    wishlist: boolean
    search: boolean
    filters: boolean
    reviews: boolean
    chatbot: boolean
    newsletter: boolean
    multipleImages: boolean
  }

  // SEO generado por IA
  seo: {
    title: string
    description: string
    keywords: string[]
    ogImage?: string
  }
}

export interface StoreSection {
  id: string
  type: 'hero' | 'products' | 'about' | 'testimonials' | 'faq' | 'cta' | 'footer'
  visible: boolean
  order: number
  config?: Record<string, any>
}

export interface ProductEnriched {
  id: string
  name: string
  description: string
  price: number
  images: string[]
  stock: number
  
  // Datos enriquecidos por IA
  aiGenerated: {
    enhancedDescription: string
    features: string[]
    benefits: string[]
    targetAudience: string
    imageAlts: string[]
    seoTitle: string
    seoDescription: string
    tags: string[]
    suggestedPrice?: number
    categoryMatch: string
  }
}

export interface StoreGenerationRequest {
  storeId: string
  businessInfo: {
    name: string
    industry: string
    description?: string
    targetAudience?: string
    location?: string
    brandPersonality?: string[]
    designStyle?: string[]
    colorScheme?: string
    layoutPreference?: string
    designKeywords?: string
  }
  products: Array<{
    id: string
    name: string
    description?: string
    price: number
    images?: string[]
    category?: string
  }>
  preferences?: {
    colorScheme?: string
    style?: string
    includeTestimonials?: boolean
    includeFAQ?: boolean
    includeAbout?: boolean
  }
}

export interface GenerationProgress {
  step: 'analyzing' | 'designing' | 'generating_copy' | 'creating_layout' | 'finalizing'
  progress: number
  message: string
  completed: boolean
  error?: string
}
