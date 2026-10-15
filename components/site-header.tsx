import { PRODUCT, DEFAULT_ORDER_MESSAGE, whatsappLink } from '@/lib/product'
import { WhatsAppIcon } from './whatsapp-icon'

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-transparent bg-background/80 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
        <a href="#" className="flex items-center gap-2" aria-label="زار - الصفحة الرئيسية">
          <span className="text-2xl font-black tracking-[0.2em]" dir="ltr">
            ZAR<span className="text-accent">.</span>
          </span>
          <span className="hidden text-sm font-semibold text-muted-foreground sm:inline">مزيل البقع الصعبة</span>
        </a>
        <nav aria-label="روابط الصفحة" className="hidden items-center gap-7 text-sm font-semibold text-muted-foreground md:flex">
          <a href="#features" className="transition-colors hover:text-foreground">المميزات</a>
          <a href="#how" className="transition-colors hover:text-foreground">طريقة الاستخدام</a>
          <a href="#order" className="transition-colors hover:text-foreground">اطلب الآن</a>
          <a href="#faq" className="transition-colors hover:text-foreground">أسئلة شائعة</a>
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
