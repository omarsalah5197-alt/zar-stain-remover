import Image from 'next/image'
import { ArrowLeft, Banknote, Truck, Droplets, Star } from 'lucide-react'
import { PRODUCT } from '@/lib/product'

export function Hero() {
  return (
    <section className="mx-auto max-w-6xl px-4 pb-16 pt-8 md:pb-24 md:pt-14">
      <div className="grid items-center gap-10 md:grid-cols-2 md:gap-14">
        <div className="flex flex-col gap-7">
          <span className="flex w-fit items-center gap-2 rounded-full border bg-card px-4 py-1.5 text-sm font-semibold">
            <span className="size-2 rounded-full bg-accent" aria-hidden="true" />
            الدفع عند الاستلام - شحن لكل مصر
          </span>

          <h1 className="text-balance text-5xl font-black leading-[1.15] tracking-tight md:text-7xl">
            {'وداعاً'} <span className="text-accent">للبقع</span> {'الصعبة'}
          </h1>

          <p className="max-w-md text-pretty text-lg leading-relaxed text-muted-foreground">
            زار بيشيل بقع الزيت والشاي والحبر والشحم والمكياج من الأقمشة والمفروشات والأنتريهات والمراتب في دقايق.
          </p>

          <div className="flex items-baseline gap-2">
            <span className="text-5xl font-black tracking-tight">{PRODUCT.price}</span>
            <span className="text-xl font-bold">جنيه</span>
            <span className="text-sm text-muted-foreground">/ عبوة {PRODUCT.size}</span>
          </div>

          <div className="flex flex-wrap gap-3">
            <a
              href="#order"
              className="group flex items-center gap-2 rounded-full bg-primary px-7 py-3.5 text-lg font-bold text-primary-foreground transition-transform hover:-translate-y-0.5"
            >
              اطلب دلوقتي
              <ArrowLeft className="size-5 transition-transform group-hover:-translate-x-1" aria-hidden="true" />
            </a>
            <a
              href="#how"
              className="rounded-full border bg-card px-7 py-3.5 text-lg font-bold transition-colors hover:bg-muted"
            >
              طريقة الاستخدام
            </a>
          </div>

          <ul className="flex flex-wrap gap-x-6 gap-y-3 border-t pt-6 text-sm font-semibold text-muted-foreground">
            <li className="flex items-center gap-2">
              <Droplets className="size-4 text-foreground" aria-hidden="true" />
              عبوة {PRODUCT.size}
            </li>
            <li className="flex items-center gap-2">
              <Truck className="size-4 text-foreground" aria-hidden="true" />
              شحن {PRODUCT.shipping} جنيه
            </li>
            <li className="flex items-center gap-2">
              <Banknote className="size-4 text-foreground" aria-hidden="true" />
              ادفع عند الاستلام
            </li>
          </ul>
        </div>

        <div className="relative">
          <div className="relative overflow-hidden rounded-[2rem] bg-muted">
            <Image
              src="/images/zar-product-new.jpeg"
              alt="عبوة زار مزيل البقع الصعبة سعة 240 مل"
              width={928}
              height={1152}
              priority
              className="aspect-[4/5] w-full object-contain mix-blend-multiply"
            />
          </div>

          <div className="absolute -bottom-5 right-5 flex items-center gap-3 rounded-2xl border bg-card px-4 py-3 shadow-xl shadow-foreground/5">
            <div className="flex text-accent" aria-hidden="true">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="size-4 fill-current" />
              ))}
            </div>
            <span className="text-sm font-bold">نتيجة من أول رشة</span>
          </div>

          <div className="absolute left-5 top-5 rounded-2xl bg-primary px-4 py-3 text-primary-foreground">
            <span className="block text-xs opacity-70">العبوة</span>
            <span className="text-lg font-black">{PRODUCT.size}</span>
          </div>
        </div>
      </div>
    </section>
  )
}
