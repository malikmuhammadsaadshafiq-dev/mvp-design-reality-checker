import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Design Reality Checker',
  description: 'Validate UI designs against actual web development constraints',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="dark">
      <body className="min-h-screen antialiased">{children}</body>
    </html>
  )
}