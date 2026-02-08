import './globals.css'
import { Inter } from 'next/font/google'

const inter = Inter({ subsets: ['latin'] })

export const metadata = {
  title: 'Priyo Pay | Subscription Fee Waiver Offer',
  description: 'Enjoy 1 Year Free Basic Subscription when you reach USD 4,000 in withdrawals to Bangladesh',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={inter.className}>{children}</body>
    </html>
  )
}
