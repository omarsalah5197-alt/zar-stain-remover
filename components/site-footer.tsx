import { PRODUCT, DEFAULT_ORDER_MESSAGE, whatsappLink } from '@/lib/product'
import { WhatsAppIcon } from './whatsapp-icon'

export function SiteFooter() {
  return (
    <>
      <footer className="bg-foreground pb-24 pt-10 text-background md:pb-10">
        <div className="mx-auto flex max-w-6xl flex-col items-center gap-3 px-4 text-center">
          <span className="rounded-lg bg-primary px-3 py-1 text-lg font-black tracking-widest text-primary-foreground" dir="ltr">
            ZAR
          </span>
          <p className="text-background/80">مزيل جميع أنواع البقع الصعبة</p>
          <p className="text-sm text-background/60">
            للطلب واتساب: <span dir="ltr">{PRODUCT.whatsappDisplay}</span> - الدفع عند الاستلام
          </p>
        </div>
      </footer>

      <a
        href={whatsappLink(DEFAULT_ORDER_MESSAGE)}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="اطلب عبر واتساب"
        className="fixed bottom-5 left-5 z-50 flex size-14 items-center justify-center rounded-full bg-whatsapp text-whatsapp-foreground shadow-lg transition-transform hover:scale-105"
      >
        <WhatsAppIcon className="size-8" />
      </a>
    </>
  )
}
