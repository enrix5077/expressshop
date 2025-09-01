import type { Metadata } from 'next'
import Script from 'next/script'
import { Inter } from 'next/font/google'
import './globals.css'
import { Toaster } from 'react-hot-toast'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'ExpresShop - Tu tienda online en minutos',
  description: 'Crea tu tienda online profesional en 5 minutos. Vende con PayPal, Yappy y Nequi. Perfecto para pequeños negocios.',
  keywords: 'tienda online, ecommerce, Panamá, Yappy, Nequi, PayPal, pequeños negocios',
  authors: [{ name: 'ExpresShop Team' }],
  openGraph: {
    title: 'ExpresShop - Tu tienda online en minutos',
    description: 'Crea tu tienda online profesional en 5 minutos',
    type: 'website',
    locale: 'es_PA',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="es">
      <body className={`${inter.className} antialiased`}>
        <main>{children}</main>
        <Toaster
          position="top-right"
          toastOptions={{
            duration: 4000,
            style: {
              background: '#ffffff',
              color: '#1f2937',
              border: '1px solid #e5e7eb',
            },
          }}
        />
      </body>
    </html>
  )
}
