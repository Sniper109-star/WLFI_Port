import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = { title: 'WLFI Portal', description: 'Secure World Liberty Financial claims and investment portal' }

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en" className="bg-background"><body>{children}</body></html>
}
