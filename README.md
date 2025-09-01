# ExpressShop 🚀

**Tu tienda online en 5 minutos** - Plataforma SaaS para pequeños comercios en Latinoamérica

## 🎯 ¿Qué es ExpressShop?

ExpressShop es una plataforma tipo "Shopify ultra-simplificado" diseñada específicamente para comercios pequeños que no saben de tecnología ni quieren complicaciones.

### ✨ Características principales

- **Setup en 5 minutos**: Crea tu tienda sin conocimientos técnicos
- **Pagos locales**: Integración con PayPal, WhatsApp y Payoneer (próximamente)
- **Móvil primero**: Optimizado para compras desde el celular
- **Dashboard completo**: Gestión de productos, pedidos y clientes
- **Planes escalables**: Desde $9/mes hasta $19/mes

## 🛠 Stack Tecnológico

- **Frontend**: Next.js 14 + TypeScript + Tailwind CSS
- **Backend**: Supabase (PostgreSQL + Auth + Real-time)
- **Pagos**: PayPal + WhatsApp + Payoneer (próximamente)
- **UI/UX**: Framer Motion + Lucide Icons
- **Validaciones**: Zod + React Hook Form

## 📋 Requisitos Previos

Antes de ejecutar el proyecto, asegúrate de tener instalado:

1. **Node.js** (versión 18 o superior)
   - Descarga desde: https://nodejs.org/
   - Verifica la instalación: `node --version`

2. **npm** (incluido con Node.js)
   - Verifica la instalación: `npm --version`

## 🚀 Instalación y Configuración

### 1. Clonar e instalar dependencias

```bash
# Navegar al directorio del proyecto
cd expressshop

# Instalar dependencias
npm install
```

### 2. Configurar variables de entorno

```bash
# Copiar el archivo de ejemplo
cp .env.local.example .env.local
```

Edita `.env.local` con tus credenciales:

```env
# Supabase Configuration
NEXT_PUBLIC_SUPABASE_URL=tu_url_de_supabase
NEXT_PUBLIC_SUPABASE_ANON_KEY=tu_clave_anonima_supabase
SUPABASE_SERVICE_ROLE_KEY=tu_clave_servicio_supabase

# Payoneer Configuration (Coming Soon)
# NEXT_PUBLIC_PAYONEER_CLIENT_ID=tu_client_id_payoneer
# PAYONEER_CLIENT_SECRET=tu_client_secret_payoneer

# App Configuration
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

### 3. Configurar Supabase

1. Crea un proyecto en [Supabase](https://supabase.com)
2. Ejecuta el schema SQL ubicado en `supabase/schema.sql`
3. Configura las políticas de seguridad (RLS)

### 4. Ejecutar el proyecto

```bash
# Modo desarrollo
npm run dev

# Abrir en el navegador
# http://localhost:3000
```

## 📁 Estructura del Proyecto

```
expressshop/
├── src/
│   ├── app/                    # App Router de Next.js
│   │   ├── auth/              # Páginas de autenticación
│   │   ├── dashboard/         # Panel administrativo
│   │   ├── pricing/           # Página de precios
│   │   └── [slug]/           # Tiendas públicas
│   ├── components/            # Componentes reutilizables
│   ├── lib/                   # Utilidades y configuración
│   │   ├── supabase.ts       # Cliente Supabase
│   │   ├── utils.ts          # Funciones utilitarias
│   │   └── validations.ts    # Esquemas Zod
├── supabase/
│   └── schema.sql            # Schema de base de datos
├── public/                   # Archivos estáticos
└── README.md
```

## 🎨 Diseño y UX

### Paleta de Colores
- **Primario**: Gradientes azul-púrpura (#0ea5e9 → #8b5cf6)
- **Fondo**: Grays oscuros (#111827, #1f2937)
- **Acentos**: Verde (#22c55e), Amarillo (#f59e0b), Rojo (#ef4444)

### Principios de Diseño
- **Dark mode por defecto**: Moderno y profesional
- **Glass morphism**: Efectos de vidrio para elegancia
- **Animaciones suaves**: Framer Motion para interacciones
- **Mobile-first**: Responsive en todos los dispositivos

## 💰 Modelo de Negocio

### Planes de Suscripción

| Plan | Precio | Productos | Características |
|------|--------|-----------|----------------|
| **Starter** | $9/mes | 50 | Pagos manuales, panel básico |
| **Pro** | $19/mes | Ilimitados | Pagos automáticos, reportes, 2% comisión |

### Ingresos Proyectados
- 50 tiendas Pro → $950/mes
- 200 tiendas → $3,800/mes
- Comisiones escalables con Payoneer

## 🔧 Funcionalidades Implementadas

### ✅ Completado
- [x] Landing page moderna y atractiva
- [x] Página de precios con comparación detallada
- [x] Sistema de autenticación (login/registro)
- [x] Dashboard administrativo responsive
- [x] Base de datos Supabase con RLS
- [x] Validaciones con Zod
- [x] Diseño mobile-first

### 🚧 En Desarrollo
- [ ] CRUD de productos con imágenes
- [ ] Página pública de tienda
- [ ] Carrito de compras inteligente
- [ ] Integración Payoneer + métodos locales
- [ ] Gestión de pedidos y estados
- [ ] Panel de analytics

## 🌟 Diferenciadores

### vs Shopify
- **Enfoque local**: Pagos con Yappy/Nequi
- **Simplicidad**: Setup en 5 minutos vs horas
- **Precio**: $9-19/mes vs $29-299/mes
- **Idioma**: 100% en español para Latam

### Ventajas Competitivas
- Curva de aprendizaje casi cero
- Soporte 24/7 en español
- Integración nativa con métodos de pago locales
- Diseño optimizado para pequeños negocios

## 🎯 Público Objetivo

- **Panaderías y reposterías**
- **Barberías y salones de belleza**
- **Boutiques y tiendas de ropa**
- **Restaurantes pequeños**
- **Artesanos y emprendedores**

## 📞 Soporte

Para soporte técnico o consultas:
- Email: soporte@expressshop.com
- WhatsApp: +507 6XXX-XXXX
- Documentación: docs.expressshop.com

## 📄 Licencia

© 2024 ExpressShop. Todos los derechos reservados.

---

**¿Listo para crear tu tienda online?** 🚀
Visita [expressshop.com](https://expressshop.com) y comienza en 5 minutos.
