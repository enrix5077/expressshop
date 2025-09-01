import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ShoppingCart, ChevronLeft, ChevronRight, Minus, Plus, X, Heart, Star, User, MessageCircle, Phone, MapPin, Clock, Mail } from 'lucide-react'
import { processUserColors, createSimpleFallback, SimpleProductColor, generateColorFromText } from '@/lib/simple-color-input';

interface WholesalePrice {
  min_quantity: number
  max_quantity: number | null
  price: number
}

// Importar todos los renderers profesionales
import { SinglePageModernRenderer } from './SinglePageModernRenderer'
import { BrandExperienceRenderer } from './BrandExperienceRenderer'
import { MinimalLuxuryRenderer } from './MinimalLuxuryRenderer'
import { MarketplaceStyleRenderer } from './MarketplaceStyleRenderer'
import { CatalogProfessionalRenderer } from './CatalogProfessionalRenderer'
import { MobileFirstAppRenderer } from './MobileFirstAppRenderer'
import { ImmersiveFullscreenRenderer } from './ImmersiveFullscreenRenderer'
import { StoryTellingRenderer } from './StoryTellingRenderer'
import { MultiColumnGridRenderer } from './MultiColumnGridRenderer'
import { PortfolioShowcaseRenderer } from './PortfolioShowcaseRenderer'
import ProceduralRenderer from './ProceduralRenderer'

interface RealProduct {
  id: number
  name: string
  description: string
  price: number
  category: string
  stock: number
  image_url: string
  images: string[]
  variants: any[]
  colors?: any[]
}

interface StoreData {
  id: string
  business_info: any
  schema: any
  enriched_products: any[]
}

interface TemplateRendererProps {
  store: StoreData
  selectedTemplate: string
  liveText?: Record<string, string>
  editMode?: boolean
  onTextEdit?: (id: string, text: string) => void
  onCartAdd?: (product: any) => void
}

export function TemplateRenderer({ 
  store, 
  liveText = {},
  editMode = false, 
  onTextEdit = () => {}, 
  selectedTemplate, 
  onCartAdd = () => {} 
}: TemplateRendererProps) {
  
  // ESTADO PARA PRODUCTOS REALES DE SUPABASE
  const [realProducts, setRealProducts] = useState<RealProduct[]>([])
  const [productsLoading, setProductsLoading] = useState(true)
  
  // CARGAR PRODUCTOS REALES DEL DASHBOARD FILTRADOS POR USUARIO
  useEffect(() => {
    const loadRealProducts = async () => {
      try {
        console.log('🔄 CARGANDO PRODUCTOS REALES DEL USUARIO ACTUAL...')
        setProductsLoading(true)
        
        // Usar productos del store pasado como prop (ya filtrados)
        if (store?.enriched_products && store.enriched_products.length > 0) {
          console.log('✅ USANDO PRODUCTOS DEL STORE (YA FILTRADOS):', store.enriched_products.length)
          setRealProducts(store.enriched_products)
        } else {
          console.log('⚠️ NO HAY PRODUCTOS EN STORE, cargando productos vacíos')
          setRealProducts([])
        }
      } catch (error) {
        console.error('❌ ERROR CARGANDO PRODUCTOS:', error)
        setRealProducts([])
      } finally {
        setProductsLoading(false)
      }
    }
    
    loadRealProducts()
  }, [store?.enriched_products])
  
  // Estados para modal de producto
  const [selectedProduct, setSelectedProduct] = useState<any>(null);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [quantity, setQuantity] = useState(1);
  
  // Estados para variantes
  const [selectedColor, setSelectedColor] = useState<string>('');
  const [selectedSize, setSelectedSize] = useState<string>('');
  const [availableStock, setAvailableStock] = useState<number>(0);

  // Función para abrir modal y resetear variantes
  const openProductModal = (product: any) => {
    console.log('🔍 ABRIENDO MODAL PARA PRODUCTO:', product.name);
    console.log('📦 PRODUCTO COMPLETO:', product);
    console.log('🎨 VARIANTS DEL PRODUCTO:', product.variants);
    console.log('🔬 DIAGNÓSTICO VARIANTS:');
    console.log('   - Existe variants:', !!product.variants);
    console.log('   - Tipo de variants:', typeof product.variants);
    console.log('   - Es array variants:', Array.isArray(product.variants));
    console.log('   - Length variants:', product.variants?.length);
    console.log('   - Variants JSON:', JSON.stringify(product.variants, null, 2));
    setSelectedProduct(product);
    setCurrentImageIndex(0);
    setQuantity(1);
    setSelectedColor('');
    setSelectedSize('');
    setAvailableStock(product.stock || 0);
  };

  // Función para cerrar modal
  const closeProductModal = () => {
    setSelectedProduct(null);
    setSelectedColor('');
    setSelectedSize('');
    setAvailableStock(0);
  };

  // Función para calcular precio según cantidad
  const calculatePrice = (product: any, qty: number) => {
    if (!product.enable_wholesale || !product.wholesale_prices || product.wholesale_prices.length === 0) {
      return product.price;
    }

    // Encontrar el nivel de precio apropiado
    for (const level of product.wholesale_prices) {
      const withinMin = qty >= level.min_quantity;
      const withinMax = level.max_quantity === null || qty <= level.max_quantity;
      
      if (withinMin && withinMax) {
        return level.price;
      }
    }

    return product.price; // Precio por defecto si no hay nivel apropiado
  };

  // Función para obtener el siguiente descuento disponible
  const getNextDiscount = (product: any, qty: number) => {
    if (!product.enable_wholesale || !product.wholesale_prices || product.wholesale_prices.length === 0) {
      return null;
    }

    const nextLevel = product.wholesale_prices.find((level: WholesalePrice) => 
      qty < level.min_quantity
    );

    return nextLevel;
  };
  
  const layoutType = store?.schema?.templateConfig?.layout || 'single-page-modern'
  
  console.log('🎨 Renderizando template:', layoutType, store?.schema?.templateConfig)
  
  // 🎯 RENDERER CONDICIONAL SEGÚN MODO DE RENDIMIENTO
  const industry = store?.business_info?.industry?.toLowerCase() || 'gaming'
  const performanceMode = store?.business_info?.performanceMode || 'premium'
  console.log('🔥 MODO RENDIMIENTO:', performanceMode, 'INDUSTRIA:', industry)
  
  // MODO LITE (Optimizado para conexiones lentas)
  if (performanceMode === 'lite') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 to-slate-800">
        {/* HEADER SIMPLE */}
        <header className="bg-black/50 border-b border-white/10 sticky top-0 z-50">
          <div className="max-w-7xl mx-auto px-6 py-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-500 rounded-lg flex items-center justify-center">
                  <span className="text-xl">🎮</span>
                </div>
                <div>
                  <h1 className="text-2xl font-bold text-white">
                    {store?.business_info?.name || 'TIENDA'}
                  </h1>
                  <p className="text-sm text-gray-300">{store?.business_info?.description}</p>
                </div>
              </div>
              <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-medium transition-colors">
                🛒 Carrito
              </button>
            </div>
          </div>
        </header>

        {/* HERO SIMPLE */}
        <section className="py-8 bg-gradient-to-r from-blue-600/20 to-purple-600/20">
          <div className="max-w-7xl mx-auto px-6 text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-3">
              PRODUCTOS PREMIUM
            </h2>
            <p className="text-lg text-gray-300">Los mejores productos al mejor precio</p>
          </div>
        </section>

        {/* PRODUCTOS SIMPLE */}
        <main className="max-w-7xl mx-auto px-6 py-8">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {(realProducts.length > 0 ? realProducts : store?.enriched_products || []).map((product: any, index: number) => {
              // 🔥 USANDO PRODUCTOS REALES DEL DASHBOARD
              console.log('🔍 REAL PRODUCT: Producto desde dashboard:', product);
              
              // Detectar imagen real del dashboard
              let realImageUrl = null;
              if (product.image_url && !product.image_url.includes('unsplash') && !product.image_url.includes('placeholder')) {
                realImageUrl = product.image_url;
              } else if (product.images && product.images[0] && !product.images[0].includes('unsplash')) {
                realImageUrl = product.images[0];
              }
              
              console.log('📸 LITE: Imagen real detectada:', realImageUrl);
              
              return (
              <div 
                key={index} 
                className="bg-white/5 rounded-lg p-4 border border-white/10 hover:border-blue-400/50 transition-all hover:scale-105 cursor-pointer"
                onClick={() => openProductModal(product)}
              >
                
                {/* IMAGEN SIMPLE LITE - SOLO REALES */}
                <div className="relative h-32 md:h-48 mb-4 rounded-lg overflow-hidden bg-gray-800">
                  {realImageUrl ? (
                    <img
                      src={realImageUrl}
                      alt={product.name}
                      className="w-full h-full object-cover"
                      loading="eager"
                      onLoad={(e) => {
                        console.log('✅ LITE: Imagen real cargada:', product.name);
                      }}
                      onError={(e) => {
                        console.log('❌ LITE: Error imagen real:', product.name);
                        // Fallback a emoji para Venezuela
                        const target = e.target as HTMLImageElement;
                        target.style.display = 'none';
                        const parent = target.parentElement;
                        if (parent && !parent.querySelector('.emoji-fallback')) {
                          const emojiDiv = document.createElement('div');
                          emojiDiv.className = 'emoji-fallback w-full h-full flex items-center justify-center bg-gradient-to-br from-blue-600 to-purple-600';
                          emojiDiv.innerHTML = `
                            <div class="text-center text-white">
                              <div class="text-4xl mb-2">🎮</div>
                              <div class="text-sm font-medium">${product.name}</div>
                            </div>
                          `;
                          parent.appendChild(emojiDiv);
                        }
                      }}
                    />
                  ) : (
                    /* Sin imagen real = Emoji directo para Venezuela */
                    <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-blue-600 to-purple-600">
                      <div className="text-center text-white">
                        <div className="text-4xl mb-2">🎮</div>
                        <div className="text-sm font-medium">{product.name}</div>
                      </div>
                    </div>
                  )}
                </div>

                {/* CONTENIDO SIMPLE */}
                <div>
                  <h3 className="text-white font-semibold text-sm md:text-base mb-2 line-clamp-2">
                    {product.name}
                  </h3>
                  
                  <div className="flex items-center mb-3">
                    <div className="flex text-yellow-400 text-xs">
                      {'⭐'.repeat(5)}
                    </div>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <span className="text-blue-400 font-bold text-lg">
                      ${product.price}
                    </span>
                    <button className="bg-blue-600 hover:bg-blue-700 text-white px-3 py-1 rounded text-sm transition-colors">
                      Agregar
                    </button>
                  </div>
                </div>
              </div>
            );
            })}
          </div>
        </main>

        {/* FOOTER SIMPLE */}
        <footer className="bg-black/50 border-t border-white/10 mt-8">
          <div className="max-w-7xl mx-auto px-6 py-6">
            <div className="text-center">
              <h3 className="text-lg font-bold text-white mb-2">
                {store?.business_info?.name || 'Mi Tienda'}
              </h3>
              <p className="text-gray-300 mb-4">Tu tienda de confianza</p>
              <div className="flex justify-center space-x-3">
                <button className="bg-gray-700 hover:bg-gray-600 text-white px-3 py-2 rounded text-sm transition-colors">
                  📞 Contacto
                </button>
                <button className="bg-green-600 hover:bg-green-700 text-white px-3 py-2 rounded text-sm transition-colors">
                  📱 WhatsApp
                </button>
              </div>
            </div>
          </div>
        </footer>

        {/* 🔥 MODAL FULL-SCREEN MODO LITE - CSS PURO */}
        {selectedProduct && (
          <div 
            className="fixed inset-0 bg-black/90 z-[9999] flex items-center justify-center p-4 transition-opacity duration-300"
            onClick={(e) => {
              if (e.target === e.currentTarget) closeProductModal();
            }}
            style={{
              animation: 'fadeIn 0.3s ease-out'
            }}
          >
            <div 
              className="bg-white rounded-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto transform transition-all duration-300"
              style={{
                animation: 'scaleIn 0.3s ease-out'
              }}
            >
              {/* HEADER CON BOTÓN CERRAR */}
              <div className="sticky top-0 bg-white border-b border-gray-200 p-4 flex justify-between items-center">
                <h2 className="text-2xl font-bold text-gray-900">
                  {selectedProduct.name}
                </h2>
                <button 
                  onClick={() => closeProductModal()}
                  className="w-10 h-10 bg-red-100 hover:bg-red-200 rounded-full flex items-center justify-center transition-colors"
                >
                  <span className="text-2xl text-red-600">×</span>
                </button>
              </div>

              {/* CARRUSEL DE IMÁGENES LITE */}
              <div className="relative">
                <div className="h-96 bg-gradient-to-br from-gray-100 to-gray-200 flex items-center justify-center relative overflow-hidden rounded-lg">
                  {/* Imagen actual */}
                  {(() => {
                    console.log('🔍 MODAL: Producto seleccionado:', selectedProduct);
                    console.log('🔍 MODAL: image_url:', selectedProduct.image_url);
                    console.log('🔍 MODAL: images array:', selectedProduct.images);
                    console.log('🔍 MODAL: stock field:', selectedProduct.stock);
                    console.log('🔍 MODAL: ALL FIELDS:', Object.keys(selectedProduct));
                    console.log('🔍 MODAL: TODAS LAS PROPIEDADES:', JSON.stringify(selectedProduct, null, 2));
                    
                    const images: string[] = [];
                    
                    // Agregar imagen principal
                    if (selectedProduct.image_url && !selectedProduct.image_url.includes('unsplash')) {
                      images.push(selectedProduct.image_url);
                      console.log('✅ MODAL: Agregada imagen principal:', selectedProduct.image_url);
                    }
                    
                    // Agregar imágenes adicionales
                    if (selectedProduct.images && Array.isArray(selectedProduct.images)) {
                      selectedProduct.images.forEach((img: string, index: number) => {
                        console.log(`🔍 MODAL: Revisando imagen ${index}:`, img);
                        if (img && !img.includes('unsplash') && !img.includes('placeholder') && !images.includes(img)) {
                          images.push(img);
                          console.log('✅ MODAL: Agregada imagen adicional:', img);
                        } else {
                          console.log('❌ MODAL: Imagen rechazada:', img, 'Razón:', 
                            !img ? 'vacía' : 
                            img.includes('unsplash') ? 'unsplash' : 
                            img.includes('placeholder') ? 'placeholder' : 
                            images.includes(img) ? 'duplicada' : 'otra'
                          );
                        }
                      });
                    }
                    
                    console.log('📸 MODAL: Total imágenes finales:', images.length, images);
                    
                    return images.length > 0 ? (
                      <img
                        src={images[currentImageIndex] || images[0]}
                        alt={selectedProduct.name}
                        className="w-full h-full object-contain transition-all duration-300"
                        onError={(e) => {
                          const target = e.target as HTMLImageElement;
                          target.style.display = 'none';
                          const parent = target.parentElement;
                          if (parent && !parent.querySelector('.emoji-fallback-modal')) {
                            parent.innerHTML = `
                              <div class="emoji-fallback-modal w-full h-full flex items-center justify-center">
                                <div class="text-center text-white">
                                  <div class="text-6xl mb-4">🎮</div>
                                  <div class="text-xl font-medium">${selectedProduct.name}</div>
                                </div>
                              </div>
                            `;
                          }
                        }}
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center">
                        <div className="text-center text-white">
                          <div className="text-6xl mb-4">🎮</div>
                          <div className="text-xl font-medium">{selectedProduct.name}</div>
                        </div>
                      </div>
                    );
                  })()}

                  {/* Navegación del carrusel */}
                  {(() => {
                    const images: string[] = [];
                    if (selectedProduct.image_url && !selectedProduct.image_url.includes('unsplash')) {
                      images.push(selectedProduct.image_url);
                    }
                    if (selectedProduct.images && Array.isArray(selectedProduct.images)) {
                      selectedProduct.images.forEach((img: string) => {
                        if (!img.includes('unsplash') && !images.includes(img)) {
                          images.push(img);
                        }
                      });
                    }
                    
                    return images.length > 1 && (
                      <>
                        <button 
                          onClick={() => setCurrentImageIndex(prev => prev > 0 ? prev - 1 : images.length - 1)}
                          className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-black/50 hover:bg-black/70 rounded-full flex items-center justify-center transition-all"
                        >
                          <span className="text-white text-2xl">‹</span>
                        </button>
                        <button 
                          onClick={() => setCurrentImageIndex(prev => prev < images.length - 1 ? prev + 1 : 0)}
                          className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-black/50 hover:bg-black/70 rounded-full flex items-center justify-center transition-all"
                        >
                          <span className="text-white text-2xl">›</span>
                        </button>
                      </>
                    );
                  })()}
                </div>

                {/* Indicadores de imagen */}
                {(() => {
                  const images: string[] = [];
                  if (selectedProduct.image_url && !selectedProduct.image_url.includes('unsplash')) {
                    images.push(selectedProduct.image_url);
                  }
                  if (selectedProduct.images && Array.isArray(selectedProduct.images)) {
                    selectedProduct.images.forEach((img: string) => {
                      if (!img.includes('unsplash') && !images.includes(img)) {
                        images.push(img);
                      }
                    });
                  }
                  
                  return images.length > 1 && (
                    <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex items-center space-x-3 bg-black/70 px-4 py-2 rounded-full">
                      <span className="text-white text-sm font-medium">
                        {currentImageIndex + 1} / {images.length}
                      </span>
                      <div className="flex space-x-2">
                        {images.map((_: any, index: number) => (
                          <button
                            key={index}
                            onClick={() => setCurrentImageIndex(index)}
                            className={`w-2 h-2 rounded-full transition-all ${
                              currentImageIndex === index ? 'bg-white' : 'bg-white/50'
                            }`}
                          />
                        ))}
                      </div>
                    </div>
                  );
                })()}
              </div>

              {/* CONTENIDO DEL PRODUCTO */}
              <div className="p-6 space-y-6">
                
                {/* SELECTOR DE COLORES DESDE DASHBOARD REAL */}
                {(() => {
                  console.log('🎨 REAL DASHBOARD COLORS: Producto completo:', selectedProduct);
                  
                  // Usar interface simple
                  type RealColorOption = SimpleProductColor;
                  
                  // La función getColorHex ahora viene del product-color-detector
                  
                  let realColorsFromDashboard: RealColorOption[] = [];
                  
                  // SISTEMA SIMPLE: EL USUARIO ESCRIBE SU COLOR
                  console.log('🎨 SISTEMA SIMPLE: Usuario escribe el color que quiere');
                  console.log('📦 Producto:', selectedProduct.name);
                  console.log('🔬 Variants raw:', selectedProduct.variants);
                  
                  // Manejar casos donde variants viene como string JSON desde Supabase
                  let variants = selectedProduct.variants;
                  if (typeof variants === 'string') {
                    try {
                      variants = JSON.parse(variants);
                      console.log('🔄 Variants parseado desde string JSON:', variants);
                    } catch (e) {
                      console.log('❌ Error parseando variants JSON:', (e as Error).message);
                      variants = null;
                    }
                  }
                  
                  // NUEVO FORMATO: {enabled: true, colors: [...], sizes: [...]}
                  if (variants && variants.enabled && variants.colors && Array.isArray(variants.colors) && variants.colors.length > 0) {
                    console.log('✅ PROCESANDO COLORES DEL NUEVO FORMATO');
                    console.log('🎨 Colores encontrados:', variants.colors);
                    realColorsFromDashboard = variants.colors.map((colorName: string) => ({
                      name: colorName,
                      hex: generateColorFromText(colorName)
                    }));
                    console.log('✅ COLORES PROCESADOS:', realColorsFromDashboard);
                  }
                  // FORMATO LEGACY: Array de objetos variants
                  else if (variants && Array.isArray(variants) && variants.length > 0) {
                    console.log('✅ PROCESANDO FORMATO LEGACY');
                    realColorsFromDashboard = processUserColors(variants);
                    console.log('✅ COLORES LEGACY PROCESADOS:', realColorsFromDashboard);
                  }
                  // Fallback simple si no hay variants
                  else {
                    console.log('🎯 CREANDO COLOR SIMPLE POR DEFECTO');
                    realColorsFromDashboard = createSimpleFallback(selectedProduct);
                    console.log('✅ COLOR POR DEFECTO CREADO:', realColorsFromDashboard);
                  }
                  
                  return realColorsFromDashboard.length > 0 && (
                    <div className="bg-white border border-gray-200 rounded-lg p-4 mb-4">
                      <div className="flex items-center mb-3">
                        <span className="text-sm font-medium text-gray-700 mr-3">Color:</span>
                        <span className="text-sm text-gray-500">{selectedColor || realColorsFromDashboard[0]?.name}</span>
                      </div>
                      
                      <div className="flex flex-wrap gap-3">
                        {realColorsFromDashboard.map((color, index) => (
                          <div key={index} className="flex flex-col items-center">
                            <button
                              onClick={() => {
                                setSelectedColor(color.name);
                                // Cambiar imagen si el color tiene imagen específica
                                if (color.image) {
                                  // Aquí podrías cambiar la imagen principal si tienes esa funcionalidad
                                  console.log('🖼️ Cambiando a imagen de color:', color.image);
                                }
                              }}
                              className={`w-12 h-12 rounded-full border-4 transition-all duration-200 ${
                                (selectedColor || realColorsFromDashboard[0]?.name) === color.name
                                  ? 'border-gray-900 shadow-lg scale-110'
                                  : 'border-gray-300 hover:border-gray-500'
                              }`}
                              style={{ backgroundColor: color.hexColor }}
                              title={`${color.name} (${color.stock} disponibles)`}
                            />
                            <span className="text-xs text-gray-600 mt-1 text-center max-w-16 truncate">
                              {color.name}
                            </span>
                            <span className="text-xs text-gray-400">
                              {color.stock} disp.
                            </span>
                            {color.image && (
                              <div className="text-xs text-green-500 mt-1">📸</div>
                            )}
                          </div>
                        ))}
                      </div>
                    </div>
                  );
                })()}

                {/* SELECTOR DE TALLAS DINÁMICO */}
                {(() => {
                  console.log('📏 TALLAS: Evaluando tallas disponibles...');
                  
                  interface SizeOption {
                    name: string;
                    stock: number;
                    priceAdjustment: number;
                    available: boolean;
                  }
                  
                  interface ColorOption {
                    name: string;
                    hexColor: string;
                    stock: number;
                    sizes: string[];
                  }
                  
                  let sizesAvailable: SizeOption[] = [];
                  
                  // Primero obtener colores disponibles
                  const colorsForTallas: ColorOption[] = [];
                  if (selectedProduct.variants && Array.isArray(selectedProduct.variants) && selectedProduct.variants.length > 0) {
                    const colorMap = new Map<string, ColorOption>();
                    selectedProduct.variants.forEach((variant: any) => {
                      const colorName = variant.color || 'Sin color';
                      if (!colorMap.has(colorName)) {
                        colorMap.set(colorName, {
                          name: colorName,
                          hexColor: '',
                          stock: 0,
                          sizes: []
                        });
                      }
                    });
                    colorsForTallas.push(...Array.from(colorMap.values()));
                  }
                  
                  const currentColor = selectedColor || (colorsForTallas.length > 0 ? colorsForTallas[0].name : '');
                  
                  // OBTENER TALLAS PARA EL COLOR SELECCIONADO
                  if (selectedProduct.variants && Array.isArray(selectedProduct.variants) && selectedProduct.variants.length > 0) {
                    console.log('📏 TALLAS: Filtrando por color:', currentColor);
                    
                    const sizeMap = new Map<string, SizeOption>();
                    
                    // Filtrar variantes por color seleccionado
                    const variantsForColor = selectedProduct.variants.filter((variant: any) => 
                      variant.color === currentColor
                    );
                    
                    console.log('📏 TALLAS: Variantes para color actual:', variantsForColor);
                    
                    variantsForColor.forEach((variant: any) => {
                      const sizeName = variant.size || 'Única';
                      const stock = variant.stock || 0;
                      
                      if (sizeMap.has(sizeName)) {
                        const existing = sizeMap.get(sizeName)!;
                        existing.stock += stock;
                      } else {
                        sizeMap.set(sizeName, {
                          name: sizeName,
                          stock: stock,
                          priceAdjustment: variant.price_adjustment || 0,
                          available: stock > 0
                        });
                      }
                    });
                    
                    sizesAvailable = Array.from(sizeMap.values());
                    console.log('📏 TALLAS: Procesadas para el color:', sizesAvailable);
                    
                  } else {
                    console.log('📏 TALLAS: Generando tallas por defecto');
                    sizesAvailable = [
                      { name: 'S', stock: 3, priceAdjustment: 0, available: true },
                      { name: 'M', stock: 5, priceAdjustment: 0, available: true },
                      { name: 'L', stock: 2, priceAdjustment: 0, available: true }
                    ];
                  }
                  
                  return sizesAvailable.length > 0 && (
                    <div className="bg-white border border-gray-200 rounded-lg p-4 mb-4">
                      <div className="flex items-center mb-3">
                        <span className="text-sm font-medium text-gray-700 mr-3">Talla:</span>
                        <span className="text-sm text-gray-500">{selectedSize || 'Seleccionar talla'}</span>
                      </div>
                      
                      <div className="grid grid-cols-4 gap-2 max-w-md">
                        {sizesAvailable.map((size, index) => (
                          <button
                            key={index}
                            onClick={() => setSelectedSize(size.name)}
                            disabled={!size.available}
                            className={`
                              px-3 py-2 text-sm font-medium border-2 rounded-md transition-all duration-200
                              ${selectedSize === size.name
                                ? 'border-gray-900 bg-gray-900 text-white'
                                : size.available
                                  ? 'border-gray-300 bg-white text-gray-700 hover:border-gray-500'
                                  : 'border-gray-200 bg-gray-100 text-gray-400 cursor-not-allowed'
                              }
                            `}
                            title={`${size.name} - ${size.stock} disponibles`}
                          >
                            <div className="text-center">
                              {size.name}
                              {!size.available && (
                                <div className="text-xs text-gray-400 mt-1">Agotado</div>
                              )}
                              {size.available && size.stock <= 2 && (
                                <div className="text-xs text-orange-500 mt-1">¡Últimos!</div>
                              )}
                            </div>
                          </button>
                        ))}
                      </div>
                    </div>
                  );
                })()}

                {/* SELECTOR DE CANTIDAD */}
                <div className="bg-gray-50 rounded-xl p-4 mb-4">
                  <label className="block text-sm font-medium text-gray-700 mb-2">Cantidad deseada</label>
                  <div className="flex items-center justify-center">
                    <input
                      type="number"
                      min="1"
                      value={quantity}
                      onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value) || 1))}
                      className="w-32 text-center text-2xl font-bold py-3 px-4 border-2 border-gray-300 rounded-lg focus:border-blue-500 focus:outline-none"
                      placeholder="1"
                    />
                  </div>
                  <p className="text-xs text-gray-500 text-center mt-2">Ingresa la cantidad que deseas comprar</p>
                </div>

                {/* TABLA DE PRECIOS MAYORISTAS */}
                {selectedProduct.enable_wholesale && selectedProduct.wholesale_prices && selectedProduct.wholesale_prices.length > 0 && (
                  <div className="bg-gradient-to-r from-green-50 to-blue-50 border border-green-200 rounded-xl p-4 mb-4">
                    <h4 className="font-semibold text-green-800 mb-3 text-center">💼 Precios Especiales por Mayor</h4>
                    <div className="space-y-2">
                      {/* Precio normal */}
                      <div className="flex justify-between items-center bg-white rounded-lg px-3 py-2">
                        <span className="text-sm font-medium">1 - {selectedProduct.wholesale_prices[0]?.min_quantity - 1} unidades</span>
                        <span className="font-bold text-gray-700">${selectedProduct.price}</span>
                      </div>
                      
                      {/* Precios mayoristas */}
                      {selectedProduct.wholesale_prices.map((level: WholesalePrice, index: number) => {
                        const isActive = quantity >= level.min_quantity && (level.max_quantity === null || quantity <= level.max_quantity);
                        return (
                          <div 
                            key={index} 
                            className={`flex justify-between items-center rounded-lg px-3 py-2 ${
                              isActive ? 'bg-green-100 border-2 border-green-400' : 'bg-white'
                            }`}
                          >
                            <span className={`text-sm font-medium ${isActive ? 'text-green-800' : 'text-gray-600'}`}>
                              {level.min_quantity}{level.max_quantity ? ` - ${level.max_quantity}` : '+'} unidades
                              {isActive && ' ✅ ACTIVO'}
                            </span>
                            <span className={`font-bold ${isActive ? 'text-green-700' : 'text-gray-700'}`}>
                              ${level.price}
                            </span>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}


                {/* PRECIO DINÁMICO */}
                <div className="text-center py-4 bg-gradient-to-r from-blue-500/10 to-purple-500/10 rounded-xl mb-4">
                  <div className="text-4xl font-bold text-blue-600 mb-2">
                    ${calculatePrice(selectedProduct, quantity)}
                  </div>
                  <div className="text-sm text-gray-600">
                    {quantity > 1 ? `Precio por unidad (${quantity} unidades)` : 'Precio por unidad'}
                  </div>
                  
                  {/* Mostrar descuento si aplica */}
                  {selectedProduct.enable_wholesale && calculatePrice(selectedProduct, quantity) < selectedProduct.price && (
                    <div className="mt-2 bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm inline-block">
                      💰 Descuento mayorista aplicado: -${(selectedProduct.price - calculatePrice(selectedProduct, quantity)).toFixed(2)} por unidad
                    </div>
                  )}

                  {/* Mostrar siguiente descuento disponible */}
                  {(() => {
                    const nextDiscount = getNextDiscount(selectedProduct, quantity);
                    return nextDiscount ? (
                      <div className="mt-2 bg-yellow-100 text-yellow-800 px-3 py-1 rounded-full text-sm">
                        🏷️ Compra {nextDiscount.min_quantity}+ unidades y paga solo ${nextDiscount.price} c/u
                      </div>
                    ) : null;
                  })()}
                </div>

                {/* PRECIO TOTAL */}
                {quantity > 1 && (
                  <div className="text-center py-2 bg-gray-100 rounded-lg mb-4">
                    <div className="text-lg font-semibold text-gray-800">
                      Total: ${(calculatePrice(selectedProduct, quantity) * quantity).toFixed(2)}
                    </div>
                  </div>
                )}

                {/* DESCRIPCIÓN */}
                <div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-3">
                    Descripción
                  </h3>
                  <p className="text-gray-700 leading-relaxed">
                    {selectedProduct.description || 'Producto de alta calidad disponible en nuestra tienda. Perfecto para tus necesidades.'}
                  </p>
                </div>

                {/* INFO EXTRA */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-gray-50 rounded-lg p-4">
                    <div className="text-sm text-gray-600 mb-1">Stock</div>
                    <div className={`font-semibold ${(selectedProduct.stock || 0) > 0 ? 'text-green-600' : 'text-red-600'}`}>
                      {(() => {
                        console.log('🔍 STOCK: selectedProduct.stock =', selectedProduct.stock);
                        console.log('🔍 STOCK: Producto completo =', selectedProduct);
                        return (selectedProduct.stock || 0) > 0 
                          ? `✅ ${selectedProduct.stock || 0} disponibles` 
                          : '❌ Sin stock';
                      })()}
                    </div>
                  </div>
                  <div className="bg-gray-50 rounded-lg p-4">
                    <div className="text-sm text-gray-600 mb-1">Calificación</div>
                    <div className="flex items-center">
                      <span className="text-yellow-400 mr-1">★★★★★</span>
                      <span className="text-sm text-gray-600">(4.8)</span>
                    </div>
                  </div>
                </div>

                {/* BOTÓN AGREGAR AL CARRITO */}
                <div className="pt-4">
                  <button 
                    onClick={() => {
                      // Agregar producto con cantidad y precio calculado
                      const productWithQuantity = {
                        ...selectedProduct,
                        quantity: quantity,
                        unitPrice: calculatePrice(selectedProduct, quantity),
                        totalPrice: calculatePrice(selectedProduct, quantity) * quantity
                      };
                      onCartAdd?.(productWithQuantity);
                      closeProductModal();
                    }}
                    className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white py-4 px-6 rounded-xl font-bold text-lg transition-all transform hover:scale-105"
                  >
                    🛒 Agregar {quantity > 1 ? `${quantity} unidades` : ''} al Carrito
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* CSS PARA ANIMACIONES LITE */}
        <style jsx>{`
          @keyframes fadeIn {
            from { opacity: 0; }
            to { opacity: 1; }
          }
          
          @keyframes scaleIn {
            from {
              opacity: 0;
              transform: scale(0.9) translateY(20px);
            }
            to {
              opacity: 1;
              transform: scale(1) translateY(0);
            }
          }
        `}</style>
      </div>
    )
  }
  
  // MODO PREMIUM (Diseño completo con texturas)
  return (
    <div className="min-h-screen relative overflow-hidden" style={{
      background: `
        radial-gradient(circle at 20% 50%, rgba(120, 119, 198, 0.3) 0%, transparent 50%),
        radial-gradient(circle at 80% 20%, rgba(255, 119, 198, 0.3) 0%, transparent 50%),
        radial-gradient(circle at 40% 80%, rgba(119, 198, 255, 0.3) 0%, transparent 50%),
        linear-gradient(135deg, #0f0f23 0%, #1a103d 25%, #2d1b69 50%, #3b2f7a 75%, #1a103d 100%)
      `
    }}>
      {/* Texturas CSS */}
      <div className="absolute inset-0 opacity-20" style={{
        backgroundImage: `
          radial-gradient(circle at 25% 25%, #ffffff 1px, transparent 1px),
          radial-gradient(circle at 75% 75%, #ffffff 1px, transparent 1px)
        `,
        backgroundSize: '50px 50px, 80px 80px'
      }}></div>
      
      {/* HEADER ULTRA PREMIUM CON TEXTURAS */}
      <header className="relative sticky top-0 z-50" style={{
        background: `
          linear-gradient(135deg, rgba(0,0,0,0.8) 0%, rgba(30,20,60,0.9) 50%, rgba(0,0,0,0.8) 100%),
          radial-gradient(circle at 30% 30%, rgba(6, 182, 212, 0.1) 0%, transparent 70%),
          radial-gradient(circle at 70% 70%, rgba(139, 92, 246, 0.1) 0%, transparent 70%)
        `,
        backdropFilter: 'blur(20px)',
        borderBottom: '1px solid rgba(255,255,255,0.1)',
        boxShadow: '0 8px 32px rgba(0,0,0,0.3)'
      }}>
        <div className="max-w-7xl mx-auto px-6 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-gradient-to-r from-cyan-400 to-purple-500 rounded-xl flex items-center justify-center">
                <span className="text-2xl">🎮</span>
              </div>
              <div>
                <h1 className="text-3xl font-bold bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
                  {store?.business_info?.name || 'PREMIUM STORE'}
                </h1>
                <p className="text-white/60 text-sm">{store?.business_info?.description || 'Premium Gaming Store'}</p>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <button className="bg-white/10 hover:bg-white/20 backdrop-blur-sm text-white px-6 py-3 rounded-full font-medium transition-all">
                🛒 Carrito
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* HERO ULTRA PREMIUM CON TEXTURAS AVANZADAS */}
      <section className="relative py-20 overflow-hidden">
        {/* Múltiples capas de degradados y texturas */}
        <div className="absolute inset-0" style={{
          background: `
            radial-gradient(ellipse at top left, rgba(6, 182, 212, 0.15) 0%, transparent 50%),
            radial-gradient(ellipse at top right, rgba(139, 92, 246, 0.15) 0%, transparent 50%),
            radial-gradient(ellipse at bottom center, rgba(236, 72, 153, 0.1) 0%, transparent 50%),
            linear-gradient(45deg, transparent 40%, rgba(255,255,255,0.02) 50%, transparent 60%)
          `
        }}></div>
        
        {/* Textura de puntos animada */}
        <div className="absolute inset-0 opacity-30" style={{
          backgroundImage: `
            radial-gradient(circle at 20% 20%, rgba(6, 182, 212, 0.4) 1px, transparent 1px),
            radial-gradient(circle at 80% 80%, rgba(139, 92, 246, 0.4) 1px, transparent 1px),
            radial-gradient(circle at 60% 40%, rgba(236, 72, 153, 0.3) 0.5px, transparent 0.5px)
          `,
          backgroundSize: '60px 60px, 80px 80px, 40px 40px',
          animation: 'float 20s ease-in-out infinite'
        }}></div>

        <div className="relative max-w-7xl mx-auto px-6 text-center">
          <h2 className="text-6xl md:text-8xl font-black mb-8" style={{
            background: `
              linear-gradient(135deg, #ffffff 0%, #06b6d4 25%, #8b5cf6 50%, #ec4899 75%, #ffffff 100%)
            `,
            WebkitBackgroundClip: 'text',
            backgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            textShadow: '0 0 30px rgba(6, 182, 212, 0.5)'
          }}>
            PREMIUM
          </h2>
          <p className="text-2xl text-white/80 mb-12" style={{
            textShadow: '0 2px 10px rgba(0,0,0,0.5)'
          }}>Los mejores productos tech del mercado</p>
        </div>
      </section>

      {/* PRODUCTOS ULTRA PREMIUM */}
      <main className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-8">
          {(realProducts.length > 0 ? realProducts : store?.enriched_products || []).map((product: any, index: number) => (
            <div key={index} className="group relative">
              <div className="bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-xl rounded-xl md:rounded-3xl p-3 md:p-8 border border-white/20 hover:border-cyan-400/50 transition-all duration-500 hover:scale-105 hover:shadow-2xl hover:shadow-cyan-500/25">
                
                {/* IMAGEN PREMIUM RESPONSIVA */}
                <div className="relative h-32 md:h-64 mb-3 md:mb-6 rounded-xl md:rounded-2xl overflow-hidden bg-gradient-to-br from-gray-800 to-gray-900">
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent z-10"></div>
                  <img
                    src={
                      product.image_url || 
                      (product.images && product.images[0]) ||
                      `https://via.placeholder.com/400x400/6366f1/ffffff?text=${encodeURIComponent(product.name)}`
                    }
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    loading="eager"
                    onError={(e) => {
                      const target = e.target as HTMLImageElement;
                      // Solo fallback a placeholder si la imagen real falla
                      if (!target.src.includes('placeholder')) {
                        target.src = `https://via.placeholder.com/400x400/6366f1/ffffff?text=${encodeURIComponent(product.name)}`;
                      }
                    }}
                  />
                  <div className="absolute top-4 right-4 z-20">
                    <div className="bg-gradient-to-r from-cyan-500 to-purple-500 text-white px-3 py-1 rounded-full text-xs font-bold">
                      PREMIUM
                    </div>
                  </div>
                </div>

                {/* CONTENIDO PREMIUM RESPONSIVO */}
                <div className="space-y-2 md:space-y-4">
                  <h3 className="text-sm md:text-2xl font-bold text-white group-hover:text-cyan-400 transition-colors">
                    {product.name}
                  </h3>
                  
                  <p className="text-white/60 text-xs md:text-sm line-clamp-2 hidden md:block">
                    {product.description || 'Producto premium'}
                  </p>
                  
                  {/* PRECIO PREMIUM RESPONSIVO */}
                  <div className="flex items-center justify-between">
                    <div className="text-lg md:text-3xl font-black bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
                      ${product.price}
                    </div>
                    <div className="flex items-center space-x-1">
                      {[...Array(5)].map((_, i) => (
                        <span key={i} className="text-yellow-400 text-xs md:text-base">⭐</span>
                      ))}
                    </div>
                  </div>
                  
                  {/* BOTÓN PREMIUM RESPONSIVO */}
                  <button 
                    onClick={() => onCartAdd?.(product)}
                    className="w-full bg-gradient-to-r from-cyan-500 to-purple-500 hover:from-cyan-400 hover:to-purple-400 text-white font-bold py-2 md:py-4 rounded-xl md:rounded-2xl transition-all duration-300 transform hover:scale-105 hover:shadow-lg hover:shadow-cyan-500/25 text-xs md:text-base"
                  >
                    🛒 AGREGAR
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </main>

      {/* FOOTER ULTRA PREMIUM CON TEXTURAS COMPLEJAS */}
      <footer className="relative mt-20 overflow-hidden" style={{
        background: `
          radial-gradient(ellipse at bottom left, rgba(6, 182, 212, 0.2) 0%, transparent 50%),
          radial-gradient(ellipse at bottom right, rgba(139, 92, 246, 0.2) 0%, transparent 50%),
          linear-gradient(180deg, rgba(15, 15, 35, 0.95) 0%, rgba(0, 0, 0, 0.98) 100%)
        `,
        backdropFilter: 'blur(20px)',
        borderTop: '1px solid rgba(255,255,255,0.1)'
      }}>
        {/* Textura geométrica del footer */}
        <div className="absolute inset-0 opacity-20" style={{
          backgroundImage: `
            linear-gradient(45deg, transparent 40%, rgba(255,255,255,0.03) 50%, transparent 60%),
            linear-gradient(-45deg, transparent 40%, rgba(6, 182, 212, 0.03) 50%, transparent 60%)
          `,
          backgroundSize: '30px 30px, 40px 40px'
        }}></div>
        
        {/* Puntos flotantes decorativos */}
        <div className="absolute inset-0 opacity-40" style={{
          backgroundImage: `
            radial-gradient(circle at 15% 85%, rgba(139, 92, 246, 0.6) 1px, transparent 1px),
            radial-gradient(circle at 85% 15%, rgba(6, 182, 212, 0.6) 1px, transparent 1px),
            radial-gradient(circle at 50% 50%, rgba(236, 72, 153, 0.4) 0.5px, transparent 0.5px)
          `,
          backgroundSize: '120px 120px, 100px 100px, 80px 80px'
        }}></div>
        
        <div className="relative max-w-7xl mx-auto px-6 py-12">
          <div className="text-center">
            <h3 className="text-2xl font-bold mb-4" style={{
              background: `linear-gradient(135deg, #06b6d4 0%, #8b5cf6 50%, #ec4899 100%)`,
              WebkitBackgroundClip: 'text',
              backgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              textShadow: '0 0 20px rgba(139, 92, 246, 0.5)'
            }}>
              {store?.business_info?.name || 'clashconsole'}
            </h3>
            <p className="text-white/60 mb-8" style={{ textShadow: '0 1px 3px rgba(0,0,0,0.8)' }}>
              Tu destino premium para los mejores productos
            </p>
            <div className="flex justify-center space-x-6">
              <button className="relative overflow-hidden bg-white/10 hover:bg-white/20 text-white px-6 py-3 rounded-full transition-all duration-300 backdrop-blur-sm border border-white/20 hover:border-white/40 hover:scale-105" style={{
                boxShadow: '0 4px 15px rgba(0,0,0,0.2)'
              }}>
                📞 Contacto
              </button>
              <button className="relative overflow-hidden text-white px-6 py-3 rounded-full transition-all duration-300 hover:scale-105" style={{
                background: `linear-gradient(135deg, #10b981 0%, #059669 100%)`,
                boxShadow: '0 4px 15px rgba(16, 185, 129, 0.3)'
              }}>
                📱 WhatsApp
              </button>
            </div>
          </div>
        </div>
      </footer>
      
      {/* Animaciones CSS */}
      <style jsx>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          33% { transform: translateY(-10px) rotate(1deg); }
          66% { transform: translateY(-5px) rotate(-1deg); }
        }
      `}</style>
    </div>
  )

  // Seleccionar el renderer apropiado basado en el tipo de layout
  const renderTemplate = () => {
    switch (layoutType) {
      case 'procedural':
        return <ProceduralRenderer store={store} editMode={editMode} onTextEdit={onTextEdit} onCartAdd={onCartAdd} />
      
      case 'brand-experience':
        return <BrandExperienceRenderer store={store} editMode={editMode} onTextEdit={onTextEdit} onCartAdd={onCartAdd} />
      
      case 'minimal-luxury':
        return <MinimalLuxuryRenderer store={store} editMode={editMode} onTextEdit={onTextEdit} onCartAdd={onCartAdd} />
      
      case 'marketplace-style':
        return <MarketplaceStyleRenderer store={store} editMode={editMode} onTextEdit={onTextEdit} onCartAdd={onCartAdd} />
      
      case 'catalog-professional':
        return <CatalogProfessionalRenderer store={store} editMode={editMode} onTextEdit={onTextEdit} onCartAdd={onCartAdd} />
      
      case 'mobile-first-app':
        return <MobileFirstAppRenderer store={store} editMode={editMode} onTextEdit={onTextEdit} onCartAdd={onCartAdd} />
      
      case 'immersive-fullscreen':
        return <ImmersiveFullscreenRenderer store={store} editMode={editMode} onTextEdit={onTextEdit} onCartAdd={onCartAdd} />
      
      case 'storytelling':
        return <StoryTellingRenderer store={store} editMode={editMode} onTextEdit={onTextEdit} onCartAdd={onCartAdd} />
      
      case 'multi-column-grid':
        return <MultiColumnGridRenderer store={store} editMode={editMode} onTextEdit={onTextEdit} onCartAdd={onCartAdd} />
      
      case 'portfolio-showcase':
        return <PortfolioShowcaseRenderer store={store} editMode={editMode} onTextEdit={onTextEdit} onCartAdd={onCartAdd} />
      
      case 'single-page-modern':
      default:
        return <SinglePageModernRenderer store={store} editMode={editMode} onTextEdit={onTextEdit} onCartAdd={onCartAdd} />
    }
  }
  
  return renderTemplate()
}

