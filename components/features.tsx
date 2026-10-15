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
    <section id="features" className="mx-auto max-w-6xl scroll-mt-20 px-4 py-16 md:py-24">
      <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <div>
          <span className="text-sm font-bold text-accent">المميزات</span>
          <h2 className="mt-2 text-balance text-3xl font-black tracking-tight md:text-5xl">بيشيل أصعب البقع</h2>
        </div>
        <p className="max-w-sm text-pretty text-muted-foreground">
          تركيبة قوية وآمنة بتتعامل مع البقع اللي كنت فاكر إنها مش هتطلع.
        </p>
      </div>

      <ul className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-5">
        {stains.map(({ label, icon: Icon }) => (
          <li
            key={label}
            className="group flex flex-col gap-8 rounded-3xl border bg-card p-5 transition-colors hover:border-foreground/20"
          >
            <span className="flex size-11 items-center justify-center rounded-2xl bg-muted transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
              <Icon className="size-5" aria-hidden="true" />
            </span>
            <span className="text-lg font-bold">{label}</span>
          </li>
        ))}
      </ul>

      <div className="mt-3 flex flex-col gap-6 rounded-3xl bg-primary p-6 text-primary-foreground md:flex-row md:items-center md:justify-between md:p-8">
        <h3 className="text-2xl font-black">مناسب لـ</h3>
        <ul className="flex flex-wrap gap-3">
          {surfaces.map(({ label, icon: Icon }) => (
            <li key={label} className="flex items-center gap-2 rounded-full bg-primary-foreground/10 px-4 py-2.5">
              <Icon className="size-5 shrink-0" aria-hidden="true" />
              <span className="font-semibold">{label}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
