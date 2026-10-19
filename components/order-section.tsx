'use client'

import { useState } from 'react'
import Image from 'next/image'
import { Minus, Plus, Banknote } from 'lucide-react'
import { PRODUCT, whatsappLink } from '@/lib/product'
import { WhatsAppIcon } from './whatsapp-icon'

const MAX_QTY = 20

export function OrderSection() {
  const [qty, setQty] = useState(1)
  const subtotal = qty * PRODUCT.price
  const total = subtotal + PRODUCT.shipping

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const data = new FormData(e.currentTarget)
    const message = [
      'السلام عليكم، عاوز أطلب مزيل البقع زار',
      '',
      `الكمية: ${qty} عبوة (${PRODUCT.size})`,
      `سعر المنتج: ${subtotal} جنيه`,
      `الشحن: ${PRODUCT.shipping} جنيه`,
      `الإجمالي: ${total} جنيه (الدفع عند الاستلام)`,
      '',
      `الاسم: ${data.get('name')}`,
      `رقم الموبايل: ${data.get('phone')}`,
      `المحافظة: ${data.get('governorate')}`,
      `المدينة: ${data.get('city')}`,
      `العنوان: ${data.get('address')}`,
    ].join('\n')
    window.open(whatsappLink(message), '_blank', 'noopener,noreferrer')
  }

  const inputClass =
    'w-full rounded-xl border border-input bg-background px-4 py-3 text-base outline-none transition-shadow focus:ring-2 focus:ring-ring'

  return (
    <section id="order" className="mx-auto max-w-6xl scroll-mt-20 px-4 py-16 md:py-20">
      <div className="mx-auto max-w-2xl text-center">
        <h2 className="text-balance text-3xl font-black md:text-4xl">اطلب زار دلوقتي</h2>
        <p className="mt-3 text-pretty text-muted-foreground">
          املا بياناتك واضغط الزرار، هيتبعت طلبك على واتساب مباشرة والدفع عند الاستلام.
        </p>
      </div>

      <div className="mt-10 grid gap-6 lg:grid-cols-5">
        <div className="flex flex-col gap-5 rounded-3xl border bg-card p-6 lg:col-span-2 lg:sticky lg:top-24 lg:self-start">
          <div className="flex items-center gap-4">
            <Image
                src="/images/zar-product-new.jpeg"
                alt=""
                width={135px}
                height={100px}
                className="h-24 w-20 rounded-xl bg-muted object-contain mix-blend-multiply"
            />
            <div>
              <h3 className="text-xl font-black">مزيل البقع زار</h3>
              <p className="text-muted-foreground">عبوة {PRODUCT.size}</p>
              <p className="mt-1 text-lg font-bold text-accent">{PRODUCT.price} جنيه</p>
            </div>
          </div>

          <div className="flex items-center justify-between rounded-2xl bg-muted p-3">
            <span className="font-semibold" id="qty-label">الكمية</span>
            <div className="flex items-center gap-3" role="group" aria-labelledby="qty-label">
              <button
                type="button"
                onClick={() => setQty((q) => Math.min(MAX_QTY, q + 1))}
                className="flex size-10 items-center justify-center rounded-full bg-primary text-primary-foreground disabled:opacity-40"
                disabled={qty >= MAX_QTY}
                aria-label="زيادة الكمية"
              >
                <Plus className="size-5" aria-hidden="true" />
              </button>
              <span className="w-8 text-center text-xl font-black" aria-live="polite">{qty}</span>
              <button
                type="button"
                onClick={() => setQty((q) => Math.max(1, q - 1))}
                className="flex size-10 items-center justify-center rounded-full bg-secondary text-secondary-foreground disabled:opacity-40"
                disabled={qty <= 1}
                aria-label="تقليل الكمية"
              >
                <Minus className="size-5" aria-hidden="true" />
              </button>
            </div>
          </div>

          <dl className="flex flex-col gap-3 text-base">
            <div className="flex justify-between">
              <dt className="text-muted-foreground">سعر المنتج ({qty} × {PRODUCT.price})</dt>
              <dd className="font-semibold">{subtotal} جنيه</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-muted-foreground">الشحن</dt>
              <dd className="font-semibold">{PRODUCT.shipping} جنيه</dd>
            </div>
            <div className="flex justify-between border-t pt-3 text-xl">
              <dt className="font-bold">الإجمالي</dt>
              <dd className="font-black text-accent">{total} جنيه</dd>
            </div>
          </dl>

          <p className="flex items-center gap-2 rounded-xl bg-secondary p-3 text-sm font-semibold text-secondary-foreground">
            <Banknote className="size-5 shrink-0" aria-hidden="true" />
            الدفع كاش عند الاستلام فقط
          </p>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4 rounded-3xl border bg-card p-6 lg:col-span-3">
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="flex flex-col gap-2">
              <span className="font-semibold">الاسم</span>
              <input name="name" required autoComplete="name" className={inputClass} placeholder="اسمك بالكامل" />
            </label>
            <label className="flex flex-col gap-2">
              <span className="font-semibold">رقم الموبايل</span>
              <input
                name="phone"
                type="tel"
                required
                inputMode="tel"
                autoComplete="tel"
                pattern="0?1[0125][0-9]{8}"
                title="اكتب رقم موبايل مصري صحيح"
                dir="ltr"
                className={`${inputClass} text-right`}
                placeholder="01xxxxxxxxx"
              />
            </label>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="flex flex-col gap-2">
              <span className="font-semibold">المحافظة</span>
              <input name="governorate" required autoComplete="address-level1" className={inputClass} placeholder="مثال: القاهرة" />
            </label>
            <label className="flex flex-col gap-2">
              <span className="font-semibold">المدينة</span>
              <input name="city" required autoComplete="address-level2" className={inputClass} placeholder="مثال: مدينة نصر" />
            </label>
          </div>
          <label className="flex flex-col gap-2">
            <span className="font-semibold">العنوان بالتفصيل</span>
            <textarea
              name="address"
              required
              rows={3}
              autoComplete="street-address"
              className={`${inputClass} resize-none`}
              placeholder="المنطقة، الشارع، رقم العمارة، الدور"
            />
          </label>
          <button
            type="submit"
            className="mt-2 flex items-center justify-center gap-3 rounded-full bg-whatsapp px-6 py-4 text-lg font-black text-whatsapp-foreground transition-opacity hover:opacity-90"
          >
            <WhatsAppIcon className="size-6" />
            {`ابعت الطلب على واتساب - ${total} جنيه`}
          </button>
          <p className="text-center text-sm text-muted-foreground">
            أو كلمنا واتساب مباشرة على <span dir="ltr" className="font-bold text-foreground">{PRODUCT.whatsappDisplay}</span>
          </p>
        </form>
      </div>
    </section>
  )
}
