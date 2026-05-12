import type { Metadata } from 'next'
import React from 'react'
import '../globals.css'

export const metadata: Metadata = {
  title: {
    template: '%s | Panox Design',
    default: 'Panox Design',
  },
  description: '3D gedruckte Produkte — Dekoration, Kunst & Tech',
}

export default function FrontendLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="de" suppressHydrationWarning>
      <body>{children}</body>
    </html>
  )
}
