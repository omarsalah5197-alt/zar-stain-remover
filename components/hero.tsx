import Image from 'next/image'
import { Banknote, Truck, Droplets } from 'lucide-react'
import { PRODUCT } from '@/lib/product'

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-primary text-primary-foreground">
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-12 md:grid-cols-2 md:py-20">
        <div className="flex flex-col gap-6">
          <span className="w-fit rounded-full bg-primary-foreground/15 px-4 py-1 text-sm font-semibold">
            الدفع عند الاستلام
          </span>
          <h1 className="text-balance text-4xl font-black leading-tight md:text-6xl">
            {'زار.. مزيل جميع أنواع البقع الصعبة'}
          </h1>
          <p className="text-pretty text-lg leading-relaxed text-primary-foreground/85">
            يزيل بقع الزيت والشاي والحبر والشحم والمكياج من على الأقمشة والمفروشات والأنتريهات والمراتب بسهولة.
          </p>

          <div className="flex items-end gap-3">
            <span className="text-5xl font-black">{PRODUCT.price}</span>
            <span className="pb-1 text-xl font-bold">جنيه</span>
            <span className="pb-1.5 text-sm text-primary-foreground/75">/ عبوة {PRODUCT.size}</span>
          </div>

          <div className="flex flex-wrap gap-3">
            <a
              href="#order"
              className="rounded-full bg-primary-foreground px-8 py-3 text-lg font-bold text-primary transition-transform hover:scale-[1.02]"
            >
              اطلب دلوقتي
            </a>
            <a
              href="#how"
              className="rounded-full border border-primary-foreground/40 px-8 py-3 text-lg font-bold transition-colors hover:bg-primary-foreground/10"
            >
              طريقة الاستخدام
            </a>
          </div>

          <ul className="grid grid-cols-3 gap-3 pt-2 text-sm">
            <li className="flex flex-col items-center gap-1 rounded-xl bg-primary-foreground/10 p-3 text-center">
              <Droplets className="size-5" aria-hidden="true" />
              <span>عبوة {PRODUCT.size}</span>
            </li>
            <li className="flex flex-col items-center gap-1 rounded-xl bg-primary-foreground/10 p-3 text-center">
              <Truck className="size-5" aria-hidden="true" />
              <span>شحن {PRODUCT.shipping} جنيه</span>
            </li>
            <li className="flex flex-col items-center gap-1 rounded-xl bg-primary-foreground/10 p-3 text-center">
              <Banknote className="size-5" aria-hidden="true" />
              <span>ادفع عند الاستلام</span>
            </li>
          </ul>
        </div>

        <div className="relative mx-auto w-full max-w-sm">
          <div className="absolute inset-6 rounded-full bg-primary-foreground/20 blur-3xl" aria-hidden="true" />
          <Image
            src="/images/zar-bottle.png"
            alt="عبوة زار مزيل البقع الصعبة سعة 240 مل"
            width={928}
            height={1152}
            priority
            className="relative aspect-[4/5] w-full rounded-3xl bg-white object-contain shadow-2xl ring-4 ring-primary-foreground/20"
          />
        </div>
      </div>
    </section>
  )
}
