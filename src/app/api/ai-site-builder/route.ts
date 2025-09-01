import { NextRequest, NextResponse } from 'next/server'
import { selectTemplateForBusiness, ECOMMERCE_CONFIGS } from '@/lib/store-templates'
import { generateUniqueColors, generateUniqueFonts, generateUniqueContent } from '@/lib/color-generator'
import { generateVisualAssets, generateProductImages, getProductImageUrl } from '@/lib/visual-assets-generator'
import { generateProceduralStore } from '@/lib/procedural-generator'

interface BusinessInfo {
  name: string
  industry: string
  description?: string
  targetAudience?: string
  designKeywords?: string
}

interface WholesalePrice {
  min_quantity: number
  max_quantity: number | null
  price: number
}

interface Product {
  id: string
  name: string
  price: number
  description?: string
  category?: string
  images?: string[]
  image_url?: string
  stock?: number
  enable_wholesale?: boolean
  wholesale_prices?: WholesalePrice[]
}

export async function POST(request: NextRequest) {
  try {
    const { businessInfo, products }: { businessInfo: BusinessInfo; products: Product[] } = await request.json()
    
    console.log('🚀 AI Site Builder - Generando tienda 100% ÚNICA...')
    console.log('📊 Datos recibidos:', { 
      tienda: businessInfo.name, 
      industria: businessInfo.industry,
      productos: products.length
    })

    // SISTEMA DE PERSONALIZACIÓN EXTREMA CON TEMPLATES ÚNICOS
    const uniqueSeed = Date.now() + Math.random()
    const nameHash = businessInfo.name.split('').reduce((a: number, b: string) => a + b.charCodeAt(0), 0)
    const industryHash = businessInfo.industry.split('').reduce((a: number, b: string) => a + b.charCodeAt(0), 0)
    const combinedSeed = Math.floor((nameHash + industryHash + uniqueSeed) % 1000)
    
    // SELECCIONAR TEMPLATE INTELIGENTE BASADO EN NEGOCIO Y CANTIDAD DE PRODUCTOS
    const selectedTemplate = selectTemplateForBusiness(
      businessInfo.industry,
      businessInfo.name, 
      businessInfo.description || '',
      combinedSeed,
      products.length // ✅ Pasar cantidad real de productos
    )
    
    const ecommerceConfig = ECOMMERCE_CONFIGS[selectedTemplate.layout]

    console.log('🎨 TEMPLATE ÚNICO seleccionado:', {
      template: selectedTemplate.name,
      layout: selectedTemplate.layout,
      complexity: selectedTemplate.complexity,
      sections: selectedTemplate.sections.length,
      ecommerce: ecommerceConfig.cartType,
      seed: combinedSeed
    })

    // PROMPT HÍPER-PERSONALIZADO PARA TEMPLATE ESPECÍFICO
    const hyperPersonalizedPrompt = `🎨 ERES EL ARQUITECTO DE EXPERIENCIAS DIGITALES MÁS AVANZADO DEL MUNDO 🎨

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
🚨 MISIÓN ULTRA-CRÍTICA: CREAR TIENDA E-COMMERCE COMPLETAMENTE FUNCIONAL Y ÚNICA 🚨
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

DATOS DEL PROYECTO:
🏪 NEGOCIO: "${businessInfo.name}"
🏭 INDUSTRIA: "${businessInfo.industry}"  
📝 DESCRIPCIÓN: "${businessInfo.description || 'Tienda profesional'}"
📦 PRODUCTOS: ${products.length} productos (${products.map((p: Product) => p.name).join(', ')})

🎯 TEMPLATE SELECCIONADO AUTOMÁTICAMENTE:
📋 NOMBRE: "${selectedTemplate.name}"
🏗️ LAYOUT: "${selectedTemplate.layout.toUpperCase()}"
🎭 PERSONALIDAD: "${selectedTemplate.mood}"
⚡ COMPLEJIDAD: "${selectedTemplate.complexity.toUpperCase()}"
🛒 E-COMMERCE: "${ecommerceConfig.cartType.toUpperCase()}" + "${ecommerceConfig.checkoutFlow.toUpperCase()}"

🚀 INSTRUCCIONES PARA ESTE TEMPLATE ESPECÍFICO:

${selectedTemplate.sections.map((section, index) => `
${index + 1}. SECCIÓN "${section.type.toUpperCase()}" (${section.name}):
   - Layout: ${section.layout}
   - Componentes: ${section.components.join(', ')}
   - Posición: ${section.position}
   - Requerido: ${section.required ? 'SÍ' : 'NO'}
`).join('')}

🛍️ SISTEMA E-COMMERCE COMPLETO REQUERIDO:
• CARRITO: Tipo "${ecommerceConfig.cartType}" con animaciones suaves
• CHECKOUT: Proceso "${ecommerceConfig.checkoutFlow}" optimizado para conversión
• PAGOS: ${ecommerceConfig.paymentMethods.join(', ')} integrados
• INVENTARIO: ${ecommerceConfig.inventoryTracking ? 'Control de stock en tiempo real' : 'Stock ilimitado'}
• CUPONES: ${ecommerceConfig.couponSystem ? 'Sistema de descuentos activo' : 'Sin cupones'}
• ENVÍOS: ${ecommerceConfig.shippingOptions ? 'Opciones múltiples de envío' : 'Envío estándar'}

🎨 CARACTERÍSTICAS ÚNICAS OBLIGATORIAS:
✅ ESTRUCTURA COMPLETAMENTE DIFERENTE - NO como las tiendas típicas
✅ PROFESIONALISMO EXTREMO - Nivel premium que inspire confianza
✅ FUNCIONALIDAD COMPLETA - Listo para vender desde día 1
✅ EXPERIENCIA MÓVIL PERFECTA - 70% del tráfico es móvil
✅ VELOCIDAD DE CARGA ULTRARRÁPIDA
✅ SEO OPTIMIZADO PARA CONVERSIONES

🔥 ELEMENTOS AVANZADOS ESPECÍFICOS PARA "${selectedTemplate.layout}":
${selectedTemplate.features.map(feature => `• ${feature.toUpperCase()}: Implementar con máximo nivel de sofisticación`).join('\n')}

GENERA JSON COMPLETO con esta estructura E-COMMERCE AVANZADA:
{
  "brandColors": {
    "primary": "#codigo_hex_unico_basado_en_${businessInfo.name.replace(/\s+/g, '_')}",
    "secondary": "#codigo_hex_complementario_industria_${businessInfo.industry.replace(/\s+/g, '_')}", 
    "accent": "#codigo_hex_conversion_optimizado",
    "background": "#codigo_hex_premium_background",
    "surface": "#codigo_hex_elegant_surface",
    "text": "#codigo_hex_legible_contrast"
  },
  "templateConfig": {
    "name": "${selectedTemplate.name}",
    "layout": "${selectedTemplate.layout}",
    "mood": "${selectedTemplate.mood}",
    "complexity": "${selectedTemplate.complexity}"
  },
  "ecommerceSystem": {
    "cartType": "${ecommerceConfig.cartType}",
    "checkoutFlow": "${ecommerceConfig.checkoutFlow}",
    "paymentMethods": ${JSON.stringify(ecommerceConfig.paymentMethods)},
    "features": {
      "inventoryTracking": ${ecommerceConfig.inventoryTracking},
      "couponSystem": ${ecommerceConfig.couponSystem},
      "shippingOptions": ${ecommerceConfig.shippingOptions},
      "guestCheckout": ${ecommerceConfig.guestCheckout},
      "socialLogin": ${ecommerceConfig.socialLogin}
    }
  },
  "sections": [
    ${selectedTemplate.sections.map(section => `{
      "type": "${section.type}",
      "name": "${section.name}",
      "layout": "${section.layout}",
      "components": ${JSON.stringify(section.components)},
      "content": {
        "title": "título ÚNICO específico para sección ${section.name}",
        "description": "descripción persuasiva para ${businessInfo.name}",
        "features": ["característica_1", "característica_2", "característica_3"]
      },
      "styling": {
        "background": "gradiente único para esta sección",
        "animation": "animación específica del layout",
        "layout": "estructura ${section.layout} personalizada"
      }
    }`).join(', ')}
  ],
  "brandPersonality": ["palabra_1_${businessInfo.name.toLowerCase()}", "palabra_2_${businessInfo.industry.toLowerCase()}", "palabra_3_premium"],
  "communicationTone": "tono específico profesional para ${businessInfo.name} dirigido a ${businessInfo.industry}",
  "designTokens": {
    "typography": {
      "primary": "fuente_premium_heading_específica",
      "secondary": "fuente_elegante_body_text",
      "accent": "fuente_especial_cta_buttons"
    },
    "spacing": "sistema_espaciado_${selectedTemplate.layout}",
    "animations": "animaciones_${selectedTemplate.mood}_suaves",
    "shadows": "sistema_sombras_profesional",
    "borderRadius": "radio_bordes_${selectedTemplate.complexity}"
  },
  "mobileOptimization": {
    "touchTargets": "mínimo 48px para elementos táctiles",
    "textSize": "jerarquía legible desde 16px",
    "navigation": "navegación móvil intuitiva",
    "loadSpeed": "optimizado para 3G y 4G",
    "gestures": "gestos táctiles naturales"
  },
  "conversionOptimization": {
    "cta": "llamadas a acción irresistibles",
    "urgency": "elementos de urgencia sutil",
    "trust": "señales de confianza prominentes",
    "social": "prueba social integrada",
    "security": "badges de seguridad visibles"
  }
}

🚨 CRÍTICO: El resultado debe ser una tienda completamente funcional y profesional que el cliente pueda usar inmediatamente para vender. No una demo, sino un sistema real.

Responde SOLO con JSON válido.`

    console.log('🔍 Llamando GPT-5-mini con prompt HÍPER-PERSONALIZADO...')

    const response = await fetch('https://api.openai.com/v1/responses', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${process.env.OPENAI_API_KEY}`
      },
      body: JSON.stringify({
        model: "gpt-5-mini",
        input: hyperPersonalizedPrompt,
        text: {
          format: { type: "json_object" },
          verbosity: "medium"
        },
        reasoning: { effort: "medium" }
      })
    })

    if (!response.ok) {
      throw new Error(`GPT-5 error: ${response.statusText}`)
    }

    const data = await response.json()
    const messageOutput = data.output?.find((item: any) => item.type === 'message')
    const textContent = messageOutput?.content?.[0]?.text
    const brandAnalysis = textContent ? JSON.parse(textContent) : {}
    
    console.log('✅ Diseño ÚNICO generado:', brandAnalysis.brandPersonality)

    // 🚀 GENERACIÓN PROCEDURAL COMPLETA - CADA TIENDA 100% ÚNICA
    const proceduralStore = generateProceduralStore(
      businessInfo.name,
      businessInfo.industry,
      products,
      businessInfo.description || ''
    )

    // ✅ PRODUCTOS CON IMÁGENES REALES FUNCIONANDO
    const enrichedProducts = products.map((p: Product, index: number) => {
      console.log('🔍 PROCESANDO PRODUCTO:', p.name, 'Stock:', p.stock, 'Imágenes:', p.images?.length || 0)
      
      // Usar imagen real del dashboard si existe, sino fallback a unsplash
      const imageKeyword = p.name.toLowerCase().replace(/[^a-z0-9]/g, '+')
      const fallbackImageUrl = `https://source.unsplash.com/800x600/?${imageKeyword},${businessInfo.industry}`
      
      return {
        ...p,
        id: p.id || `product-${index + 1}`,
        description: p.description || `${p.name} - Producto de alta calidad`,
        images: p.images && p.images.length > 0 ? p.images : (p.image_url ? [p.image_url] : [fallbackImageUrl]),
        image_url: p.image_url || fallbackImageUrl,
        stock: p.stock !== undefined ? p.stock : 0, // ✅ USAR STOCK REAL DEL DASHBOARD
        category: p.category || 'General',
        enable_wholesale: p.enable_wholesale || false, // ✅ PRESERVAR PRECIOS MAYORISTAS
        wholesale_prices: p.wholesale_prices || [], // ✅ PRESERVAR NIVELES DE PRECIOS
        visualData: {
          primaryColor: proceduralStore.styling.colorScheme.primary,
          accentColor: proceduralStore.styling.colorScheme.accent,
          category: p.category || 'General',
          index: index
        }
      }
    })

    console.log('🚀 TIENDA PROCEDURAL GENERADA:', {
      layout: proceduralStore.layout.structure,
      components: proceduralStore.components.length,
      primaryColor: proceduralStore.styling.colorScheme.primary,
      productCount: enrichedProducts.length
    })

    // Schema completamente personalizado con template específico
    const storeSchema = {
      uniqueId: uniqueSeed,
      templateConfig: brandAnalysis.templateConfig || {
        name: selectedTemplate.name,
        layout: selectedTemplate.layout,
        mood: selectedTemplate.mood,
        complexity: selectedTemplate.complexity
      },
      ecommerceSystem: brandAnalysis.ecommerceSystem || {
        cartType: ecommerceConfig.cartType,
        checkoutFlow: ecommerceConfig.checkoutFlow,
        paymentMethods: ecommerceConfig.paymentMethods,
        features: {
          inventoryTracking: ecommerceConfig.inventoryTracking,
          couponSystem: ecommerceConfig.couponSystem,
          shippingOptions: ecommerceConfig.shippingOptions,
          guestCheckout: ecommerceConfig.guestCheckout,
          socialLogin: ecommerceConfig.socialLogin
        }
      },
      proceduralData: proceduralStore,
      designTokens: {
        colors: proceduralStore.styling.colorScheme,
        typography: {
          primary: `${proceduralStore.styling.typography.headingFont}, sans-serif`, 
          secondary: `${proceduralStore.styling.typography.bodyFont}, sans-serif`, 
          accent: `${proceduralStore.styling.typography.accentFont}, sans-serif`
        },
        spacing: proceduralStore.styling.spacing.scale,
        animations: proceduralStore.styling.effects.animations[0] || 'smooth',
        shadows: proceduralStore.styling.effects.shadows,
        borderRadius: 'medium'
      },
      sections: brandAnalysis.sections || selectedTemplate.sections.map(templateSection => ({
        type: templateSection.type,
        name: templateSection.name,
        layout: templateSection.layout,
        components: templateSection.components,
        content: {
          title: `${templateSection.name} para ${businessInfo.name}`,
          description: `Sección ${templateSection.name} personalizada para ${businessInfo.industry}`,
          features: ['Característica 1', 'Característica 2', 'Característica 3']
        },
        styling: {
          background: 'Gradiente único para esta sección',
          animation: 'Animación específica del layout',
          layout: `Estructura ${templateSection.layout} personalizada`
        },
        products: templateSection.type.includes('product') ? enrichedProducts : undefined
      })),
      mobileOptimization: brandAnalysis.mobileOptimization || {
        touchTargets: 'mínimo 48px para elementos táctiles',
        textSize: 'jerarquía legible desde 16px',
        navigation: 'navegación móvil intuitiva',
        loadSpeed: 'optimizado para 3G y 4G',
        gestures: 'gestos táctiles naturales'
      },
      conversionOptimization: brandAnalysis.conversionOptimization || {
        cta: 'llamadas a acción irresistibles',
        urgency: 'elementos de urgencia sutil',
        trust: 'señales de confianza prominentes',
        social: 'prueba social integrada',
        security: 'badges de seguridad visibles'
      },
      seo: {
        title: `${businessInfo.name} - ${businessInfo.industry} Premium`,
        description: `Descubre ${businessInfo.name} - tienda profesional con ${selectedTemplate.name.toLowerCase()}`,
        keywords: [businessInfo.industry, businessInfo.name, selectedTemplate.layout, 'e-commerce', 'tienda online']
      }
    }

    const storeId = `unique-${Date.now()}`

    // Guardar en memoria global TEMPORAL para preview (NO en BD)
    if (!(global as any).generatedStores) {
      (global as any).generatedStores = new Map()
      console.log('🗂️ Inicializando almacén temporal de tiendas')
    }
    
    // AUTO-LIMPIEZA: Eliminar tiendas temporales > 2 horas
    const TWO_HOURS = 2 * 60 * 60 * 1000
    const now = Date.now()
    
    for (const [key, store] of (global as any).generatedStores.entries()) {
      const storeAge = now - new Date(store.created_at).getTime()
      if (storeAge > TWO_HOURS) {
        (global as any).generatedStores.delete(key)
        console.log('🧹 Auto-eliminando tienda temporal expirada:', key)
      }
    }
    
    (global as any).generatedStores.set(storeId, {
      id: storeId,
      store_id: storeId,
      business_info: businessInfo,
      schema: storeSchema,
      enriched_products: enrichedProducts,
      status: 'preview', // Marcado como preview temporal
      created_at: new Date().toISOString(),
      expires_at: new Date(now + TWO_HOURS).toISOString()
    })

    console.log('✅ Tienda COMPLETAMENTE ÚNICA guardada:', storeId)

    return NextResponse.json({
      success: true,
      storeId: storeId,
      id: storeId,
      schema: storeSchema,
      enrichedProducts: enrichedProducts,
      templateConfig: {
        name: selectedTemplate.name,
        layout: selectedTemplate.layout,
        mood: selectedTemplate.mood,
        complexity: selectedTemplate.complexity,
        ecommerce: ecommerceConfig.cartType
      },
      message: `Tienda ${selectedTemplate.name} generada exitosamente con ${selectedTemplate.sections.length} secciones únicas`
    })

  } catch (error: any) {
    console.error('❌ Error generando tienda única:', error)
    return NextResponse.json(
      { success: false, error: 'Error generando tienda única', details: error.message },
      { status: 500 }
    )
  }
}
