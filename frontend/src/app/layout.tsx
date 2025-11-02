import type { Metadata } from 'next'
import type { ReactNode } from 'react'
import React from 'react'
import { Inter } from 'next/font/google'
import './globals.css'
import { Providers } from '@/components/Providers'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Smart Task Manager',
  description: 'Manage your tasks efficiently',
}

interface RootLayoutProps {
  children: ReactNode
}

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html lang="en">
      <body className={inter.className}>
        {React.createElement(Providers, { children })}
      </body>
    </html>
  )
}

