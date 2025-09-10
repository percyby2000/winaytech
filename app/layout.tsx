import type React from "react"
import type { Metadata } from "next"
import { GeistSans } from "geist/font/sans"
import { GeistMono } from "geist/font/mono"
import { Analytics } from "@vercel/analytics/next"
import { Suspense } from "react"
import ExitIntent from "@/components/ExitIntent"
import WhatsAppButton from "@/components/WhatsAppButton"
import "./globals.css"

export const metadata: Metadata = {
  title: "Wiñaytech - Desarrollo de Software Empresarial",
  description:
    "Desarrollamos software personalizado, sistemas de gestión y soluciones tecnológicas que transforman empresas",
  generator: "Next.js",
  icons: {
    icon: '/logooficial.png',
    shortcut: '/logooficial.png',
    apple: '/logooficial.png',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`font-sans ${GeistSans.variable} ${GeistMono.variable}`}>
        <ExitIntent />
        <Suspense fallback={null}>{children}</Suspense>
        <WhatsAppButton />
        <Analytics />
      </body>
    </html>
  )
}
