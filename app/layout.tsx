import type { Metadata, Viewport } from 'next'
// Fonts are bundled from npm instead of next/font/google, so dev and builds work without reaching Google's servers.
import '@fontsource-variable/inter'
import '@fontsource-variable/space-grotesk'
import './globals.css'
import { profile } from '@/lib/profile'

export const metadata: Metadata = {
  title: `${profile.name} | Software & Data Engineering`,
  description: 'Kavindu Chamith Mallikaarachchi is a Software Engineering undergraduate building web and mobile applications with React, Next.js and TypeScript, alongside data pipelines, warehouses and Power BI analytics.',
  authors: [{ name: profile.fullName }],
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: 'any' },
      { url: '/icon.png', type: 'image/png', sizes: '512x512' },
    ],
    apple: [{ url: '/apple-icon.png', sizes: '180x180', type: 'image/png' }],
  },
  openGraph: {
    title: `${profile.name} | Software & Data Engineering`,
    description: 'Web and mobile applications, reliable data pipelines and useful insights. Explore my projects, skills and journey.',
    type: 'website',
    locale: 'en_US',
  },
}

export const viewport: Viewport = {
  themeColor: '#08080a',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="font-sans antialiased">{children}</body>
    </html>
  )
}
