import type React from "react"
import type { Metadata } from "next"
import { Playfair_Display, Quicksand, Dancing_Script } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import { Suspense } from "react"
import "./globals.css"
import { AuthProvider } from "@/lib/auth-context"
import { WhatsAppButton } from "@/components/whatsapp-button"

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
})

const quicksand = Quicksand({
  subsets: ["latin"],
  variable: "--font-quicksand",
  display: "swap",
})

const dancingScript = Dancing_Script({
  subsets: ["latin"],
  variable: "--font-dancing",
  display: "swap",
})

export const metadata: Metadata = {
  title: "Tsuirim Travel | Tours en Macas | Qué Hacer en Macas | Turismo Amazonía Ecuador",
  description:
    "Descubre los mejores tours en Macas, Morona Santiago. Tsuirim Travel ofrece experiencias únicas en la Amazonía ecuatoriana: tours de aventura, cascadas, cuevas de los Tayos, convivencia con comunidades Shuar y más. Turismo sostenible y auténtico en el corazón de la selva amazónica.",
  keywords: [
    "tours en Macas",
    "qué hacer en Macas",
    "turismo Macas",
    "tours Amazonía Ecuador",
    "Morona Santiago turismo",
    "cascadas Macas",
    "Cueva de los Tayos",
    "tours Shuar",
    "ecoturismo Ecuador",
    "aventura Amazonía",
    "tours selva Ecuador",
    "Tsuirim Travel",
    "guías turísticos Macas",
    "tours río Yuquipa",
    "turismo sostenible Ecuador",
  ],
  authors: [{ name: "Tsuirim Travel" }],
  creator: "Tsuirim Travel",
  publisher: "Tsuirim Travel",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL("https://tsuirimtravel.com"),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Tsuirim Travel | Tours en Macas | Turismo Amazonía Ecuador",
    description:
      "Los mejores tours en Macas y la Amazonía ecuatoriana. Experiencias auténticas de ecoturismo con guías locales expertos. Descubre cascadas, cuevas, comunidades indígenas y la biodiversidad amazónica.",
    url: "https://tsuirimtravel.com",
    siteName: "Tsuirim Travel",
    images: [
      {
        url: "/amazon-rainforest-ecuador-macas.jpg",
        width: 1200,
        height: 630,
        alt: "Tours en la Amazonía Ecuatoriana - Tsuirim Travel Macas",
      },
    ],
    locale: "es_EC",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Tsuirim Travel | Tours en Macas | Turismo Amazonía Ecuador",
    description:
      "Descubre los mejores tours en Macas. Experiencias únicas en la Amazonía ecuatoriana con Tsuirim Travel.",
    images: ["/amazon-rainforest-ecuador-macas.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  verification: {
    google: "your-google-verification-code",
  },
  generator: "v0.app",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="es" className={`scroll-smooth ${playfair.variable} ${quicksand.variable} ${dancingScript.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "TravelAgency",
              name: "Tsuirim Travel",
              description:
                "Agencia de turismo especializada en tours por la Amazonía ecuatoriana en Macas, Morona Santiago",
              url: "https://tsuirimtravel.com",
              telephone: "+593997372538",
              email: "leosalgado18@gmail.com",
              address: {
                "@type": "PostalAddress",
                addressLocality: "Macas",
                addressRegion: "Morona Santiago",
                addressCountry: "EC",
              },
              geo: {
                "@type": "GeoCoordinates",
                latitude: "-2.3089",
                longitude: "-78.1117",
              },
              areaServed: {
                "@type": "Place",
                name: "Amazonía Ecuatoriana",
              },
              priceRange: "$$",
              aggregateRating: {
                "@type": "AggregateRating",
                ratingValue: "5",
                reviewCount: "127",
              },
            }),
          }}
        />
      </head>
      <body className="font-sans antialiased">
        <AuthProvider>
          <Suspense fallback={<div>Loading...</div>}>{children}</Suspense>
        </AuthProvider>
        <WhatsAppButton />
        <Analytics />
      </body>
    </html>
  )
}
