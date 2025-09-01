// 🎨 SISTEMA SIMPLE: Usuario escribe el color que quiere

export interface SimpleProductColor {
  name: string;
  hexColor: string;
  stock: number;
  image?: string | null;
  sizes: string[];
}

// Solo colores básicos como ejemplos/sugerencias
const BASIC_COLORS: { [key: string]: string } = {
  'negro': '#1F2937', 'black': '#1F2937',
  'blanco': '#F9FAFB', 'white': '#F9FAFB',
  'rojo': '#EF4444', 'red': '#EF4444',
  'azul': '#3B82F6', 'blue': '#3B82F6',
  'verde': '#10B981', 'green': '#10B981',
  'amarillo': '#FCD34D', 'yellow': '#FCD34D',
  'gris': '#6B7280', 'gray': '#6B7280'
};

/**
 * Convierte el texto que escribió el usuario a un color
 */
export function parseUserColor(userInput: string): string {
  if (!userInput) return '#6B7280'; // Gris por defecto
  
  const normalized = userInput.toLowerCase().trim();
  
  // Verificar si escribió un color básico conocido
  if (BASIC_COLORS[normalized]) {
    return BASIC_COLORS[normalized];
  }
  
  // Verificar si escribió un código hex válido
  if (normalized.startsWith('#') && /^#[0-9A-F]{6}$/i.test(normalized)) {
    return normalized;
  }
  
  // Si no es hex, generar color consistente basado en el texto
  return generateColorFromText(userInput);
}

/**
 * Genera un color consistente basado en cualquier texto
 */
export function generateColorFromText(text: string): string {
  // Hash simple del texto
  let hash = 0;
  for (let i = 0; i < text.length; i++) {
    const char = text.charCodeAt(i);
    hash = ((hash << 5) - hash) + char;
    hash = hash & hash;
  }
  
  // Generar HSL con valores que produzcan colores bonitos
  const hue = Math.abs(hash) % 360;
  const saturation = 60 + (Math.abs(hash) % 25); // 60-85%
  const lightness = 45 + (Math.abs(hash) % 20); // 45-65%
  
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
 * Procesa los colores que escribió el usuario en variants
 */
export function processUserColors(variants: any[]): SimpleProductColor[] {
  if (!variants || !Array.isArray(variants) || variants.length === 0) {
    return [];
  }

  const colorMap = new Map<string, SimpleProductColor>();
  
  variants.forEach((variant: any) => {
    const userColorText = variant.color || 'Sin especificar';
    const size = variant.size || 'Única';
    const stock = variant.stock || 0;
    
    if (colorMap.has(userColorText)) {
      const existing = colorMap.get(userColorText)!;
      existing.stock += stock;
      if (!existing.sizes.includes(size)) {
        existing.sizes.push(size);
      }
    } else {
      colorMap.set(userColorText, {
        name: userColorText,
        hexColor: parseUserColor(userColorText),
        stock: stock,
        image: variant.color_image || variant.image || null,
        sizes: [size]
      });
    }
  });
  
  return Array.from(colorMap.values());
}

/**
 * Fallback simple cuando no hay variants
 */
export function createSimpleFallback(product: any): SimpleProductColor[] {
  return [{
    name: 'Color disponible',
    hexColor: '#6B7280',
    stock: product.stock || 1,
    image: product.image_url || null,
    sizes: ['S', 'M', 'L']
  }];
}
