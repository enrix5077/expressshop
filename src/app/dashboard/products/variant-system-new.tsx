// NUEVO SISTEMA DE VARIANTES - SEPARADO
import React, { useState } from 'react'
import { X, Plus, Upload } from 'lucide-react'

interface ColorVariant {
  color: string
  image_url: string
  stock: number
}

interface SizeVariant {
  size: string
  stock: number
  price_adjustment: number
}

interface VariantSystemProps {
  category: string
  colors: ColorVariant[]
  sizes: SizeVariant[]
  onColorsChange: (colors: ColorVariant[]) => void
  onSizesChange: (sizes: SizeVariant[]) => void
}

const colorOptions = ['Rojo', 'Azul', 'Negro', 'Blanco', 'Verde', 'Amarillo', 'Rosa', 'Morado']
const sizeOptions = ['XS', 'S', 'M', 'L', 'XL', 'XXL']

export const VariantSystem: React.FC<VariantSystemProps> = ({
  category,
  colors,
  sizes,
  onColorsChange,
  onSizesChange
}) => {
  const addColor = () => {
    onColorsChange([...colors, { color: '', image_url: '', stock: 0 }])
  }

  const removeColor = (index: number) => {
    onColorsChange(colors.filter((_, i) => i !== index))
  }

  const updateColor = (index: number, field: keyof ColorVariant, value: any) => {
    const updated = colors.map((color, i) => 
      i === index ? { ...color, [field]: value } : color
    )
    onColorsChange(updated)
  }

  const addSize = () => {
    onSizesChange([...sizes, { size: '', stock: 0, price_adjustment: 0 }])
  }

  const removeSize = (index: number) => {
    onSizesChange(sizes.filter((_, i) => i !== index))
  }

  const updateSize = (index: number, field: keyof SizeVariant, value: any) => {
    const updated = sizes.map((size, i) => 
      i === index ? { ...size, [field]: value } : size
    )
    onSizesChange(updated)
  }

  const handleImageUpload = (index: number, file: File) => {
    const reader = new FileReader()
    reader.onload = (e) => {
      const imageUrl = e.target?.result as string
      updateColor(index, 'image_url', imageUrl)
    }
    reader.readAsDataURL(file)
  }

  if (category !== 'Moda') return null

  return (
    <div className="space-y-6">
      {/* SECCIÓN DE COLORES */}
      <div>
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-white font-medium">🎨 Colores Disponibles</h3>
          <button
            type="button"
            onClick={addColor}
            className="flex items-center gap-2 px-3 py-1 bg-purple-600 text-white rounded hover:bg-purple-700 transition-colors text-sm"
          >
            <Plus className="w-4 h-4" />
            Agregar Color
          </button>
        </div>

        {colors.map((color, index) => (
          <div key={index} className="bg-white/5 p-4 rounded border border-white/10 mb-3">
            <div className="flex items-start gap-3">
              {/* Selector de Color */}
              <div className="flex-1">
                <label className="block text-xs text-gray-400 mb-1">Color</label>
                <select
                  value={color.color}
                  onChange={(e) => updateColor(index, 'color', e.target.value)}
                  className="w-full px-3 py-2 bg-white/10 border border-white/20 rounded text-white focus:border-purple-400 focus:outline-none"
                >
                  <option value="">Seleccionar...</option>
                  {colorOptions.map(c => (
                    <option key={c} value={c} className="bg-gray-800">{c}</option>
                  ))}
                </select>
              </div>

              {/* Stock */}
              <div className="flex-1">
                <label className="block text-xs text-gray-400 mb-1">Stock</label>
                <input
                  type="number"
                  min="0"
                  value={color.stock}
                  onChange={(e) => updateColor(index, 'stock', parseInt(e.target.value) || 0)}
                  className="w-full px-3 py-2 bg-white/10 border border-white/20 rounded text-white focus:border-purple-400 focus:outline-none"
                  placeholder="0"
                />
              </div>

              {/* Imagen del Color */}
              <div className="flex-1">
                <label className="block text-xs text-gray-400 mb-1">Imagen del Color</label>
                {color.image_url ? (
                  <div className="relative group">
                    <img
                      src={color.image_url}
                      alt={`Color ${color.color}`}
                      className="w-full h-20 object-cover rounded border border-white/20"
                    />
                    <button
                      type="button"
                      onClick={() => updateColor(index, 'image_url', '')}
                      className="absolute -top-1 -right-1 bg-red-500 text-white rounded-full p-1 opacity-0 group-hover:opacity-100 transition-opacity"
                    >
                      <X className="w-3 h-3" />
                    </button>
                  </div>
                ) : (
                  <div className="border-2 border-dashed border-white/20 rounded p-4 text-center">
                    <input
                      type="file"
                      accept="image/*"
                      onChange={(e) => {
                        const file = e.target.files?.[0]
                        if (file) handleImageUpload(index, file)
                      }}
                      className="hidden"
                      id={`color-image-${index}`}
                    />
                    <label
                      htmlFor={`color-image-${index}`}
                      className="cursor-pointer flex flex-col items-center gap-2 text-gray-400 hover:text-white transition-colors"
                    >
                      <Upload className="w-6 h-6" />
                      <span className="text-xs">Subir foto</span>
                    </label>
                  </div>
                )}
              </div>

              {/* Botón Eliminar */}
              <button
                type="button"
                onClick={() => removeColor(index)}
                className="mt-6 p-2 text-red-400 hover:text-red-300 transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* SECCIÓN DE TALLAS */}
      <div>
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-white font-medium">📏 Tallas Disponibles</h3>
          <button
            type="button"
            onClick={addSize}
            className="flex items-center gap-2 px-3 py-1 bg-purple-600 text-white rounded hover:bg-purple-700 transition-colors text-sm"
          >
            <Plus className="w-4 h-4" />
            Agregar Talla
          </button>
        </div>

        {sizes.map((size, index) => (
          <div key={index} className="bg-white/5 p-4 rounded border border-white/10 mb-3">
            <div className="flex items-center gap-3">
              {/* Selector de Talla */}
              <div className="flex-1">
                <label className="block text-xs text-gray-400 mb-1">Talla</label>
                <select
                  value={size.size}
                  onChange={(e) => updateSize(index, 'size', e.target.value)}
                  className="w-full px-3 py-2 bg-white/10 border border-white/20 rounded text-white focus:border-purple-400 focus:outline-none"
                >
                  <option value="">Seleccionar...</option>
                  {sizeOptions.map(s => (
                    <option key={s} value={s} className="bg-gray-800">{s}</option>
                  ))}
                </select>
              </div>

              {/* Stock */}
              <div className="flex-1">
                <label className="block text-xs text-gray-400 mb-1">Stock</label>
                <input
                  type="number"
                  min="0"
                  value={size.stock}
                  onChange={(e) => updateSize(index, 'stock', parseInt(e.target.value) || 0)}
                  className="w-full px-3 py-2 bg-white/10 border border-white/20 rounded text-white focus:border-purple-400 focus:outline-none"
                  placeholder="0"
                />
              </div>

              {/* Ajuste de Precio */}
              <div className="flex-1">
                <label className="block text-xs text-gray-400 mb-1">Ajuste de Precio (+/-)</label>
                <input
                  type="number"
                  step="0.01"
                  value={size.price_adjustment}
                  onChange={(e) => updateSize(index, 'price_adjustment', parseFloat(e.target.value) || 0)}
                  className="w-full px-3 py-2 bg-white/10 border border-white/20 rounded text-white focus:border-purple-400 focus:outline-none"
                  placeholder="0.00"
                />
              </div>

              {/* Botón Eliminar */}
              <button
                type="button"
                onClick={() => removeSize(index)}
                className="p-2 text-red-400 hover:text-red-300 transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Vista Previa */}
      <div className="bg-purple-500/10 p-4 rounded border border-purple-500/20">
        <h4 className="text-purple-300 font-medium mb-2">Vista Previa del Producto:</h4>
        <div className="text-sm text-gray-300">
          <strong>Colores:</strong> {colors.map(c => c.color).filter(Boolean).join(', ') || 'Ninguno'}<br/>
          <strong>Tallas:</strong> {sizes.map(s => s.size).filter(Boolean).join(', ') || 'Ninguna'}<br/>
          <strong>Total Stock:</strong> {colors.reduce((sum, c) => sum + c.stock, 0) + sizes.reduce((sum, s) => sum + s.stock, 0)}
        </div>
      </div>
    </div>
  )
}
