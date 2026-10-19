import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Cairo } from 'next/font/google'
import './globals.css'

const cairo = Cairo({
  subsets: ['arabic', 'latin'],
  variable: '--font-cairo',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'زار | مزيل جميع أنواع البقع الصعبة',
  description:
    'زار مزيل البقع الصعبة - عبوة 240 مل بسعر 120 جنيه. يزيل بقع الزيت والشاي والحبر والشحم والمكياج. الدفع عند الاستلام والطلب عبر واتساب.',
  generator: 'v0.app',
  openGraph: {
    title: 'زار | مزيل جميع أنواع البقع الصعبة',
    description: 'عبوة 240 مل بـ 120 جنيه - الدفع عند الاستلام',
    images: ['/images/zar-product-new.jpeg'],
    locale: 'ar_EG',
  },
}

export const viewport: Viewport = {
  colorScheme: 'light',
  themeColor: '#fafaf9',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="ar" dir="rtl" className={cairo.variable}>
      <body className="antialiased">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
