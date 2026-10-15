import { ChevronDown } from 'lucide-react'
import { PRODUCT } from '@/lib/product'

const faqs = [
  { q: 'سعر العبوة كام؟', a: `سعر العبوة ${PRODUCT.size} هو ${PRODUCT.price} جنيه.` },
  { q: 'الشحن بكام؟', a: `الشحن ${PRODUCT.shipping} جنيه لأي مكان في مصر.` },
  { q: 'إزاي أدفع؟', a: 'الدفع كاش عند الاستلام فقط، مش محتاج تدفع أي حاجة مقدماً.' },
  { q: 'إزاي أطلب؟', a: `الطلب عن طريق واتساب فقط على رقم ${PRODUCT.whatsappDisplay}.` },
  { q: 'هل بيأثر على لون القماش؟', a: 'زار آمن على أغلب الأقمشة، ويُفضل تجربته على جزء صغير غير ظاهر الأول.' },
]

export function Faq() {
  return (
    <section id="faq" className="scroll-mt-20 py-16 md:py-24">
      <div className="mx-auto max-w-3xl px-4">
        <h2 className="text-center text-3xl font-black tracking-tight md:text-5xl">أسئلة شائعة</h2>
        <div className="mt-10 flex flex-col gap-3">
          {faqs.map((item) => (
            <details key={item.q} className="group rounded-2xl border bg-card p-5">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-lg font-bold">
                {item.q}
                <ChevronDown className="size-5 shrink-0 transition-transform group-open:rotate-180" aria-hidden="true" />
              </summary>
              <p className="mt-3 leading-relaxed text-muted-foreground">{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}
