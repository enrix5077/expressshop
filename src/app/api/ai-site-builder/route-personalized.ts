import { NextRequest, NextResponse } from 'next/server'
import { getIndustryTemplate } from '@/lib/industry-templates'

export async function POST(request: NextRequest) {
  try {
    const { businessInfo, products } = await request.json()
    
    // SISTEMA DE PERSONALIZACIÓN EXTREMA
    const uniqueSeed = Date.now() + Math.random()
    const nameHash = businessInfo.name.split('').reduce((a, b) => a + b.charCodeAt(0), 0)
    const industryHash = businessInfo.industry.split('').reduce((a, b) => a + b.charCodeAt(0), 0)
    
    // GENERAR VARIACIONES ÚNICAS BASADAS EN EL NEGOCIO
    const layoutTypes = ['asymmetric', 'organic', 'geometric', 'fluid', 'modular']
    const colorMoods = ['vibrant', 'sophisticated', 'energetic', 'calm', 'bold']
    const effectStyles = ['particles', 'gradients', 'glow', 'shadow', 'texture']
    
    const uniqueLayout = layoutTypes[nameHash % layoutTypes.length]
    const uniqueMood = colorMoods[industryHash % colorMoods.length]
    const uniqueEffect = effectStyles[(nameHash + industryHash) % effectStyles.length]

    const hyperPersonalizedPrompt = `🎨 ERES UN GENIO DEL DISEÑO WEB CREANDO UNA TIENDA 100% ÚNICA E IRREPETIBLE 🎨

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
🚨 MISIÓN ULTRA-CRÍTICA: CREAR DISEÑO COMPLETAMENTE ÚNICO 🚨
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

DATOS ESPECÍFICOS DEL NEGOCIO:
🏪 NOMBRE: "${businessInfo.name}"
🏭 INDUSTRIA: "${businessInfo.industry}"  
📝 DESCRIPCIÓN: "${businessInfo.description || 'Negocio único'}"
📦 PRODUCTOS: ${products.length} productos (${products.map(p => p.name).join(', ')})

🎯 ALGORITMO DE UNICIDAD FORZADA:
• SEED ÚNICO: ${uniqueSeed}
• LAYOUT ASIGNADO: ${uniqueLayout.toUpperCase()}
• MOOD ASIGNADO: ${uniqueMood.toUpperCase()}
• EFECTO ASIGNADO: ${uniqueEffect.toUpperCase()}

🚀 INSTRUCCIONES ULTRA-ESPECÍFICAS:

1. ANALIZA EL NOMBRE "${businessInfo.name}":
   - Extrae 3 colores únicos basados en las letras y sonidos
   - Crea tipografía que refleje la personalidad del nombre
   - Diseña elementos visuales inspirados en cada palabra

2. INTERPRETA LA INDUSTRIA "${businessInfo.industry}":
   - Usa símbolos y formas específicas de esta industria
   - Crea efectos visuales que representen el sector
   - Diseña iconografía única para este tipo de negocio

3. APLICA EL LAYOUT ${uniqueLayout.toUpperCase()}:
   - Si es ASYMMETRIC: elementos desbalanceados, grids irregulares
   - Si es ORGANIC: formas curvas, flujo natural
   - Si es GEOMETRIC: formas angulares, patrones matemáticos
   - Si es FLUID: movimiento dinámico, transiciones suaves  
   - Si es MODULAR: bloques intercambiables, sistema modular

4. CREA PALETA ${uniqueMood.toUpperCase()}:
   - VIBRANT: colores saturados y energéticos
   - SOPHISTICATED: tonos refinados y elegantes
   - ENERGETIC: colores que transmitan movimiento
   - CALM: paleta relajante y armoniosa
   - BOLD: contrastes fuertes y llamativos

5. IMPLEMENTA EFECTOS ${uniqueEffect.toUpperCase()}:
   - PARTICLES: sistema de partículas dinámicas
   - GRADIENTS: gradientes complejos y únicos
   - GLOW: efectos de luminosidad y brillo
   - SHADOW: sistema de sombras profundas
   - TEXTURE: texturas y patrones únicos

🎨 REQUISITOS DE UNICIDAD EXTREMA:
✅ PALETA DE COLORES: Genera 6 colores HEX únicos nunca vistos
✅ TIPOGRAFÍA: Combinación única de fuentes
✅ LAYOUT: Estructura completamente diferente
✅ EFECTOS: Elementos visuales exclusivos
✅ PERSONALIDAD: Refleja específicamente este negocio

GENERA JSON con esta estructura HÍPER-PERSONALIZADA:
{
  "brandColors": {
    "primary": "#codigo_unico_1",
    "secondary": "#codigo_unico_2", 
    "accent": "#codigo_unico_3",
    "background": "#codigo_unico_4",
    "surface": "#codigo_unico_5",
    "text": "#codigo_unico_6"
  },
  "uniqueLayout": "${uniqueLayout}",
  "moodProfile": "${uniqueMood}",
  "effectSystem": "${uniqueEffect}",
  "brandPersonality": ["3_palabras_unicas_para_este_negocio"],
  "communicationTone": "tono específico para ${businessInfo.name}",
  "heroSection": {
    "title": "título ÚNICO inspirado en ${businessInfo.name}",
    "subtitle": "mensaje específico para ${businessInfo.industry}",
    "cta": "acción específica para estos productos"
  },
  "designTokens": {
    "typography": "combinación tipográfica única para ${uniqueMood}",
    "spacing": "sistema espacial ${uniqueLayout}",
    "animations": "animaciones ${uniqueEffect}"
  },
  "advancedDesign": {
    "gradients": "gradientes únicos ${uniqueMood}",
    "shadows": "sombras ${uniqueEffect}",
    "effects": "efectos ${uniqueLayout}",
    "layout": "estructura ${uniqueLayout}"
  }
}

Responde SOLO con JSON válido.`

    console.log('🎨 Generando diseño HÍPER-PERSONALIZADO para:', businessInfo.name)
    console.log('🎯 Configuración única:', { uniqueLayout, uniqueMood, uniqueEffect })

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
    
    console.log('✅ Diseño único generado:', brandAnalysis.brandPersonality)

    // Productos básicos
    const enrichedProducts = products.map((p: any) => ({
      ...p,
      description: p.description || `${p.name} - Producto premium`,
      images: p.images || [],
      stock: 100,
      category: p.category || 'General'
    }))

    // Schema único personalizado
    const storeSchema = {
      uniqueId: uniqueSeed,
      designTokens: {
        colors: brandAnalysis.brandColors || {
          primary: '#FF6B35',
          secondary: '#004E89', 
          accent: '#009639',
          background: '#FFFFFF',
          surface: '#F7F9FC',
          text: '#1A1A1A'
        },
        typography: brandAnalysis.designTokens?.typography || 'Inter',
        spacing: brandAnalysis.designTokens?.spacing || 'normal',
        animations: brandAnalysis.designTokens?.animations || 'smooth'
      },
      uniqueLayout: brandAnalysis.uniqueLayout || uniqueLayout,
      moodProfile: brandAnalysis.moodProfile || uniqueMood,
      effectSystem: brandAnalysis.effectSystem || uniqueEffect,
      sections: [
        {
          type: 'hero',
          content: {
            headline: brandAnalysis.heroSection?.title || `Bienvenidos a ${businessInfo.name}`,
            subheadline: brandAnalysis.heroSection?.subtitle || 'Tu tienda única',
            ctaText: brandAnalysis.heroSection?.cta || 'Explorar'
          }
        },
        {
          type: 'products',
          content: {
            title: 'Nuestros Productos',
            products: enrichedProducts
          }
        }
      ],
      advancedDesign: {
        gradients: brandAnalysis.advancedDesign?.gradients || 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        shadows: brandAnalysis.advancedDesign?.shadows || 'professional',
        effects: brandAnalysis.advancedDesign?.effects || 'advanced',
        layout: brandAnalysis.advancedDesign?.layout || uniqueLayout
      },
      seo: {
        title: `${businessInfo.name} - ${businessInfo.industry} Único`,
        description: `Descubre ${businessInfo.name} - diseño único y productos excepcionales`,
        keywords: [businessInfo.industry, businessInfo.name, 'único', 'personalizado']
      }
    }

    const storeId = `unique-${uniqueSeed}`

    // Guardar en memoria global
    if (!(global as any).generatedStores) {
      (global as any).generatedStores = new Map()
    }
    
    (global as any).generatedStores.set(storeId, {
      id: storeId,
      store_id: storeId,
      business_info: businessInfo,
      schema: storeSchema,
      enriched_products: enrichedProducts,
      status: 'completed',
      created_at: new Date().toISOString()
    })

    console.log('✅ Tienda ÚNICA guardada:', storeId)

    return NextResponse.json({
      success: true,
      storeId: storeId,
      id: storeId,
      schema: storeSchema,
      enrichedProducts: enrichedProducts,
      uniqueConfig: { uniqueLayout, uniqueMood, uniqueEffect },
      message: 'Tienda ÚNICA generada exitosamente'
    })

  } catch (error: any) {
    console.error('❌ Error generando tienda única:', error)
    return NextResponse.json(
      { success: false, error: 'Error generando tienda única' },
      { status: 500 }
    )
  }
}
