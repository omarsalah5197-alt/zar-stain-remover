import { Coffee, Droplet, PenLine, Wrench, Sparkles, Sofa, Shirt, BedDouble } from 'lucide-react'

const stains = [
  { label: 'شاي وقهوة', icon: Coffee },
  { label: 'زيت', icon: Droplet },
  { label: 'حبر', icon: PenLine },
  { label: 'شحم', icon: Wrench },
  { label: 'مكياج', icon: Sparkles },
]

const surfaces = [
  { label: 'الملابس والأقمشة', icon: Shirt },
  { label: 'الأنتريهات والكنب', icon: Sofa },
  { label: 'المراتب والمفروشات', icon: BedDouble },
]

export function Features() {
  return (
    <section id="features" className="mx-auto max-w-6xl scroll-mt-20 px-4 py-16 md:py-20">
      <div className="mx-auto max-w-2xl text-center">
        <h2 className="text-balance text-3xl font-black md:text-4xl">بيشيل أصعب البقع</h2>
        <p className="mt-3 text-pretty text-muted-foreground">
          تركيبة قوية وآمنة بتتعامل مع البقع اللي كنت فاكر إنها مش هتطلع.
        </p>
      </div>

      <ul className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-5">
        {stains.map(({ label, icon: Icon }) => (
          <li key={label} className="flex flex-col items-center gap-3 rounded-2xl border bg-card p-6 text-center">
            <span className="flex size-14 items-center justify-center rounded-full bg-secondary text-primary">
              <Icon className="size-7" aria-hidden="true" />
            </span>
            <span className="font-bold">{label}</span>
          </li>
        ))}
      </ul>

      <div className="mt-12 rounded-3xl bg-secondary p-6 md:p-10">
        <h3 className="text-center text-2xl font-black text-secondary-foreground">مناسب لـ</h3>
        <ul className="mt-6 grid gap-4 sm:grid-cols-3">
          {surfaces.map(({ label, icon: Icon }) => (
            <li key={label} className="flex items-center gap-3 rounded-2xl bg-card p-4">
              <Icon className="size-6 shrink-0 text-primary" aria-hidden="true" />
              <span className="font-semibold">{label}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
