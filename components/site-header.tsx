import { PRODUCT, DEFAULT_ORDER_MESSAGE, whatsappLink } from '@/lib/product'
import { WhatsAppIcon } from './whatsapp-icon'

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b bg-background/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <a href="#" className="flex items-center gap-2" aria-label="زار - الصفحة الرئيسية">
          <span className="rounded-lg bg-primary px-3 py-1 text-lg font-black tracking-widest text-primary-foreground" dir="ltr">
            ZAR
          </span>
          <span className="hidden text-sm font-semibold text-muted-foreground sm:inline">مزيل البقع الصعبة</span>
        </a>
        <nav aria-label="روابط الصفحة" className="hidden items-center gap-6 text-sm font-semibold md:flex">
          <a href="#features" className="hover:text-primary">المميزات</a>
          <a href="#how" className="hover:text-primary">طريقة الاستخدام</a>
          <a href="#order" className="hover:text-primary">اطلب الآن</a>
          <a href="#faq" className="hover:text-primary">أسئلة شائعة</a>
        </nav>
        <a
          href={whatsappLink(DEFAULT_ORDER_MESSAGE)}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2 rounded-full bg-whatsapp px-4 py-2 text-sm font-bold text-whatsapp-foreground transition-opacity hover:opacity-90"
        >
          <WhatsAppIcon className="size-4" />
          <span dir="ltr">{PRODUCT.whatsappDisplay}</span>
        </a>
      </div>
    </header>
  )
}
