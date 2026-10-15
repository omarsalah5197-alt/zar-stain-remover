import { SiteHeader } from '@/components/site-header'
import { Hero } from '@/components/hero'
import { Features } from '@/components/features'
import { HowToUse } from '@/components/how-to-use'
import { OrderSection } from '@/components/order-section'
import { Faq } from '@/components/faq'
import { SiteFooter } from '@/components/site-footer'

export default function Page() {
  return (
    <>
      <SiteHeader />
      <main>
        <Hero />
        <Features />
        <HowToUse />
        <OrderSection />
        <Faq />
      </main>
      <SiteFooter />
    </>
  )
}
