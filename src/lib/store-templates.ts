// 🎨 TEMPLATES DE TIENDA COMPLETAMENTE ÚNICOS - ESTRUCTURAS DIFERENTES
export interface StoreTemplate {
  id: string
  name: string
  description: string
  layout: LayoutType
  sections: TemplateSection[]
  features: string[]
  industries: string[]
  mood: string
  complexity: 'simple' | 'medium' | 'advanced'
}

export type LayoutType = 
  | 'single-page-modern'      // Una página con scroll suave
  | 'multi-column-grid'       // Layout tipo magazine con grid
  | 'story-telling'           // Diseño narrativo con historia
  | 'marketplace-style'       // Estilo marketplace con categorías
  | 'portfolio-showcase'      // Estilo portafolio premium
  | 'minimal-luxury'          // Minimalista elegante
  | 'immersive-fullscreen'    // Pantalla completa inmersiva
  | 'mobile-first-app'        // Diseño app mobile
  | 'catalog-professional'    // Catálogo profesional
  | 'brand-experience'        // Experiencia de marca única

export interface TemplateSection {
  type: string
  name: string
  layout: string
  components: string[]
  required: boolean
  position: number
}

export const STORE_TEMPLATES: Record<LayoutType, StoreTemplate> = {
  'single-page-modern': {
    id: 'single-page-modern',
    name: 'Página Única Moderna',
    description: 'Una sola página con scroll fluido y secciones dinámicas',
    layout: 'single-page-modern',
    sections: [
      {
        type: 'hero-fullscreen',
        name: 'Hero Pantalla Completa',
        layout: 'fullscreen-video-background',
        components: ['video-bg', 'overlay-text', 'cta-buttons', 'scroll-indicator'],
        required: true,
        position: 1
      },
      {
        type: 'products-carousel',
        name: 'Carrusel de Productos',
        layout: 'horizontal-scroll',
        components: ['product-cards', 'navigation-dots', 'auto-play'],
        required: true,
        position: 2
      },
      {
        type: 'testimonials-floating',
        name: 'Testimonios Flotantes',
        layout: 'floating-cards',
        components: ['customer-photos', 'rating-stars', 'quote-animations'],
        required: false,
        position: 3
      },
      {
        type: 'contact-sticky',
        name: 'Contacto Pegajoso',
        layout: 'bottom-sticky',
        components: ['whatsapp-float', 'phone-button', 'email-form'],
        required: true,
        position: 4
      }
    ],
    features: ['scroll-spy', 'smooth-scroll', 'lazy-loading', 'parallax-effects'],
    industries: ['tecnología', 'moda', 'arte', 'fotografía'],
    mood: 'modern-dynamic',
    complexity: 'advanced'
  },

  'multi-column-grid': {
    id: 'multi-column-grid',
    name: 'Grid Multi-Columna',
    description: 'Layout tipo revista con múltiples columnas y categorías',
    layout: 'multi-column-grid',
    sections: [
      {
        type: 'header-magazine',
        name: 'Header Estilo Revista',
        layout: 'magazine-header',
        components: ['logo-prominent', 'category-menu', 'search-bar', 'cart-icon'],
        required: true,
        position: 1
      },
      {
        type: 'featured-banner',
        name: 'Banner Principal',
        layout: 'large-banner',
        components: ['featured-product', 'promotion-text', 'countdown-timer'],
        required: true,
        position: 2
      },
      {
        type: 'products-grid',
        name: 'Grid de Productos',
        layout: 'masonry-grid',
        components: ['product-tiles', 'category-filters', 'load-more-button'],
        required: true,
        position: 3
      },
      {
        type: 'sidebar-info',
        name: 'Barra Lateral',
        layout: 'fixed-sidebar',
        components: ['recent-products', 'special-offers', 'newsletter-signup'],
        required: false,
        position: 4
      }
    ],
    features: ['masonry-layout', 'infinite-scroll', 'category-filtering', 'quick-view'],
    industries: ['retail', 'librería', 'decoración', 'artesanías'],
    mood: 'organized-professional',
    complexity: 'medium'
  },

  'story-telling': {
    id: 'story-telling',
    name: 'Narrativa Visual',
    description: 'Cuenta la historia de tu marca con scroll cinematográfico',
    layout: 'story-telling',
    sections: [
      {
        type: 'story-intro',
        name: 'Introducción de Historia',
        layout: 'cinematic-intro',
        components: ['animated-logo', 'story-text', 'background-video', 'music-controls'],
        required: true,
        position: 1
      },
      {
        type: 'chapter-products',
        name: 'Capítulos de Productos',
        layout: 'story-chapters',
        components: ['chapter-headers', 'product-stories', 'image-galleries', 'progress-bar'],
        required: true,
        position: 2
      },
      {
        type: 'founder-story',
        name: 'Historia del Fundador',
        layout: 'personal-story',
        components: ['founder-photo', 'biography', 'timeline', 'achievements'],
        required: false,
        position: 3
      },
      {
        type: 'call-to-action',
        name: 'Llamada a la Acción',
        layout: 'dramatic-cta',
        components: ['large-button', 'urgency-text', 'social-proof'],
        required: true,
        position: 4
      }
    ],
    features: ['scroll-triggered-animations', 'chapter-navigation', 'progress-tracking', 'immersive-experience'],
    industries: ['artesanal', 'lujo', 'personal', 'orgánico'],
    mood: 'emotional-storytelling',
    complexity: 'advanced'
  },

  'marketplace-style': {
    id: 'marketplace-style',
    name: 'Estilo Marketplace',
    description: 'Como Amazon/MercadoLibre con categorías y filtros avanzados',
    layout: 'marketplace-style',
    sections: [
      {
        type: 'marketplace-header',
        name: 'Header Marketplace',
        layout: 'marketplace-nav',
        components: ['search-advanced', 'category-mega-menu', 'user-account', 'cart-preview'],
        required: true,
        position: 1
      },
      {
        type: 'category-showcase',
        name: 'Vitrina de Categorías',
        layout: 'category-grid',
        components: ['category-tiles', 'featured-deals', 'trending-products'],
        required: true,
        position: 2
      },
      {
        type: 'products-list',
        name: 'Lista de Productos',
        layout: 'list-with-filters',
        components: ['filter-sidebar', 'product-list', 'sorting-options', 'pagination'],
        required: true,
        position: 3
      },
      {
        type: 'recommendations',
        name: 'Recomendaciones',
        layout: 'recommendation-engine',
        components: ['similar-products', 'recently-viewed', 'customers-also-bought'],
        required: false,
        position: 4
      }
    ],
    features: ['advanced-search', 'product-comparison', 'wish-list', 'bulk-actions'],
    industries: ['electrónicos', 'hogar', 'deportes', 'libros'],
    mood: 'functional-efficient',
    complexity: 'advanced'
  },

  'portfolio-showcase': {
    id: 'portfolio-showcase',
    name: 'Portafolio Premium',
    description: 'Diseño tipo galería de arte para productos premium',
    layout: 'portfolio-showcase',
    sections: [
      {
        type: 'hero-minimal',
        name: 'Hero Minimalista',
        layout: 'centered-minimal',
        components: ['logo-artistic', 'tagline', 'enter-button'],
        required: true,
        position: 1
      },
      {
        type: 'gallery-masonry',
        name: 'Galería Masonry',
        layout: 'masonry-portfolio',
        components: ['high-res-images', 'hover-details', 'lightbox-view', 'category-tags'],
        required: true,
        position: 2
      },
      {
        type: 'product-details',
        name: 'Detalles de Producto',
        layout: 'full-screen-modal',
        components: ['image-zoom', 'detailed-specs', 'artist-info', 'purchase-options'],
        required: true,
        position: 3
      },
      {
        type: 'about-artist',
        name: 'Sobre el Artista',
        layout: 'biography-section',
        components: ['artist-photo', 'story', 'exhibitions', 'awards'],
        required: false,
        position: 4
      }
    ],
    features: ['full-screen-gallery', 'image-protection', 'artist-bio', 'commission-requests'],
    industries: ['arte', 'fotografía', 'joyería', 'diseño'],
    mood: 'elegant-artistic',
    complexity: 'medium'
  },

  'minimal-luxury': {
    id: 'minimal-luxury',
    name: 'Lujo Minimalista',
    description: 'Elegancia extrema con espacios blancos y tipografía premium',
    layout: 'minimal-luxury',
    sections: [
      {
        type: 'hero-typography',
        name: 'Hero Tipográfico',
        layout: 'typography-focused',
        components: ['brand-name-large', 'minimal-tagline', 'subtle-animation'],
        required: true,
        position: 1
      },
      {
        type: 'products-minimal',
        name: 'Productos Minimalistas',
        layout: 'white-space-heavy',
        components: ['product-cards-clean', 'hover-animations', 'minimal-text'],
        required: true,
        position: 2
      },
      {
        type: 'brand-story',
        name: 'Historia de Marca',
        layout: 'split-screen',
        components: ['brand-image', 'story-text', 'values-list'],
        required: false,
        position: 3
      },
      {
        type: 'contact-elegant',
        name: 'Contacto Elegante',
        layout: 'minimal-form',
        components: ['contact-form-clean', 'address-info', 'social-minimal'],
        required: true,
        position: 4
      }
    ],
    features: ['white-space-design', 'premium-typography', 'subtle-animations', 'luxury-feel'],
    industries: ['joyería', 'moda alta', 'perfumes', 'relojes'],
    mood: 'luxury-refined',
    complexity: 'simple'
  },

  'immersive-fullscreen': {
    id: 'immersive-fullscreen',
    name: 'Inmersivo Pantalla Completa',
    description: 'Experiencia inmersiva con elementos de pantalla completa',
    layout: 'immersive-fullscreen',
    sections: [
      {
        type: 'fullscreen-hero',
        name: 'Hero Inmersivo',
        layout: 'fullscreen-immersive',
        components: ['fullscreen-bg', 'centered-content', 'scroll-indicator', 'ambient-music'],
        required: true,
        position: 1
      },
      {
        type: 'products-immersive',
        name: 'Productos Inmersivos',
        layout: 'fullscreen-cards',
        components: ['large-product-cards', '3d-effects', 'smooth-transitions'],
        required: true,
        position: 2
      }
    ],
    features: ['fullscreen-experience', '3d-effects', 'immersive-navigation', 'ambient-sounds'],
    industries: ['gaming', 'entretenimiento', 'experiencias'],
    mood: 'immersive-engaging',
    complexity: 'advanced'
  },

  'mobile-first-app': {
    id: 'mobile-first-app',
    name: 'App Móvil Primero',
    description: 'Diseño optimizado específicamente para dispositivos móviles',
    layout: 'mobile-first-app',
    sections: [
      {
        type: 'mobile-header',
        name: 'Header Móvil',
        layout: 'mobile-optimized',
        components: ['hamburger-menu', 'search-icon', 'cart-badge'],
        required: true,
        position: 1
      },
      {
        type: 'swipe-products',
        name: 'Productos Deslizables',
        layout: 'swipe-cards',
        components: ['swipeable-cards', 'touch-gestures', 'quick-actions'],
        required: true,
        position: 2
      }
    ],
    features: ['touch-optimized', 'swipe-gestures', 'mobile-payments', 'offline-mode'],
    industries: ['comida rápida', 'delivery', 'servicios'],
    mood: 'mobile-friendly',
    complexity: 'medium'
  },

  'catalog-professional': {
    id: 'catalog-professional',
    name: 'Catálogo Profesional',
    description: 'Catálogo profesional estilo B2B con especificaciones técnicas',
    layout: 'catalog-professional',
    sections: [
      {
        type: 'professional-header',
        name: 'Header Profesional',
        layout: 'corporate-header',
        components: ['company-logo', 'main-navigation', 'account-menu'],
        required: true,
        position: 1
      },
      {
        type: 'catalog-grid',
        name: 'Grid de Catálogo',
        layout: 'structured-grid',
        components: ['product-specs', 'bulk-pricing', 'technical-docs'],
        required: true,
        position: 2
      }
    ],
    features: ['bulk-ordering', 'technical-specs', 'quote-requests', 'account-management'],
    industries: ['industrial', 'B2B', 'maquinaria', 'suministros'],
    mood: 'professional-corporate',
    complexity: 'medium'
  },

  'brand-experience': {
    id: 'brand-experience',
    name: 'Experiencia de Marca',
    description: 'Experiencia única centrada en los valores y personalidad de la marca',
    layout: 'brand-experience',
    sections: [
      {
        type: 'brand-intro',
        name: 'Introducción de Marca',
        layout: 'brand-centered',
        components: ['brand-video', 'mission-statement', 'core-values'],
        required: true,
        position: 1
      },
      {
        type: 'products-branded',
        name: 'Productos con Marca',
        layout: 'brand-infused',
        components: ['branded-products', 'lifestyle-images', 'brand-story'],
        required: true,
        position: 2
      }
    ],
    features: ['brand-storytelling', 'lifestyle-focus', 'emotional-connection', 'community-building'],
    industries: ['lifestyle', 'wellness', 'sostenibilidad', 'comunidad'],
    mood: 'brand-focused',
    complexity: 'advanced'
  }
}

// Función para seleccionar template basado en industria, personalidad Y CANTIDAD DE PRODUCTOS
export function selectTemplateForBusiness(
  industry: string, 
  businessName: string, 
  description: string,
  seed: number,
  productCount?: number
): StoreTemplate {
  const industryLower = industry.toLowerCase()
  const descLower = description?.toLowerCase() || ''
  const nameLower = businessName.toLowerCase()

  // Mapeo de industrias a templates preferidos
  const industryTemplateMap: Record<string, LayoutType[]> = {
    'tecnología': ['single-page-modern', 'marketplace-style', 'portfolio-showcase'],
    'moda': ['minimal-luxury', 'story-telling', 'portfolio-showcase'],
    'arte': ['portfolio-showcase', 'story-telling', 'minimal-luxury'],
    'fotografía': ['portfolio-showcase', 'single-page-modern', 'story-telling'],
    'joyería': ['minimal-luxury', 'portfolio-showcase', 'story-telling'],
    'gaming': ['single-page-modern', 'multi-column-grid', 'marketplace-style'],
    'deportes': ['marketplace-style', 'multi-column-grid', 'single-page-modern'],
    'comida': ['story-telling', 'multi-column-grid', 'single-page-modern'],
    'libros': ['multi-column-grid', 'marketplace-style', 'minimal-luxury'],
    'música': ['single-page-modern', 'story-telling', 'portfolio-showcase'],
    'belleza': ['minimal-luxury', 'story-telling', 'single-page-modern'],
    'hogar': ['marketplace-style', 'multi-column-grid', 'minimal-luxury'],
    'artesanal': ['story-telling', 'portfolio-showcase', 'minimal-luxury'],
    'retail': ['marketplace-style', 'multi-column-grid', 'single-page-modern']
  }

  // ✅ ADAPTACIÓN INTELIGENTE SEGÚN CANTIDAD DE PRODUCTOS
  const numProducts = productCount || 0
  
  // Si tiene 1-3 productos: Template simple y enfocado
  if (numProducts <= 3) {
    if (descLower.includes('lujo') || descLower.includes('premium')) {
      return STORE_TEMPLATES['minimal-luxury'] // Perfect para pocos productos premium
    }
    return STORE_TEMPLATES['single-page-modern'] // Una página simple
  }
  
  // Si tiene 4-8 productos: Template medio
  if (numProducts <= 8) {
    if (descLower.includes('arte') || descLower.includes('portafolio')) {
      return STORE_TEMPLATES['portfolio-showcase']
    }
    return STORE_TEMPLATES['brand-experience'] // Enfoque en marca con productos
  }
  
  // Si tiene 9+ productos: Templates complejos
  if (numProducts >= 9) {
    return STORE_TEMPLATES['marketplace-style'] // Para muchos productos
  }

  // Keywords para detectar estilo específico
  if (descLower.includes('lujo') || descLower.includes('premium') || descLower.includes('elegante')) {
    return STORE_TEMPLATES['minimal-luxury']
  }
  
  if (descLower.includes('historia') || descLower.includes('artesanal') || descLower.includes('tradicional')) {
    return STORE_TEMPLATES['story-telling']
  }
  
  if (descLower.includes('galería') || descLower.includes('portafolio') || descLower.includes('arte')) {
    return STORE_TEMPLATES['portfolio-showcase']
  }

  // Selección basada en industria
  for (const [indKey, templates] of Object.entries(industryTemplateMap)) {
    if (industryLower.includes(indKey)) {
      const selectedTemplate = templates[seed % templates.length]
      return STORE_TEMPLATES[selectedTemplate]
    }
  }

  // Fallback: template simple para pocos productos
  return numProducts <= 5 ? STORE_TEMPLATES['single-page-modern'] : STORE_TEMPLATES['marketplace-style']
}

// Configuraciones de carrito y pagos por template
export interface EcommerceConfig {
  cartType: 'floating' | 'sidebar' | 'page' | 'modal'
  checkoutFlow: 'single-page' | 'multi-step' | 'express'
  paymentMethods: ('stripe' | 'paypal' | 'whatsapp' | 'transfer')[]
  shippingOptions: boolean
  inventoryTracking: boolean
  couponSystem: boolean
  guestCheckout: boolean
  socialLogin: boolean
}

export const ECOMMERCE_CONFIGS: Record<LayoutType, EcommerceConfig> = {
  'single-page-modern': {
    cartType: 'floating',
    checkoutFlow: 'express',
    paymentMethods: ['stripe', 'paypal'],
    shippingOptions: true,
    inventoryTracking: true,
    couponSystem: false,
    guestCheckout: true,
    socialLogin: true
  },
  'multi-column-grid': {
    cartType: 'sidebar',
    checkoutFlow: 'multi-step',
    paymentMethods: ['stripe', 'paypal', 'whatsapp'],
    shippingOptions: true,
    inventoryTracking: true,
    couponSystem: true,
    guestCheckout: true,
    socialLogin: false
  },
  'story-telling': {
    cartType: 'modal',
    checkoutFlow: 'single-page',
    paymentMethods: ['stripe', 'whatsapp'],
    shippingOptions: true,
    inventoryTracking: false,
    couponSystem: false,
    guestCheckout: true,
    socialLogin: false
  },
  'marketplace-style': {
    cartType: 'page',
    checkoutFlow: 'multi-step',
    paymentMethods: ['stripe', 'paypal', 'whatsapp', 'transfer'],
    shippingOptions: true,
    inventoryTracking: true,
    couponSystem: true,
    guestCheckout: false,
    socialLogin: true
  },
  'portfolio-showcase': {
    cartType: 'modal',
    checkoutFlow: 'express',
    paymentMethods: ['stripe', 'paypal'],
    shippingOptions: true,
    inventoryTracking: false,
    couponSystem: false,
    guestCheckout: true,
    socialLogin: true
  },
  'minimal-luxury': {
    cartType: 'floating',
    checkoutFlow: 'single-page',
    paymentMethods: ['stripe'],
    shippingOptions: true,
    inventoryTracking: true,
    couponSystem: false,
    guestCheckout: false,
    socialLogin: false
  },
  'immersive-fullscreen': {
    cartType: 'floating',
    checkoutFlow: 'express',
    paymentMethods: ['stripe', 'paypal'],
    shippingOptions: true,
    inventoryTracking: true,
    couponSystem: false,
    guestCheckout: true,
    socialLogin: true
  },
  'mobile-first-app': {
    cartType: 'floating',
    checkoutFlow: 'express',
    paymentMethods: ['stripe', 'whatsapp'],
    shippingOptions: false,
    inventoryTracking: true,
    couponSystem: true,
    guestCheckout: true,
    socialLogin: true
  },
  'catalog-professional': {
    cartType: 'sidebar',
    checkoutFlow: 'multi-step',
    paymentMethods: ['stripe', 'paypal', 'transfer'],
    shippingOptions: true,
    inventoryTracking: true,
    couponSystem: true,
    guestCheckout: false,
    socialLogin: false
  },
  'brand-experience': {
    cartType: 'modal',
    checkoutFlow: 'single-page',
    paymentMethods: ['stripe', 'whatsapp'],
    shippingOptions: true,
    inventoryTracking: false,
    couponSystem: false,
    guestCheckout: true,
    socialLogin: true
  }
}
