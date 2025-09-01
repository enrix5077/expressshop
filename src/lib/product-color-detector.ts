// 🎨 DETECTOR ROBUSTO DE COLORES DE PRODUCTOS
// Sistema inteligente para detectar colores reales desde variants de cualquier producto

export interface ProductColor {
  name: string;
  hexColor: string;
  stock: number;
  image?: string | null;
  sizes: string[];
}

export interface VariantData {
  color?: string;
  size?: string;
  stock?: number;
  color_image?: string;
  image?: string;
}

// Mapeo simplificado de colores básicos
const COLOR_HEX_MAP: { [key: string]: string } = {
  // Solo colores básicos más comunes
  'negro': '#1F2937', 'black': '#1F2937',
  'blanco': '#F9FAFB', 'white': '#F9FAFB', 
  'gris': '#6B7280', 'gray': '#6B7280', 'grey': '#6B7280',
  'rojo': '#EF4444', 'red': '#EF4444',
  'azul': '#3B82F6', 'blue': '#3B82F6',
  'verde': '#10B981', 'green': '#10B981',
  'amarillo': '#FCD34D', 'yellow': '#FCD34D',
  'morado': '#8B5CF6', 'purple': '#8B5CF6',
  'rosa': '#EC4899', 'pink': '#EC4899',
  'naranja': '#F97316', 'orange': '#F97316',
  'marrón': '#92400E', 'brown': '#92400E',
  'beige': '#F5F5DC', 'tan': '#F5F5DC'
};

/**
 * Convierte nombre de color a código hexadecimal
 */
export function getColorHex(colorName: string): string {
  if (!colorName) return '#94A3B8'; // Gris por defecto
  
  const normalized = colorName.toLowerCase().trim();
  
  // Búsqueda exacta primero
  if (COLOR_HEX_MAP[normalized]) {
    return COLOR_HEX_MAP[normalized];
  }
  
  // Búsqueda parcial para colores compuestos
  for (const [key, hex] of Object.entries(COLOR_HEX_MAP)) {
    if (normalized.includes(key) || key.includes(normalized)) {
      return hex;
    }
  }
  
  // Si no se encuentra, generar color basado en hash del nombre
  return generateColorFromName(colorName);
}

/**
 * Genera un color consistente basado en el hash del nombre
 */
function generateColorFromName(name: string): string {
  let hash = 0;
  for (let i = 0; i < name.length; i++) {
    const char = name.charCodeAt(i);
    hash = ((hash << 5) - hash) + char;
    hash = hash & hash; // Convertir a 32bit integer
  }
  
  // Generar colores que no sean demasiado claros ni oscuros
  const hue = Math.abs(hash) % 360;
  const saturation = 60 + (Math.abs(hash) % 40); // 60-100%
  const lightness = 35 + (Math.abs(hash) % 30); // 35-65%
  
  return hslToHex(hue, saturation, lightness);
}

/**
 * Convierte HSL a HEX
 */
function hslToHex(h: number, s: number, l: number): string {
  l /= 100;
  const a = s * Math.min(l, 1 - l) / 100;
  const f = (n: number) => {
    const k = (n + h / 30) % 12;
    const color = l - a * Math.max(Math.min(k - 3, 9 - k, 1), -1);
    return Math.round(255 * color).toString(16).padStart(2, '0');
  };
  return `#${f(0)}${f(8)}${f(4)}`;
}

/**
 * Detecta colores desde variants del producto
 */
export function detectColorsFromVariants(variants: VariantData[]): ProductColor[] {
  if (!variants || !Array.isArray(variants) || variants.length === 0) {
    return [];
  }

  const colorMap = new Map<string, ProductColor>();
  
  variants.forEach((variant: VariantData) => {
    const colorName = variant.color || 'Sin especificar';
    const size = variant.size || 'Única';
    const stock = variant.stock || 0;
    const colorImage = variant.color_image || variant.image || null;
    
    if (colorMap.has(colorName)) {
      // Agregar size y stock al color existente
      const existing = colorMap.get(colorName)!;
      existing.stock += stock;
      if (!existing.sizes.includes(size)) {
        existing.sizes.push(size);
      }
      // Usar imagen si no tenía una
      if (!existing.image && colorImage) {
        existing.image = colorImage;
      }
    } else {
      // Crear nuevo color
      colorMap.set(colorName, {
        name: colorName,
        hexColor: getColorHex(colorName),
        stock: stock,
        image: colorImage,
        sizes: [size]
      });
    }
  });
  
  return Array.from(colorMap.values());
}

/**
 * Detecta colores desde formato legacy
 */
export function detectColorsFromLegacy(colors: any[]): ProductColor[] {
  if (!colors || !Array.isArray(colors) || colors.length === 0) {
    return [];
  }

  return colors.map((color: any) => ({
    name: color.name || color.color || 'Color',
    hexColor: getColorHex(color.name || color.color || ''),
    stock: color.stock || 0,
    image: color.image || null,
    sizes: color.sizes || ['S', 'M', 'L']
  }));
}

/**
 * Genera colores fallback inteligentes basados en el producto
 */
export function generateFallbackColors(product: any): ProductColor[] {
  // Intentar extraer información del nombre del producto
  const productName = product.name?.toLowerCase() || '';
  const category = product.category?.toLowerCase() || '';
  
  // Buscar colores mencionados en el nombre
  const mentionedColors = [];
  for (const [colorName, hexColor] of Object.entries(COLOR_HEX_MAP)) {
    if (productName.includes(colorName) || category.includes(colorName)) {
      mentionedColors.push({
        name: colorName.charAt(0).toUpperCase() + colorName.slice(1),
        hexColor: hexColor,
        stock: product.stock || 1,
        image: product.image_url || null,
        sizes: ['S', 'M', 'L']
      });
    }
  }
  
  if (mentionedColors.length > 0) {
    return mentionedColors;
  }
  
  // Fallback basado en categoría
  const categoryColors = getCategoryDefaultColors(category);
  if (categoryColors.length > 0) {
    return categoryColors.map(color => ({
      name: color.name || 'Color disponible',
      hexColor: color.hexColor || '#6B7280',
      stock: product.stock || 1,
      image: product.image_url || null,
      sizes: ['S', 'M', 'L']
    }));
  }
  
  // Último fallback: color neutro
  return [{
    name: 'Color disponible',
    hexColor: '#6B7280', // Gris neutro
    stock: product.stock || 1,
    image: product.image_url || null,
    sizes: ['S', 'M', 'L']
  }];
}

/**
 * Colores por defecto según categoría
 */
function getCategoryDefaultColors(category: string): Partial<ProductColor>[] {
  const categoryMap: { [key: string]: Partial<ProductColor>[] } = {
    'ropa': [
      { name: 'Negro', hexColor: '#1F2937' },
      { name: 'Blanco', hexColor: '#F9FAFB' },
      { name: 'Gris', hexColor: '#6B7280' }
    ],
    'zapatos': [
      { name: 'Negro', hexColor: '#1F2937' },
      { name: 'Marrón', hexColor: '#92400E' },
      { name: 'Blanco', hexColor: '#F9FAFB' }
    ],
    'accesorios': [
      { name: 'Dorado', hexColor: '#F59E0B' },
      { name: 'Plata', hexColor: '#9CA3AF' },
      { name: 'Negro', hexColor: '#1F2937' }
    ],
    'tecnología': [
      { name: 'Negro', hexColor: '#1F2937' },
      { name: 'Blanco', hexColor: '#F9FAFB' },
      { name: 'Gris espacial', hexColor: '#374151' }
    ]
  };
  
  // Buscar por coincidencia parcial
  for (const [key, colors] of Object.entries(categoryMap)) {
    if (category.includes(key)) {
      return colors;
    }
  }
  
  return [];
}
