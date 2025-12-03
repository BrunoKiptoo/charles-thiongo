import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Charles Thiong\'o - Speaker, Kiambu County Assembly',
  description: 'Professional portfolio of Charles Thiong\'o, Speaker of the Kiambu County Assembly. Showcasing leadership, legislative achievements, and public service.',
  keywords: 'Charles Thiongo, Kiambu County Assembly, Speaker, Kenya Politics, Legislative Leadership',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  )
}