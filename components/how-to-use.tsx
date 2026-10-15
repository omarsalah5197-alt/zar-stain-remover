const steps = [
  { title: 'رش', text: 'رش زار مباشرة على البقعة بكمية مناسبة.' },
  { title: 'استنى', text: 'سيبه دقيقتين لحد ما يتفاعل مع البقعة.' },
  { title: 'افرك', text: 'افرك بفرشاة ناعمة أو قطعة قماش نظيفة.' },
  { title: 'امسح أو اغسل', text: 'امسح بقماشة مبلولة أو اغسل القطعة عادي.' },
]

export function HowToUse() {
  return (
    <section id="how" className="scroll-mt-20 bg-muted py-16 md:py-20">
      <div className="mx-auto max-w-6xl px-4">
        <h2 className="text-center text-3xl font-black md:text-4xl">طريقة الاستخدام</h2>
        <ol className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, i) => (
            <li key={step.title} className="flex flex-col gap-3 rounded-2xl bg-card p-6">
              <span className="flex size-10 items-center justify-center rounded-full bg-primary text-lg font-black text-primary-foreground">
                {i + 1}
              </span>
              <h3 className="text-xl font-bold">{step.title}</h3>
              <p className="leading-relaxed text-muted-foreground">{step.text}</p>
            </li>
          ))}
        </ol>
        <p className="mt-6 text-center text-sm text-muted-foreground">
          يُفضل تجربة المنتج على جزء صغير غير ظاهر من القماش قبل الاستخدام.
        </p>
      </div>
    </section>
  )
}
