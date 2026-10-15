const steps = [
  { title: 'رش', text: 'رش زار مباشرة على البقعة بكمية مناسبة.' },
  { title: 'استنى', text: 'سيبه دقيقتين لحد ما يتفاعل مع البقعة.' },
  { title: 'افرك', text: 'افرك بفرشاة ناعمة أو قطعة قماش نظيفة.' },
  { title: 'امسح أو اغسل', text: 'امسح بقماشة مبلولة أو اغسل القطعة عادي.' },
]

export function HowToUse() {
  return (
    <section id="how" className="scroll-mt-20 border-y bg-card py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-4">
        <span className="text-sm font-bold text-accent">خطوات بسيطة</span>
        <h2 className="mt-2 text-3xl font-black tracking-tight md:text-5xl">طريقة الاستخدام</h2>
        <ol className="mt-10 grid gap-px overflow-hidden rounded-3xl border bg-border sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, i) => (
            <li key={step.title} className="flex flex-col gap-3 bg-card p-6">
              <span className="text-5xl font-black text-muted-foreground/30" dir="ltr">
                {String(i + 1).padStart(2, '0')}
              </span>
              <h3 className="text-xl font-bold">{step.title}</h3>
              <p className="leading-relaxed text-muted-foreground">{step.text}</p>
            </li>
          ))}
        </ol>
        <p className="mt-6 text-sm text-muted-foreground">
          يُفضل تجربة المنتج على جزء صغير غير ظاهر من القماش قبل الاستخدام.
        </p>
      </div>
    </section>
  )
}
