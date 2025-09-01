import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@supabase/supabase-js'

export async function POST(request: NextRequest) {
  try {
    const admin = createClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.SUPABASE_SERVICE_ROLE_KEY!
    )

    const { websiteId, chatbotConfig } = await request.json()

    console.log('🔗 Integrando chatbot a sitio web:', websiteId)

    // 1. Verificar que el sitio web existe - buscar en ambas tablas
    let website = null
    let websiteSource = null

    // Buscar primero en stores (Personalización)
    const { data: storeData, error: storeError } = await admin
      .from('stores')
      .select('*')
      .eq('id', websiteId)
      .single()

    if (storeData && !storeError) {
      website = {
        ...storeData,
        business_name: storeData.name,
        store_schema: storeData.schema || {}
      }
      websiteSource = 'stores'
    } else {
      // Buscar en generated_stores (Shop Creator)
      const { data: generatedData, error: generatedError } = await admin
        .from('generated_stores')
        .select('*')
        .eq('id', websiteId)
        .single()

      if (generatedData && !generatedError) {
        website = generatedData
        websiteSource = 'generated_stores'
      }
    }

    if (!website) {
      throw new Error(`Sitio web no encontrado: ${websiteId}`)
    }

    // 2. Actualizar el esquema del sitio para incluir el chatbot
    const updatedSchema = {
      ...website.store_schema,
      chatbot: {
        enabled: true,
        config: chatbotConfig,
        integrationDate: new Date().toISOString()
      }
    }

    // 3. Guardar la integración en la tabla correspondiente
    let updateError = null

    if (websiteSource === 'stores') {
      // Actualizar en tabla stores (Personalización)
      const { error } = await admin
        .from('stores')
        .update({ 
          schema: updatedSchema,
          updated_at: new Date().toISOString()
        })
        .eq('id', websiteId)
      updateError = error
    } else {
      // Actualizar en tabla generated_stores (Shop Creator)
      const { error } = await admin
        .from('generated_stores')
        .update({ 
          store_schema: updatedSchema,
          updated_at: new Date().toISOString()
        })
        .eq('id', websiteId)
      updateError = error
    }

    if (updateError) {
      throw new Error(`Error actualizando sitio web: ${updateError.message}`)
    }

    // 4. También crear registro en tabla de chatbot_configurations si no existe
    const { error: chatbotError } = await admin
      .from('chatbot_configurations')
      .upsert({
        store_id: websiteId,
        personality: chatbotConfig.personality,
        name: chatbotConfig.name,
        welcome_message: chatbotConfig.welcome_message,
        business_info: chatbotConfig.business_info,
        product_info: chatbotConfig.product_info,
        faq_data: chatbotConfig.faq_data,
        custom_instructions: chatbotConfig.custom_instructions,
        is_active: chatbotConfig.is_active,
        integrated_at: new Date().toISOString()
      }, { 
        onConflict: 'store_id' 
      })

    if (chatbotError) {
      console.warn('Advertencia guardando configuración chatbot:', chatbotError)
    }

    console.log('✅ Chatbot integrado exitosamente al sitio:', website.business_name)

    return NextResponse.json({
      success: true,
      message: `¡Chatbot "${chatbotConfig.name}" integrado exitosamente a ${website.business_name}!`,
      websiteUrl: `/preview/${websiteId}`,
      integration: {
        websiteId,
        websiteName: website.business_name,
        chatbotName: chatbotConfig.name,
        integratedAt: new Date().toISOString()
      }
    })

  } catch (error) {
    console.error('❌ Error integrando chatbot:', error)
    return NextResponse.json(
      { 
        success: false, 
        error: error instanceof Error ? error.message : 'Error desconocido',
        message: 'Error integrando chatbot al sitio web'
      },
      { status: 500 }
    )
  }
}

// GET - Obtener integraciones de chatbot del usuario
export async function GET(request: NextRequest) {
  try {
    const admin = createClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.SUPABASE_SERVICE_ROLE_KEY!
    )

    const { data: integrations, error } = await admin
      .from('generated_stores')
      .select(`
        id,
        business_name,
        industry,
        store_schema,
        created_at,
        updated_at
      `)
      .eq('user_id', 'demo-user-id')
      .not('store_schema->chatbot', 'is', null)
      .order('updated_at', { ascending: false })

    if (error) {
      throw new Error(`Error obteniendo integraciones: ${error.message}`)
    }

    const processedIntegrations = integrations?.map(site => ({
      id: site.id,
      websiteName: site.business_name,
      industry: site.industry,
      chatbotEnabled: site.store_schema?.chatbot?.enabled || false,
      chatbotName: site.store_schema?.chatbot?.config?.name || 'Sin nombre',
      integratedAt: site.store_schema?.chatbot?.integrationDate || site.updated_at,
      previewUrl: `/preview/${site.id}`
    })) || []

    return NextResponse.json({
      success: true,
      integrations: processedIntegrations,
      count: processedIntegrations.length
    })

  } catch (error) {
    console.error('❌ Error obteniendo integraciones:', error)
    return NextResponse.json(
      { 
        success: false, 
        error: error instanceof Error ? error.message : 'Error desconocido'
      },
      { status: 500 }
    )
  }
}
